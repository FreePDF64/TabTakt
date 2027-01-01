import { openBookmark } from "../repository/BookmarksRepository";
import type {
  MaximizedNavigationRequest,
  MaximizedNavigationResponse,
} from "../repository/MaximizedNavigationRepository";
import { restoreRecentlyClosedEntry } from "../repository/RecentlyClosedRepository";

import { groupSearchMatches } from "../repository/SearchGroupingRepository";

// Serialize bulk group actions, so concurrent clicks cannot create two
// groups for the same keyword while the first action is still running.
let groupingQueue: Promise<void> = Promise.resolve();

export const addMaximizedNavigationListener = () => {
  chrome.runtime.onMessage.addListener(
    (
      message: MaximizedNavigationRequest,
      sender,
      sendResponse: (response: MaximizedNavigationResponse) => void,
    ) => {
      if (sender.id !== chrome.runtime.id) return;
      let operation: Promise<unknown>;
      switch (message?.type) {
        case "tabtakt:openBookmarkMaximized":
          operation = openBookmark(message.entry);
          break;
        case "tabtakt:restoreSessionMaximized":
          operation = restoreRecentlyClosedEntry(message.sessionId);
          break;
        case "tabtakt:groupSearchMatches":
          operation = groupingQueue.then(() =>
            groupSearchMatches(message.keyword, message.source),
          );
          groupingQueue = operation.then(
            () => undefined,
            () => undefined,
          );
          break;
        default:
          return;
      }
      void operation.then(
        () => sendResponse({ ok: true }),
        () => sendResponse({ ok: false }),
      );
      return true;
    },
  );
};
