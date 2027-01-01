import { afterEach, describe, expect, it, vi } from "vitest";
import { addMaximizedNavigationListener } from "../../../src/platform/background/MaximizedNavigation";
import {
  groupSearchMatchesInBackground,
  type MaximizedNavigationRequest,
  openBookmarkMaximized,
  restoreSessionMaximized,
} from "../../../src/platform/repository/MaximizedNavigationRepository";

const entry = {
  id: "1",
  title: "Test",
  folder: "",
  url: "https://example.org/",
};

describe("maximized navigation service worker", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("finishes bookmark and session requests asynchronously in the worker", async () => {
    const addListener = vi.fn();
    const update = vi.fn().mockResolvedValue({});
    vi.stubGlobal("chrome", {
      runtime: { id: "extension", onMessage: { addListener } },
      tabs: {
        query: vi.fn().mockResolvedValue([]),
        create: vi.fn().mockResolvedValue({ id: 1, windowId: 2 }),
      },
      sessions: { restore: vi.fn().mockResolvedValue({ window: { id: 3 } }) },
      windows: { update },
    });
    addMaximizedNavigationListener();
    const listener = addListener.mock.calls[0][0];
    const request = (message: MaximizedNavigationRequest) =>
      new Promise((resolve) => {
        expect(listener(message, { id: "extension" }, resolve)).toBe(true);
      });

    expect(
      await request({ type: "tabtakt:openBookmarkMaximized", entry }),
    ).toEqual({ ok: true });
    expect(
      await request({
        type: "tabtakt:restoreSessionMaximized",
        sessionId: "session",
      }),
    ).toEqual({ ok: true });
    expect(update).toHaveBeenNthCalledWith(1, 2, {
      state: "maximized",
      focused: true,
    });
    expect(update).toHaveBeenNthCalledWith(2, 3, {
      state: "maximized",
      focused: true,
    });
    expect(
      listener({ type: "other" }, { id: "extension" }, vi.fn()),
    ).toBeUndefined();
    expect(
      listener(
        { type: "tabtakt:openBookmarkMaximized", entry },
        { id: "other" },
        vi.fn(),
      ),
    ).toBeUndefined();
    expect(update).toHaveBeenCalledTimes(2);
  });

  it("serializes simultaneous search grouping requests and reuses the first group", async () => {
    const addListener = vi.fn();
    const browserTabs = [
      { id: 1, windowId: 2, incognito: false, pinned: false },
      { id: 2, windowId: 2, incognito: false, pinned: false },
    ];
    const groups: { id: number; title: string; windowId: number }[] = [];
    const group = vi.fn().mockResolvedValue(55);
    const rename = vi.fn(async (id, properties) => {
      groups.push({ id, title: properties.title, windowId: 2 });
    });
    vi.stubGlobal("chrome", {
      runtime: { id: "extension", onMessage: { addListener } },
      windows: {
        getLastFocused: vi.fn().mockResolvedValue({ id: 2, incognito: false }),
        getAll: vi.fn().mockResolvedValue([{ id: 2, incognito: false }]),
      },
      tabs: {
        query: vi.fn().mockResolvedValue(browserTabs),
        get: vi.fn(async (id) => browserTabs.find((tab) => tab.id === id)),
        group,
      },
      tabGroups: { query: vi.fn(async () => groups), update: rename },
    });
    addMaximizedNavigationListener();
    const listener = addListener.mock.calls[0][0];
    const request = (id: number) =>
      new Promise((resolve) => {
        expect(
          listener(
            {
              type: "tabtakt:groupSearchMatches",
              keyword: "pdf",
              source: { kind: "tabs", tabIds: [id] },
            },
            { id: "extension" },
            resolve,
          ),
        ).toBe(true);
      });
    expect(await Promise.all([request(1), request(2)])).toEqual([
      { ok: true },
      { ok: true },
    ]);
    expect(group).toHaveBeenNthCalledWith(1, {
      createProperties: { windowId: 2 },
      tabIds: [1],
    });
    expect(group).toHaveBeenNthCalledWith(2, { groupId: 55, tabIds: [2] });
    expect(rename).toHaveBeenCalledOnce();
  });

  it("routes both UI actions to the worker and rejects a failed response", async () => {
    const sendMessage = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal("chrome", { runtime: { sendMessage } });
    await openBookmarkMaximized(entry);
    await restoreSessionMaximized("session");
    expect(sendMessage).toHaveBeenNthCalledWith(1, {
      type: "tabtakt:openBookmarkMaximized",
      entry,
    });
    expect(sendMessage).toHaveBeenNthCalledWith(2, {
      type: "tabtakt:restoreSessionMaximized",
      sessionId: "session",
    });
    await groupSearchMatchesInBackground("pdf", {
      kind: "bookmarks",
      urls: ["https://example.org/"],
    });
    expect(sendMessage).toHaveBeenNthCalledWith(3, {
      type: "tabtakt:groupSearchMatches",
      keyword: "pdf",
      source: { kind: "bookmarks", urls: ["https://example.org/"] },
    });
    sendMessage.mockResolvedValue({ ok: false });
    await expect(restoreSessionMaximized("expired")).rejects.toThrow();
  });
});
