import { useEffect, useState } from "react";
import {
  type BookmarkEntry,
  getBookmarks,
} from "../../platform/repository/BookmarksRepository";

// Enabled only while the user is browsing or searching bookmarks. No data persisted or read at startup.
export const useBookmarks = (enabled: boolean) => {
  const [bookmarks, setBookmarks] = useState<BookmarkEntry[] | null>(null);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    if (!enabled) {
      setBookmarks(null);
      setLoadError(false);
      return;
    }
    let active = true;
    let request = 0;
    let timer: ReturnType<typeof setTimeout>;
    const load = async () => {
      const current = ++request;
      try {
        const entries = await getBookmarks();
        if (active && current === request) {
          setBookmarks(entries);
          setLoadError(false);
        }
      } catch {
        if (active && current === request) {
          setBookmarks([]);
          setLoadError(true);
        }
      }
    };
    const refresh = () => {
      ++request;
      clearTimeout(timer);
      timer = setTimeout(() => void load(), 100);
    };
    const events = [
      chrome.bookmarks?.onCreated,
      chrome.bookmarks?.onRemoved,
      chrome.bookmarks?.onChanged,
      chrome.bookmarks?.onMoved,
      chrome.bookmarks?.onImportEnded,
      chrome.bookmarks?.onChildrenReordered,
    ];
    events.forEach((event) => event?.addListener(refresh));
    void load();
    return () => {
      active = false;
      clearTimeout(timer);
      events.forEach((event) => event?.removeListener(refresh));
    };
  }, [enabled]);

  return { bookmarks, loadError };
};
