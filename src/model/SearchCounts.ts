// undefined: waiting for results; null: loading failed; number: exact matches.
export type SearchCount = number | null | undefined;

export type SearchCounts = {
  query: string;
  tabs: number;
  recently: SearchCount;
  bookmarks: SearchCount;
  history?: SearchCount;
  historyCapped?: boolean;
};

export type RecentlyClosedMatchCount = {
  query: string;
  count: SearchCount;
};

// Never display numbers calculated for an earlier search term.
export const countsForQuery = (
  searchText: string,
  counts: SearchCounts | null,
) => {
  const query = searchText.trim();
  return query && counts?.query === query ? counts : null;
};

export const displaySearchCount = (value: SearchCount): string =>
  value === undefined ? "…" : value === null ? "–" : String(value);
