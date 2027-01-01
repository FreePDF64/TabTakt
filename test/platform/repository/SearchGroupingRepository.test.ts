import { afterEach, describe, expect, it, vi } from "vitest";
import type { RecentlyClosedEntry } from "../../../src/platform/repository/RecentlyClosedRepository";
import { groupSearchMatches } from "../../../src/platform/repository/SearchGroupingRepository";

const tab = (
  id: number,
  url: string,
  windowId = 1,
  pinned = false,
  groupId = -1,
) =>
  ({ id, url, windowId, pinned, groupId, incognito: false }) as chrome.tabs.Tab;
const recent = (
  sessionId: string,
  kind: "tab" | "window",
  tabs: RecentlyClosedEntry["tabs"],
): RecentlyClosedEntry => ({ sessionId, kind, tabs, closedAt: 123 });
const group = (id: number, title: string, windowId = 1) =>
  ({ id, title, windowId }) as chrome.tabGroups.TabGroup;

const mockBrowser = (
  initial: chrome.tabs.Tab[] = [],
  groups: chrome.tabGroups.TabGroup[] = [],
) => {
  const tabs = [...initial];
  let nextId = 100;
  const create = vi.fn(async (properties: chrome.tabs.CreateProperties) => {
    const created = tab(nextId++, properties.url, properties.windowId);
    tabs.push(created);
    return created;
  });
  const get = vi.fn(async (id: number) => {
    const found = tabs.find((candidate) => candidate.id === id);
    if (!found) throw new Error("Missing tab");
    return found;
  });
  const move = vi.fn(
    async (id: number, properties: chrome.tabs.MoveProperties) => {
      const found = await get(id);
      found.windowId = properties.windowId;
      return found;
    },
  );
  const grouping = vi.fn().mockResolvedValue(92);
  const rename = vi.fn().mockResolvedValue({});
  const focus = vi.fn().mockResolvedValue({});
  const restore = vi.fn(async (sessionId: string) => {
    const restored = tab(nextId++, `https://test.example/${sessionId}`, 2);
    tabs.push(restored);
    return { tab: restored };
  });
  vi.stubGlobal("chrome", {
    windows: {
      getLastFocused: vi.fn().mockResolvedValue({ id: 1, incognito: false }),
      getAll: vi.fn().mockResolvedValue([
        { id: 1, incognito: false },
        { id: 2, incognito: false },
        { id: 3, incognito: true },
      ]),
      update: focus,
    },
    tabs: {
      query: vi.fn(async () => tabs),
      create,
      get,
      move,
      group: grouping,
    },
    tabGroups: { query: vi.fn().mockResolvedValue(groups), update: rename },
    sessions: { restore },
  });
  return { create, get, move, grouping, rename, focus, restore };
};

describe("grouping search results", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("groups open unpinned hits only, using an existing exact group once", async () => {
    const browser = mockBrowser(
      [
        tab(1, "https://one.example/", 1),
        tab(2, "https://two.example/", 2, true),
        tab(3, "https://three.example/", 2),
      ],
      [group(12, "pdf", 2), group(13, "pdf", 3)],
    );
    await groupSearchMatches(" pdf ", { kind: "tabs", tabIds: [1, 2, 1, 3] });
    expect(browser.move).toHaveBeenCalledExactlyOnceWith(1, {
      windowId: 2,
      index: -1,
    });
    expect(browser.grouping).toHaveBeenCalledExactlyOnceWith({
      groupId: 12,
      tabIds: [1, 3],
    });
    expect(browser.rename).not.toHaveBeenCalled();
    expect(browser.create).not.toHaveBeenCalled();
  });

  it("reuses unpinned existing bookmark tabs and opens each new URL only once", async () => {
    const browser = mockBrowser([
      tab(5, "https://same.example/", 2),
      tab(6, "https://pinned.example/", 1, true),
    ]);
    await groupSearchMatches("PDF", {
      kind: "bookmarks",
      urls: [
        "https://same.example",
        "https://new.example",
        "https://new.example/",
        "https://pinned.example/",
      ],
    });
    expect(browser.create).toHaveBeenCalledExactlyOnceWith({
      windowId: 1,
      url: "https://new.example/",
      active: false,
    });
    expect(browser.move).toHaveBeenCalledExactlyOnceWith(5, {
      windowId: 1,
      index: -1,
    });
    expect(browser.grouping).toHaveBeenCalledExactlyOnceWith({
      createProperties: { windowId: 1 },
      tabIds: [5, 100],
    });
    expect(browser.rename).toHaveBeenCalledExactlyOnceWith(92, {
      title: "PDF",
    });
    expect(browser.focus).toHaveBeenCalledExactlyOnceWith(1, {
      state: "maximized",
      focused: true,
    });
  });

  it("restores matching tab sessions but opens only matching URLs from a window session", async () => {
    const browser = mockBrowser([], [group(18, "pdf")]);
    const one = recent("single", "tab", [
      { title: "PDF manual", url: "https://a.example/" },
    ]);
    const window = recent("window", "window", [
      { title: "PDF tools", url: "https://b.example/" },
      { title: "Unrelated", url: "https://c.example/" },
      { title: "Viewer", url: "https://d.example/pdf" },
    ]);
    await groupSearchMatches("pdf", {
      kind: "recently",
      entries: [
        one,
        window,
        one,
        recent("other", "tab", [
          { title: "Other", url: "https://other.example/" },
        ]),
      ],
    });
    expect(browser.restore).toHaveBeenCalledExactlyOnceWith("single");
    expect(
      browser.create.mock.calls.map(([properties]) => properties.url),
    ).toEqual(["https://b.example/", "https://d.example/pdf"]);
    expect(browser.move).toHaveBeenCalledExactlyOnceWith(100, {
      windowId: 1,
      index: -1,
    });
    expect(browser.grouping).toHaveBeenCalledExactlyOnceWith({
      groupId: 18,
      tabIds: [100, 101, 102],
    });
    expect(browser.rename).not.toHaveBeenCalled();
  });

  it("combines all three sources into one group without duplicate URLs", async () => {
    const browser = mockBrowser([
      tab(5, "https://open.example/pdf", 1),
      tab(6, "https://pinned.example/pdf", 1, true),
    ]);
    await groupSearchMatches("pdf", {
      kind: "all",
      tabIds: [5, 6],
      urls: [
        "https://open.example/pdf",
        "https://closed.example/pdf",
        "https://bookmark.example/pdf",
      ],
      entries: [
        recent("already-open", "tab", [
          { title: "PDF", url: "https://open.example/pdf" },
        ]),
        recent("closed", "tab", [
          { title: "PDF", url: "https://closed.example/pdf" },
        ]),
        recent("old-window", "window", [
          { title: "PDF", url: "https://window.example/pdf" },
          { title: "Unrelated", url: "https://unrelated.example/" },
        ]),
      ],
    });
    expect(browser.restore).toHaveBeenCalledExactlyOnceWith("closed");
    expect(
      browser.create.mock.calls.map(([properties]) => properties.url),
    ).toEqual(["https://window.example/pdf", "https://bookmark.example/pdf"]);
    expect(browser.grouping).toHaveBeenCalledExactlyOnceWith({
      createProperties: { windowId: 1 },
      tabIds: [5, 100, 101, 102],
    });
    expect(browser.rename).toHaveBeenCalledExactlyOnceWith(92, {
      title: "pdf",
    });
  });

  it("reuses the same group when the combined search has only recently closed matches", async () => {
    const browser = mockBrowser([], [group(18, "pdf")]);
    await groupSearchMatches("pdf", {
      kind: "all",
      tabIds: [],
      urls: [],
      entries: [
        recent("closed", "tab", [
          { title: "PDF", url: "https://closed.example/pdf" },
        ]),
      ],
    });
    expect(browser.restore).toHaveBeenCalledExactlyOnceWith("closed");
    expect(browser.grouping).toHaveBeenCalledExactlyOnceWith({
      groupId: 18,
      tabIds: [100],
    });
    expect(browser.rename).not.toHaveBeenCalled();
  });

  it("groups successful bookmark hits but reports invalid bookmarklets as a partial failure", async () => {
    const browser = mockBrowser();
    await expect(
      groupSearchMatches("pdf", {
        kind: "bookmarks",
        urls: [
          "javascript:alert(1)",
          "data:text/html,test",
          "https://ok.example/",
        ],
      }),
    ).rejects.toThrow("Some search matches");
    expect(browser.create).toHaveBeenCalledExactlyOnceWith({
      windowId: 1,
      url: "https://ok.example/",
      active: false,
    });
    expect(browser.grouping).toHaveBeenCalledOnce();
  });

  it("continues after an expired closed session and groups other successful results", async () => {
    const browser = mockBrowser();
    browser.restore.mockRejectedValueOnce(new Error("expired"));
    const entry = (id: string) =>
      recent(id, "tab", [{ title: "PDF", url: `https://x.example/${id}` }]);
    await expect(
      groupSearchMatches("pdf", {
        kind: "recently",
        entries: [entry("expired"), entry("ok")],
      }),
    ).rejects.toThrow();
    expect(browser.restore).toHaveBeenCalledTimes(2);
    expect(browser.grouping).toHaveBeenCalledExactlyOnceWith({
      createProperties: { windowId: 1 },
      tabIds: [100],
    });
  });

  it("does not create empty groups for blank queries or pinned-only results", async () => {
    const browser = mockBrowser([tab(1, "https://example.org/", 1, true)]);
    await groupSearchMatches(" ", { kind: "tabs", tabIds: [1] });
    await expect(
      groupSearchMatches("pdf", { kind: "tabs", tabIds: [1] }),
    ).rejects.toThrow("No eligible tabs");
    expect(browser.grouping).not.toHaveBeenCalled();
  });
});
