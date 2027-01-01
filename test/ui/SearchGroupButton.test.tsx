import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import SearchGroupButton from "../../src/ui/components/SearchGroupButton";
import RecentlyClosedPage from "../../src/ui/popup/RecentlyClosedPage";
import SearchResult from "../../src/ui/popup/SearchResult";

vi.mock("../../src/ui/hooks/useBookmarks", () => ({
  useBookmarks: () => ({
    bookmarks: [
      {
        id: "1",
        title: "PDF title",
        url: "https://example.org/pdf",
        folder: "",
      },
    ],
    loadError: false,
  }),
}));

const setChrome = () =>
  vi.stubGlobal("chrome", {
    i18n: { getMessage: (key: string) => key },
  });

describe("one combined search grouping button", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("uses only the original group tabs label even with all three sources", () => {
    setChrome();
    const html = renderToStaticMarkup(
      <SearchGroupButton
        query="pdf"
        count={3}
        source={{
          kind: "all",
          tabIds: [1],
          urls: ["https://example.org/"],
          entries: [],
        }}
      />,
    );
    expect(html).toContain("group_tabs_search_result_tabs: pdf");
    expect(html.match(/group_tabs_search_result_tabs: pdf/g)).toHaveLength(1);
    expect(html).not.toContain("group_search_bookmarks");
    expect(html).not.toContain("group_search_recently");
  });

  it("renders no grouping button for blank or result-less queries", () => {
    setChrome();
    const all = { kind: "all" as const, tabIds: [], urls: [], entries: [] };
    expect(
      renderToStaticMarkup(
        <SearchGroupButton query="pdf" count={0} source={all} />,
      ),
    ).toBe("");
    expect(
      renderToStaticMarkup(
        <SearchGroupButton query=" " count={1} source={all} />,
      ),
    ).toBe("");
  });

  it("main search shows one combined button even when only bookmarks match", () => {
    setChrome();
    const html = renderToStaticMarkup(
      <SearchResult searchText="pdf" resetSearch={() => {}} enableGrouping />,
    );
    expect(html.match(/group_tabs_search_result_tabs: pdf/g)).toHaveLength(1);
    expect(html).toContain("PDF title");
  });

  it("dedicated bookmark and recently closed views have no grouping buttons", () => {
    setChrome();
    const bookmarks = renderToStaticMarkup(
      <SearchResult
        searchText="pdf"
        resetSearch={() => {}}
        bookmarksOnly
        enableGrouping
      />,
    );
    expect(bookmarks).toContain("PDF title");
    expect(bookmarks).not.toContain("group_tabs_search_result_tabs: pdf");
    const recently = renderToStaticMarkup(
      <RecentlyClosedPage searchText="pdf" standalone />,
    );
    expect(recently).not.toContain("group_tabs_search_result_tabs");
    const other = renderToStaticMarkup(
      <SearchResult searchText="pdf" resetSearch={() => {}} />,
    );
    expect(other).not.toContain("group_tabs_search_result_tabs: pdf");
  });
});
