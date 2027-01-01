import type { RecentlyClosedEntry } from "./RecentlyClosedRepository";

export type SearchGroupingSource =
  | { kind: "tabs"; tabIds: number[] }
  | { kind: "bookmarks"; urls: string[] }
  | { kind: "recently"; entries: RecentlyClosedEntry[] }
  | {
      kind: "all";
      tabIds: number[];
      urls: string[];
      entries: RecentlyClosedEntry[];
    };

const normalizedUrl = (value: string): string | undefined => {
  try {
    const url = new URL(value);
    // Keep the existing bookmark safety rule; never execute bookmarklets.
    if (url.protocol !== "javascript:" && url.protocol !== "data:")
      return url.href;
  } catch {
    // Invalid/missing URL.
  }
  return undefined;
};

const validId = (id: number | undefined): id is number =>
  typeof id === "number" && id >= 0;

// The service worker owns the entire operation, including session restore,
// so a popup disappearing upon focus change cannot interrupt the grouping.
export const groupSearchMatches = async (
  searchText: string,
  source: SearchGroupingSource,
): Promise<void> => {
  const keyword = searchText.trim();
  if (!keyword) return;

  const currentWindow = await chrome.windows.getLastFocused({
    windowTypes: ["normal"],
  });
  const normalWindows = await chrome.windows.getAll({
    windowTypes: ["normal"],
  });
  if (!validId(currentWindow.id)) throw new Error("Missing browser window");

  // Prefer a group in the active normal window; otherwise reuse an exact
  // same-name group in another normal window with the same privacy mode.
  const allowedWindowIds = normalWindows
    .filter((window) => window.incognito === currentWindow.incognito)
    .map((window) => window.id);
  const groups = (await chrome.tabGroups.query({})).filter(
    (group) =>
      group.title === keyword && allowedWindowIds.includes(group.windowId),
  );
  const targetGroup =
    groups.find((group) => group.windowId === currentWindow.id) ?? groups[0];
  const windowId = targetGroup?.windowId ?? currentWindow.id;
  const tabs = (await chrome.tabs.query({ windowType: "normal" })).filter(
    (tab) => tab.incognito === currentWindow.incognito,
  );
  const selected: chrome.tabs.Tab[] = [];
  let failed = false;

  const existingByUrl = new Map<string, chrome.tabs.Tab>();
  // Prefer an existing member of the destination group, then the destination
  // window, over other open tabs with exactly the same URL.
  const priority = (tab: chrome.tabs.Tab) =>
    (targetGroup && tab.groupId === targetGroup.id ? 4 : 0) +
    (tab.windowId === windowId ? 2 : 0) +
    (tab.pinned ? 0 : 10);
  for (const tab of tabs) {
    if (!validId(tab.id)) continue;
    for (const raw of [tab.url, tab.pendingUrl]) {
      const url = normalizedUrl(raw ?? "");
      if (!url) continue;
      const previous = existingByUrl.get(url);
      if (!previous || priority(tab) > priority(previous))
        existingByUrl.set(url, tab);
    }
  }

  const openUrls = async (urls: string[]) => {
    const visited = new Set<string>();
    for (const raw of urls) {
      const url = normalizedUrl(raw);
      if (!url) {
        failed = true;
        continue;
      }
      if (visited.has(url)) continue;
      visited.add(url);
      try {
        const existing = existingByUrl.get(url);
        if (existing) {
          if (!existing.pinned) selected.push(existing);
        } else {
          const tab = await chrome.tabs.create({
            windowId,
            url,
            active: false,
          });
          if (!validId(tab.id)) throw new Error("Missing created tab ID");
          existingByUrl.set(url, tab);
          selected.push(tab);
        }
      } catch {
        failed = true;
      }
    }
  };

  if (source.kind === "tabs" || source.kind === "all") {
    const ids = new Set(source.tabIds);
    selected.push(...tabs.filter((tab) => ids.has(tab.id) && !tab.pinned));
  }
  if (source.kind === "recently" || source.kind === "all") {
    const lower = keyword.toLocaleLowerCase();
    const seenSessions = new Set<string>();
    const windowUrls: string[] = [];
    for (const entry of source.entries) {
      if (seenSessions.has(entry.sessionId)) continue;
      seenSessions.add(entry.sessionId);
      const matching = entry.tabs.filter((tab) =>
        `${tab.title} ${tab.url}`.toLocaleLowerCase().includes(lower),
      );
      if (!matching.length) continue;
      if (entry.kind === "window") {
        // A matched closed window can also contain unrelated pages. Open
        // only its matching URLs and leave the full window session intact.
        windowUrls.push(...matching.map((tab) => tab.url));
        continue;
      }
      try {
        // In the combined search, reuse an already open matching URL rather
        // than restoring a second copy of the same page. Other closed tabs
        // are restored by their session ID (preserving their history).
        const sessionUrl = normalizedUrl(matching[0].url);
        const existing = sessionUrl ? existingByUrl.get(sessionUrl) : undefined;
        if (source.kind === "all" && existing && !existing.pinned) {
          selected.push(existing);
          continue;
        }
        const tab = (await chrome.sessions.restore(entry.sessionId)).tab;
        if (!tab || !validId(tab.id)) throw new Error("Missing restored tab");
        if (!tab.pinned && tab.incognito === currentWindow.incognito) {
          selected.push(tab);
          const url = normalizedUrl(tab.url ?? tab.pendingUrl ?? "");
          if (url) existingByUrl.set(url, tab);
          if (sessionUrl) existingByUrl.set(sessionUrl, tab);
        }
      } catch {
        failed = true;
      }
    }
    await openUrls(windowUrls);
  }
  // Bookmarks are last so a matching restored tab is reused too.
  if (source.kind === "bookmarks" || source.kind === "all") {
    await openUrls(source.urls);
  }

  const ids = new Set<number>();
  for (const tab of selected) {
    if (!validId(tab.id) || ids.has(tab.id) || tab.pinned) continue;
    try {
      // Recheck the live tab: it may have closed, moved, or been pinned.
      const live = await chrome.tabs.get(tab.id);
      if (live.pinned || live.incognito !== currentWindow.incognito) continue;
      if (live.windowId !== windowId)
        await chrome.tabs.move(tab.id, { windowId, index: -1 });
      ids.add(tab.id);
    } catch {
      failed = true;
    }
  }
  const tabIds = Array.from(ids);
  if (!tabIds.length) throw new Error("No eligible tabs");

  if (targetGroup) {
    await chrome.tabs.group({
      groupId: targetGroup.id,
      tabIds: tabIds as [number, ...number[]],
    });
  } else {
    const groupId = await chrome.tabs.group({
      createProperties: { windowId },
      tabIds: tabIds as [number, ...number[]],
    });
    await chrome.tabGroups.update(groupId, { title: keyword });
  }

  if (
    source.kind === "bookmarks" ||
    source.kind === "recently" ||
    (source.kind === "all" &&
      (source.urls.length > 0 || source.entries.length > 0))
  ) {
    await chrome.windows.update(windowId, {
      state: "maximized",
      focused: true,
    });
  }
  // Group successful results even if one of the source entries disappeared.
  // The UI keeps the query visible and reports partial failure.
  if (failed) throw new Error("Some search matches could not be grouped");
};
