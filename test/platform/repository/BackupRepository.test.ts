import { afterEach, describe, expect, it, vi } from "vitest";
import {
  type Backup,
  exportBackup,
  importBackup,
  parseBackup,
} from "../../../src/platform/repository/BackupRepository";

const date = "2026-12-27T12:00:00.000Z";
const tab = (id: string, url = "https://example.test/") => ({
  type: "tab" as const,
  internalUid: id,
  title: "Ä Ö Ü – 東京",
  url,
  favIconUrl: null,
});
const group = (id: string) => ({
  type: "tabGroup" as const,
  internalUid: id,
  name: "Arbeit",
  color: "blue",
  storedAt: date,
  children: [tab(id + "-a"), tab(id + "-b", "chrome://settings/")],
});
const windowEntry = (id: string) => ({
  type: "window" as const,
  internalUid: id,
  name: "Fenster 1",
  storedAt: date,
  children: [
    {
      type: "pinned" as const,
      internalUid: id + "-pin",
      children: [tab(id + "-p")],
    },
    group(id + "-group"),
    tab(id + "-ordinary", "file:///C:/test.pdf"),
  ],
});
const sample: Backup = {
  format: "TabTakt",
  version: 1,
  exportedAt: date,
  windows: [windowEntry("win")],
  groups: [group("group")],
};
const serialize = (data: unknown) => JSON.stringify(data);
const mockStorage = (
  current = {
    stored_windows: sample.windows,
    stored_tab_groups: sample.groups,
  },
) => {
  const get = vi.fn().mockResolvedValue(current);
  const set = vi.fn().mockResolvedValue(undefined);
  vi.stubGlobal("chrome", { storage: { local: { get, set } } });
  return { get, set };
};

describe("saved window and group JSON backup", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("round-trips saved content, order, dates, pinned tabs, colors and Unicode", async () => {
    const { get, set } = mockStorage();
    const exported = parseBackup(await exportBackup());
    expect(exported.windows).toEqual(sample.windows);
    expect(exported.groups).toEqual(sample.groups);
    expect(Number.isFinite(Date.parse(exported.exportedAt))).toBe(true);
    expect(get).toHaveBeenCalledWith(["stored_windows", "stored_tab_groups"]);
    expect(set).not.toHaveBeenCalled();
    expect(parseBackup("\uFEFF" + serialize(sample))).toEqual(sample);
  });

  it("exports an empty first-run backup", async () => {
    mockStorage({} as never);
    expect(parseBackup(await exportBackup())).toMatchObject({
      windows: [],
      groups: [],
    });
  });

  it("retains existing entries and appends only unseen IDs in merge mode", async () => {
    const existing = { ...sample.windows[0], name: "Locally edited" };
    const { set } = mockStorage({
      stored_windows: [existing],
      stored_tab_groups: sample.groups,
    });
    const incoming = {
      ...sample,
      windows: [...sample.windows, windowEntry("new")],
      groups: [...sample.groups, group("new-group")],
    };
    expect(await importBackup(incoming, "merge")).toEqual({
      windows: 1,
      groups: 1,
    });
    expect(set).toHaveBeenCalledOnce();
    expect(set).toHaveBeenCalledWith({
      stored_windows: [existing, incoming.windows[1]],
      stored_tab_groups: incoming.groups,
    });
  });

  it("does not duplicate existing entries on repeated import", async () => {
    const { set } = mockStorage();
    expect(await importBackup(sample, "merge")).toEqual({
      windows: 0,
      groups: 0,
    });
    expect(set).toHaveBeenCalledWith({
      stored_windows: sample.windows,
      stored_tab_groups: sample.groups,
    });
  });

  it("replaces both collections together, including an empty backup", async () => {
    const { set } = mockStorage();
    expect(
      await importBackup({ ...sample, windows: [], groups: [] }, "replace"),
    ).toEqual({ windows: 0, groups: 0 });
    expect(set).toHaveBeenCalledOnce();
    expect(set).toHaveBeenCalledWith({
      stored_windows: [],
      stored_tab_groups: [],
    });
  });

  it.each([
    { ...sample, version: 2 },
    { ...sample, format: "Other" },
    { ...sample, exportedAt: "x" },
    { ...sample, groups: null },
    { ...sample, windows: [sample.windows[0], sample.windows[0]] },
    { ...sample, windows: [{ ...sample.windows[0], children: [] }] },
    { ...sample, groups: [{ ...sample.groups[0], color: "invalid" }] },
    {
      ...sample,
      groups: [
        { ...sample.groups[0], children: [tab("bad", "javascript:alert(1)")] },
      ],
    },
    {
      ...sample,
      groups: [
        { ...sample.groups[0], children: [tab("duplicate"), tab("duplicate")] },
      ],
    },
    {
      ...sample,
      windows: [
        {
          ...sample.windows[0],
          children: [tab("a"), sample.windows[0].children[0]],
        },
      ],
    },
    {
      ...sample,
      groups: [{ ...sample.groups[0], children: [tab("bad", "not a URL")] }],
    },
  ])(
    "rejects malformed or unsupported backups with no storage write",
    async (data) => {
      const { get, set } = mockStorage();
      expect(() => parseBackup(serialize(data))).toThrow();
      await expect(importBackup(data as Backup, "replace")).rejects.toThrow();
      expect(get).not.toHaveBeenCalled();
      expect(set).not.toHaveBeenCalled();
    },
  );

  it("accepts unnamed tab groups and missing favicons from browser storage", () => {
    const data = {
      ...sample,
      groups: [
        {
          ...sample.groups[0],
          name: undefined,
          children: [{ ...tab("x"), favIconUrl: undefined }],
        },
      ],
    };
    expect(parseBackup(serialize(data)).groups[0]).toMatchObject({
      name: "",
      children: [{ favIconUrl: null }],
    });
  });

  it("propagates rejected storage writes instead of claiming a successful import", async () => {
    const { set } = mockStorage();
    set.mockRejectedValue(new Error("quota"));
    await expect(importBackup(sample, "replace")).rejects.toThrow("quota");
    expect(set).toHaveBeenCalledOnce();
  });
});
