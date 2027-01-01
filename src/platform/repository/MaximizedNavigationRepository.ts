import type { BookmarkEntry } from "./BookmarksRepository";
import type { SearchGroupingSource } from "./SearchGroupingRepository";

export type MaximizedNavigationRequest =
  | { type: "tabtakt:openBookmarkMaximized"; entry: BookmarkEntry }
  | { type: "tabtakt:restoreSessionMaximized"; sessionId: string }
  | {
      type: "tabtakt:groupSearchMatches";
      keyword: string;
      source: SearchGroupingSource;
    };

export type MaximizedNavigationResponse = { ok: boolean };

// Let the service worker finish the operation even if the popup disappears
// when the active tab or focused browser window changes.
const requestMaximizedNavigation = async (
  request: MaximizedNavigationRequest,
) => {
  const response: MaximizedNavigationResponse =
    await chrome.runtime.sendMessage(request);
  if (!response?.ok) throw new Error("Maximized navigation failed");
};

export const openBookmarkMaximized = (entry: BookmarkEntry) =>
  requestMaximizedNavigation({
    type: "tabtakt:openBookmarkMaximized",
    entry,
  });

export const restoreSessionMaximized = (sessionId: string) =>
  requestMaximizedNavigation({
    type: "tabtakt:restoreSessionMaximized",
    sessionId,
  });

export const groupSearchMatchesInBackground = (
  keyword: string,
  source: SearchGroupingSource,
) =>
  requestMaximizedNavigation({
    type: "tabtakt:groupSearchMatches",
    keyword,
    source,
  });
