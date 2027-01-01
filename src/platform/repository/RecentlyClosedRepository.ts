export type RecentlyClosedEntry = {
  sessionId: string;
  closedAt: number;
  kind: "tab" | "window";
  tabs: { title: string; url: string }[];
};

export const toRecentlyClosedEntries = (
  sessions: chrome.sessions.Session[],
): RecentlyClosedEntry[] =>
  sessions
    .flatMap((session): RecentlyClosedEntry[] => {
      const source = session.tab ?? session.window;
      if (!source?.sessionId) return [];

      const tabs = session.tab ? [session.tab] : (session.window?.tabs ?? []);
      return [
        {
          sessionId: source.sessionId,
          closedAt: session.lastModified * 1000,
          kind: session.tab ? "tab" : "window",
          tabs: tabs.map((tab) => ({
            title: tab.title || tab.url || "",
            url: tab.url || "",
          })),
        },
      ];
    })
    .sort((a, b) => b.closedAt - a.closedAt);

// Keep the newest-first order and count each restorable entry only once,
// even when a window contains multiple tabs matching the search.
export const findRecentlyClosedEntries = (
  entries: RecentlyClosedEntry[] | null,
  searchText: string,
) => {
  const query = searchText.trim().toLocaleLowerCase();
  if (!query || entries === null) {
    return {
      ordered: entries,
      count: entries === null ? undefined : 0,
    };
  }

  const matches = entries.filter((entry) =>
    entry.tabs.some((tab) =>
      `${tab.title} ${tab.url}`.toLocaleLowerCase().includes(query),
    ),
  );
  return { ordered: matches, count: matches.length };
};

export const getRecentlyClosedEntries = async () =>
  toRecentlyClosedEntries(await chrome.sessions.getRecentlyClosed());

export const restoreRecentlyClosedEntry = async (sessionId: string) => {
  if (!sessionId) throw new Error("Missing session ID");
  const restored = await chrome.sessions.restore(sessionId);
  const windowId = restored.tab?.windowId ?? restored.window?.id;
  if (typeof windowId !== "number" || windowId < 0) {
    throw new Error("Missing restored window ID");
  }
  await chrome.windows.update(windowId, { state: "maximized", focused: true });
  return restored;
};
