import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  countsForQuery,
  displaySearchCount,
  type SearchCounts,
} from "../../src/model/SearchCounts";
import SearchHitCounts from "../../src/ui/components/SearchHitCounts";

const counts: SearchCounts = {
  query: "PDF",
  tabs: 3,
  recently: 2,
  bookmarks: 105,
  history: 208,
};

describe("live search hit counters", () => {
  afterEach(() => vi.unstubAllGlobals());

  const render = (
    searchText: string,
    result: SearchCounts | null,
    bookmarksOnly = false,
    recentlyOnly = false,
  ) => {
    vi.stubGlobal("chrome", {
      i18n: {
        getMessage: (key: string, values: string[]) => `${key}: ${values[0]}`,
      },
    });
    return renderToStaticMarkup(
      <SearchHitCounts
        searchText={searchText}
        counts={result}
        bookmarksOnly={bookmarksOnly}
        recentlyOnly={recentlyOnly}
      />,
    );
  };

  it("uses the current trimmed query only", () => {
    expect(countsForQuery(" PDF ", counts)).toBe(counts);
    expect(countsForQuery("other", counts)).toBeNull();
    expect(countsForQuery(" ", counts)).toBeNull();
  });

  it("distinguishes zero, waiting, errors and full numeric values", () => {
    expect(displaySearchCount(0)).toBe("0");
    expect(displaySearchCount(undefined)).toBe("…");
    expect(displaySearchCount(null)).toBe("–");
    expect(displaySearchCount(105)).toBe("105");
  });

  it("renders four labelled, exact counts and no counters for blank queries", () => {
    const html = render("PDF", counts);
    expect(html).toContain('data-tabtakt-search-count="tabs"');
    expect(html).toContain('data-tabtakt-search-count="recently"');
    expect(html).toContain('data-tabtakt-search-count="bookmarks"');
    expect(html).toContain("search_matches_open_tabs: 3");
    expect(html).toContain("search_matches_recently_closed: 2");
    expect(html).toContain("search_matches_bookmarks: 105");
    expect(html).toContain("search_matches_history: 208");
    expect(render(" ", counts)).toBe("");
  });

  it("only shows bookmark counts in dedicated bookmark search", () => {
    const html = render("PDF", counts, true);
    expect(html).toContain("search_matches_bookmarks: 105");
    expect(html).not.toContain('data-tabtakt-search-count="history"');
    expect(html).not.toContain('data-tabtakt-search-count="tabs"');
    expect(html).not.toContain('data-tabtakt-search-count="recently"');
  });

  it("only shows recently closed counts in dedicated Recently search", () => {
    const html = render("PDF", counts, false, true);
    expect(html).toContain("search_matches_recently_closed: 2");
    expect(html).not.toContain('data-tabtakt-search-count="history"');
    expect(html).not.toContain('data-tabtakt-search-count="tabs"');
    expect(html).not.toContain('data-tabtakt-search-count="bookmarks"');
  });

  it("displays capped history as a lower bound", () => {
    expect(
      render("PDF", { ...counts, history: 10000, historyCapped: true }),
    ).toContain("search_matches_history: 10000+");
  });

  it("does not display stale numbers when a new search starts", () => {
    const html = render("other", counts);
    expect(html).toContain("search_matches_open_tabs: …");
    expect(html).toContain("search_matches_recently_closed: …");
    expect(html).toContain("search_matches_bookmarks: …");
  });

  it("does not report missing results as zero during loading errors", () => {
    const html = render("PDF", {
      query: "PDF",
      tabs: 0,
      recently: null,
      bookmarks: undefined,
    });
    expect(html).toContain("search_matches_open_tabs: 0");
    expect(html).toContain("search_matches_recently_closed: –");
    expect(html).toContain("search_matches_bookmarks: …");
  });
});
