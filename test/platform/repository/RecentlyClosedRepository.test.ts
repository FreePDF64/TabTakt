import { afterEach, describe, expect, it, vi } from "vitest";
import {
  findRecentlyClosedEntries,
  getRecentlyClosedEntries,
  restoreRecentlyClosedEntry,
  toRecentlyClosedEntries,
} from "../../../src/platform/repository/RecentlyClosedRepository";

const tab = (sessionId: string, title?: string, url?: string) =>
  ({ sessionId, title, url }) as chrome.tabs.Tab;
const windowSession = {
  sessionId: "window",
  tabs: [tab("nested", "A", "https://a.example")],
} as chrome.windows.Window;

describe("recently closed sessions", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("returns tabs and windows newest first with timestamp and title", () => {
    expect(
      toRecentlyClosedEntries([
        { lastModified: 1, tab: tab("tab", "Example", "https://example.org") },
        { lastModified: 2, window: windowSession },
      ]),
    ).toEqual([
      {
        sessionId: "window",
        kind: "window",
        closedAt: 2000,
        tabs: [{ title: "A", url: "https://a.example" }],
      },
      {
        sessionId: "tab",
        kind: "tab",
        closedAt: 1000,
        tabs: [{ title: "Example", url: "https://example.org" }],
      },
    ]);
  });

  it("ignores entries without a restorable ID and accepts missing metadata", () => {
    expect(
      toRecentlyClosedEntries([
        { lastModified: 1, tab: tab("") },
        {
          lastModified: 2,
          tab: tab("fallback", undefined, "https://example.org"),
        },
        { lastModified: 3, tab: tab("untitled") },
      ]),
    ).toEqual([
      {
        sessionId: "untitled",
        kind: "tab",
        closedAt: 3000,
        tabs: [{ title: "", url: "" }],
      },
      {
        sessionId: "fallback",
        kind: "tab",
        closedAt: 2000,
        tabs: [{ title: "https://example.org", url: "https://example.org" }],
      },
    ]);
  });

  it("reads native sessions and restores the exact chosen ID", async () => {
    const getRecentlyClosed = vi
      .fn()
      .mockResolvedValue([{ lastModified: 3, tab: tab("chosen") }]);
    const restore = vi
      .fn()
      .mockResolvedValue({ tab: { ...tab("chosen"), windowId: 17 } });
    const update = vi.fn().mockResolvedValue({});
    vi.stubGlobal("chrome", {
      sessions: { getRecentlyClosed, restore },
      windows: { update },
    });
    expect((await getRecentlyClosedEntries())[0].sessionId).toBe("chosen");
    expect(getRecentlyClosed).toHaveBeenCalledOnce();
    await restoreRecentlyClosedEntry("chosen");
    expect(restore).toHaveBeenCalledWith("chosen");
    expect(update).toHaveBeenCalledWith(17, {
      state: "maximized",
      focused: true,
    });
    expect(update.mock.invocationCallOrder[0]).toBeGreaterThan(
      restore.mock.invocationCallOrder[0],
    );
    await expect(restoreRecentlyClosedEntry("")).rejects.toThrow();
    expect(restore).toHaveBeenCalledOnce();
  });

  it("uses the actual restored window ID when restoring an entire window", async () => {
    const restored = { window: { id: 22 } };
    const restore = vi.fn().mockResolvedValue(restored);
    const update = vi.fn().mockResolvedValue({});
    vi.stubGlobal("chrome", { sessions: { restore }, windows: { update } });
    expect(await restoreRecentlyClosedEntry("window")).toBe(restored);
    expect(update).toHaveBeenCalledWith(22, {
      state: "maximized",
      focused: true,
    });
  });

  it("does not maximize an unrelated window if the restored session has no window ID", async () => {
    const restore = vi.fn().mockResolvedValue({ window: {} });
    const update = vi.fn();
    vi.stubGlobal("chrome", { sessions: { restore }, windows: { update } });
    await expect(restoreRecentlyClosedEntry("window")).rejects.toThrow(
      "Missing restored window ID",
    );
    expect(update).not.toHaveBeenCalled();
  });

  it("propagates browser failures instead of treating them as successful restores", async () => {
    vi.stubGlobal("chrome", {
      sessions: { restore: vi.fn().mockRejectedValue(new Error("expired")) },
    });
    await expect(restoreRecentlyClosedEntry("expired")).rejects.toThrow(
      "expired",
    );
  });
});

describe("recently closed search hit counts", () => {
  const entries = toRecentlyClosedEntries([
    { lastModified: 1, tab: tab("hit", "PDF viewer") },
    { lastModified: 3, tab: tab("other", "Other page") },
    {
      lastModified: 2,
      window: {
        sessionId: "window-hit",
        tabs: [
          tab("one", "PDF tool"),
          tab("two", "Viewer", "https://example.org/pdf"),
        ],
      } as chrome.windows.Window,
    },
  ]);

  it("counts a window once, displays only matches and preserves ordering", () => {
    const result = findRecentlyClosedEntries(entries, "  pDf ");
    expect(result.count).toBe(2);
    expect(result.ordered?.map((e) => e.sessionId)).toEqual([
      "window-hit",
      "hit",
    ]);
    expect(entries.map((e) => e.sessionId)).toEqual([
      "other",
      "window-hit",
      "hit",
    ]);
  });

  it("hides non-matches and restores all entries when the query is blank", () => {
    expect(findRecentlyClosedEntries(entries, "unknown")).toEqual({
      ordered: [],
      count: 0,
    });
    expect(findRecentlyClosedEntries(entries, " ")).toEqual({
      ordered: entries,
      count: 0,
    });
  });

  it("finds matching URLs in closed windows and titles in closed tabs", () => {
    expect(
      findRecentlyClosedEntries(entries, "example.org/pdf").ordered?.map(
        (e) => e.sessionId,
      ),
    ).toEqual(["window-hit"]);
    expect(
      findRecentlyClosedEntries(entries, "viewer").ordered?.map(
        (e) => e.sessionId,
      ),
    ).toEqual(["window-hit", "hit"]);
    expect(findRecentlyClosedEntries(entries, "other page").count).toBe(1);
  });

  it("distinguishes the loading state from an empty session list", () => {
    expect(findRecentlyClosedEntries(null, "pdf")).toEqual({
      ordered: null,
      count: undefined,
    });
    expect(findRecentlyClosedEntries([], "pdf")).toEqual({
      ordered: [],
      count: 0,
    });
  });
});
