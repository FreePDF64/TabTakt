import {
  RESOLVE_DUPLICATES_REQUEST,
  type ResolveDuplicatesResponse,
  type ResolveDuplicatesResult,
} from "../repository/ResolveDuplicatesRepository";

// Allow identical browser-internal pages (new tab, settings, history,
// downloads, etc.) as well as web and local file URLs. Other schemes,
// such as extension pages and about:blank, remain excluded.
const isComparableUrl = (url?: string): url is string =>
  typeof url === "string" &&
  (/^(?:https?|file|chrome|chrome-search|chrome-untrusted|edge|brave|vivaldi|opera):\/\//i.test(
    url,
  ) ||
    /^about:newtab$/i.test(url));

const hasStableUrl = (tab: chrome.tabs.Tab, url: string) =>
  tab.url === url && (!tab.pendingUrl || tab.pendingUrl === url);

const canClose = (tab: chrome.tabs.Tab, url: string) =>
  !tab.pinned && !tab.audible && hasStableUrl(tab, url);

const closeDuplicate = async (
  id: number,
  survivorId: number,
  url: string,
): Promise<boolean> => {
  // Do not remove a tab that has navigated, become protected, or lost its
  // surviving counterpart since the initial snapshot.
  const [current, survivor] = await Promise.all([
    chrome.tabs.get(id),
    chrome.tabs.get(survivorId),
  ]);
  if (
    !canClose(current, url) ||
    !hasStableUrl(survivor, url) ||
    current.incognito !== survivor.incognito
  )
    return false;

  if (current.active) {
    const sourceWindow = await chrome.windows.get(current.windowId);
    if (sourceWindow.focused || current.windowId === survivor.windowId) {
      await chrome.tabs.update(survivor.id, { active: true });
      if (sourceWindow.focused && current.windowId !== survivor.windowId) {
        await chrome.windows.update(survivor.windowId, { focused: true });
      }
    }
    // Focus changes are asynchronous, so check both tabs again.
    const [lastCandidate, lastSurvivor] = await Promise.all([
      chrome.tabs.get(id),
      chrome.tabs.get(survivor.id),
    ]);
    if (
      !canClose(lastCandidate, url) ||
      !hasStableUrl(lastSurvivor, url) ||
      lastCandidate.incognito !== lastSurvivor.incognito
    )
      return false;
  }
  await chrome.tabs.remove(id);
  return true;
};

export const resolveAllDuplicates =
  async (): Promise<ResolveDuplicatesResult> => {
    const tabs = await chrome.tabs.query({ windowType: "normal" });
    const groups = new Map<string, chrome.tabs.Tab[]>();
    const result = { closed: 0, failed: 0 };

    for (const tab of tabs) {
      if (
        tab.id === undefined ||
        !isComparableUrl(tab.url) ||
        !hasStableUrl(tab, tab.url)
      )
        continue;
      const key = JSON.stringify([tab.incognito, tab.url]);
      const group = groups.get(key);
      if (group) group.push(tab);
      else groups.set(key, [tab]);
    }

    for (const group of Array.from(groups.values())) {
      if (group.length < 2) continue;
      // Keep every protected copy, otherwise prefer an active/recently used tab.
      group.sort(
        (a, b) =>
          Number(b.pinned || b.audible) - Number(a.pinned || a.audible) ||
          Number(b.pinned) - Number(a.pinned) ||
          Number(b.active) - Number(a.active) ||
          (b.lastAccessed ?? 0) - (a.lastAccessed ?? 0) ||
          a.id - b.id,
      );
      const survivor = group[0];
      for (const candidate of group.slice(1)) {
        if (!canClose(candidate, survivor.url)) continue;
        try {
          if (await closeDuplicate(candidate.id, survivor.id, survivor.url)) {
            result.closed++;
          }
        } catch {
          // A tab may have disappeared or the browser may refuse to close it.
          // Leave this candidate untouched and continue with other groups.
          result.failed++;
        }
      }
    }
    return result;
  };

export const addResolveDuplicatesListener = () => {
  // Complete the explicit action even when the popup closes. Concurrent clicks
  // in different views share one operation instead of removing both copies.
  let running: Promise<ResolveDuplicatesResult> | undefined;
  chrome.runtime.onMessage.addListener(
    (
      message,
      sender,
      sendResponse: (response: ResolveDuplicatesResponse) => void,
    ) => {
      if (
        sender.id !== chrome.runtime.id ||
        message?.type !== RESOLVE_DUPLICATES_REQUEST
      )
        return;
      if (!running) {
        running = resolveAllDuplicates().finally(() => {
          running = undefined;
        });
      }
      void running.then(
        (result) => sendResponse({ ok: true, result }),
        () => sendResponse({ ok: false }),
      );
      return true;
    },
  );
};
