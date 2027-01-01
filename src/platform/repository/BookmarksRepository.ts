export type BookmarkEntry = {
  id: string;
  title: string;
  url: string;
  folder: string;
};

export const flattenBookmarks = (
  nodes: chrome.bookmarks.BookmarkTreeNode[],
  folder = "",
): BookmarkEntry[] =>
  nodes.flatMap((node): BookmarkEntry[] => {
    if (node.url) {
      return [
        { id: node.id, title: node.title || node.url, url: node.url, folder },
      ];
    }
    const path = [folder, node.title].filter(Boolean).join(" / ");
    return flattenBookmarks(node.children ?? [], path);
  });

export const getBookmarks = async () =>
  flattenBookmarks(await chrome.bookmarks.getTree());

export const findBookmarks = (entries: BookmarkEntry[], searchText: string) => {
  const query = searchText.trim().toLowerCase();
  if (!query) return [];
  return entries.filter(
    (entry) =>
      entry.title.toLowerCase().includes(query) ||
      entry.url.toLowerCase().includes(query) ||
      entry.folder.toLowerCase().includes(query),
  );
};

export const openBookmark = async (entry: BookmarkEntry) => {
  const url = new URL(entry.url);
  // A bookmark search opens pages, never executes bookmarklet code.
  if (["javascript:", "data:"].includes(url.protocol)) {
    throw new Error("Unsupported bookmark URL");
  }
  const tabs = await chrome.tabs.query({ windowType: "normal" });
  const existing = tabs.find(
    (tab) =>
      tab.id !== undefined &&
      (tab.url === url.href || tab.pendingUrl === url.href),
  );
  if (existing) {
    await chrome.tabs.update(existing.id, { active: true });
    await chrome.windows.update(existing.windowId, {
      state: "maximized",
      focused: true,
    });
  } else {
    const tab = await chrome.tabs.create({ url: url.href, active: true });
    await chrome.windows.update(tab.windowId, {
      state: "maximized",
      focused: true,
    });
  }
};
