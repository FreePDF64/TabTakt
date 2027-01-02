export type HistoryRange = "today" | "yesterday" | "week" | "month" | "all";

export type HistoryEntry = {
  id: string;
  title: string;
  url: string;
  lastVisitTime: number;
};

// Bound each native query, not the browser's own history. Fetch one extra
// result so a truncated count can never be presented as an exact total.
export const HISTORY_LIMIT = 10_000;
export const HISTORY_PAGE_SIZE = 100;
export const historyPermission: chrome.permissions.Permissions = {
  permissions: ["history"],
};

export const historyTimeRange = (range: HistoryRange, now = new Date()) => {
  const start = new Date(now);
  start.setHours(0, 0, 0, 0);
  if (range === "all") return { startTime: 0 };
  if (range === "yesterday") {
    const endTime = start.getTime();
    start.setDate(start.getDate() - 1);
    return { startTime: start.getTime(), endTime };
  }
  if (range === "week") start.setDate(start.getDate() - 6);
  if (range === "month") start.setDate(start.getDate() - 29);
  return { startTime: start.getTime() };
};

export const historyDay = (timestamp: number) => {
  const date = new Date(timestamp);
  date.setHours(0, 0, 0, 0);
  return date.getTime();
};

export const isHistoryUrl = (value: string) => {
  try {
    return ["http:", "https:", "file:", "ftp:"].includes(
      new URL(value).protocol,
    );
  } catch {
    return false;
  }
};

export const searchBrowserHistory = async (
  text: string,
  range: HistoryRange = "all",
) => {
  const bounds = historyTimeRange(range);
  const items = await chrome.history.search({
    text: text.trim(),
    ...bounds,
    maxResults: HISTORY_LIMIT + 1,
  });
  const entries = items
    .slice(0, HISTORY_LIMIT)
    .flatMap((item): HistoryEntry[] => {
      if (
        !item.url ||
        !isHistoryUrl(item.url) ||
        !Number.isFinite(item.lastVisitTime) ||
        item.lastVisitTime === undefined ||
        item.lastVisitTime < bounds.startTime ||
        ("endTime" in bounds &&
          bounds.endTime !== undefined &&
          item.lastVisitTime >= bounds.endTime)
      )
        return [];
      return [
        {
          id: item.id,
          title: item.title || item.url,
          url: item.url,
          lastVisitTime: item.lastVisitTime,
        },
      ];
    })
    .sort((a, b) => b.lastVisitTime - a.lastVisitTime);
  return { entries, capped: items.length > HISTORY_LIMIT };
};
