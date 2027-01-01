import { afterEach, describe, expect, it, vi } from "vitest";
import {
  findBookmarks,
  flattenBookmarks,
  getBookmarks,
  openBookmark,
} from "../../../src/platform/repository/BookmarksRepository";

const tree: chrome.bookmarks.BookmarkTreeNode[] = [
  {
    id: "0",
    syncing: false,
    title: "",
    children: [
      {
        id: "1",
        syncing: false,
        title: "Bar",
        children: [
          {
            id: "2",
            syncing: false,
            title: "Nested",
            children: [
              {
                id: "3",
                syncing: false,
                title: "Example title",
                url: "https://example.org/path",
              },
              {
                id: "4",
                syncing: false,
                title: "",
                url: "https://other.example/",
              },
            ],
          },
          { id: "5", syncing: false, title: "Empty folder", children: [] },
        ],
      },
    ],
  },
];
const entries = flattenBookmarks(tree);
describe("local bookmark search", () => {
  afterEach(() => vi.unstubAllGlobals());
  it("finds nested bookmarks but not folders, retaining folder paths", () => {
    expect(entries).toHaveLength(2);
    expect(entries[0].folder).toBe("Bar / Nested");
    expect(entries[1].title).toBe("https://other.example/");
  });
  it("matches titles and URLs without case sensitivity and rejects blank searches", () => {
    expect(findBookmarks(entries, "EXAMPLE TITLE")).toEqual([entries[0]]);
    expect(findBookmarks(entries, " /PATH ")).toEqual([entries[0]]);
    expect(findBookmarks(entries, "  ")).toEqual([]);
    expect(findBookmarks(entries, "missing")).toEqual([]);
  });
  it("finds bookmarks by nested folder path, independent of case", () => {
    expect(findBookmarks(entries, "BAR / NESTED")).toEqual(entries);
    expect(findBookmarks(entries, "nested")).toEqual(entries);
    expect(findBookmarks(entries, "Empty folder")).toEqual([]);
  });
  it("reads only the native bookmark tree", async () => {
    const getTree = vi.fn().mockResolvedValue(tree);
    vi.stubGlobal("chrome", { bookmarks: { getTree } });
    expect(await getBookmarks()).toEqual(entries);
    expect(getTree).toHaveBeenCalledOnce();
  });
  it("activates an exact existing URL across browser windows instead of duplicating it", async () => {
    const query = vi
      .fn()
      .mockResolvedValue([{ id: 8, windowId: 7, url: entries[0].url }]);
    const update = vi.fn().mockResolvedValue({});
    const focus = vi.fn().mockResolvedValue({});
    const create = vi.fn();
    vi.stubGlobal("chrome", {
      tabs: { query, update, create },
      windows: { update: focus },
    });
    await openBookmark(entries[0]);
    expect(query).toHaveBeenCalledWith({ windowType: "normal" });
    expect(update).toHaveBeenCalledWith(8, { active: true });
    expect(focus).toHaveBeenCalledWith(7, {
      state: "maximized",
      focused: true,
    });
    expect(focus.mock.invocationCallOrder[0]).toBeGreaterThan(
      update.mock.invocationCallOrder[0],
    );
    expect(create).not.toHaveBeenCalled();
  });
  it("creates a new active tab for an unopened URL", async () => {
    const create = vi.fn().mockResolvedValue({ id: 21, windowId: 12 });
    const update = vi.fn().mockResolvedValue({});
    vi.stubGlobal("chrome", {
      tabs: { query: vi.fn().mockResolvedValue([]), create },
      windows: { update },
    });
    await openBookmark(entries[0]);
    expect(create).toHaveBeenCalledWith({ url: entries[0].url, active: true });
    expect(update).toHaveBeenCalledWith(12, {
      state: "maximized",
      focused: true,
    });
    expect(update.mock.invocationCallOrder[0]).toBeGreaterThan(
      create.mock.invocationCallOrder[0],
    );
  });
  it("does not execute bookmarklets or data URLs", async () => {
    const query = vi.fn();
    const create = vi.fn();
    vi.stubGlobal("chrome", { tabs: { query, create } });
    await expect(
      openBookmark({ ...entries[0], url: "javascript:alert(1)" }),
    ).rejects.toThrow();
    await expect(
      openBookmark({ ...entries[0], url: "data:text/html,hi" }),
    ).rejects.toThrow();
    expect(query).not.toHaveBeenCalled();
    expect(create).not.toHaveBeenCalled();
  });
});
