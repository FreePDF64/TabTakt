import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { BrowserHistoryState } from "../../src/ui/hooks/useBrowserHistory";
import TabSearchForm from "../../src/ui/options/TabSearchForm";
import Header from "../../src/ui/popup/Header";
import {
  HistoryAccessPanel,
  HistoryRows,
} from "../../src/ui/popup/HistoryPage";

const state = (access: BrowserHistoryState["access"]): BrowserHistoryState => ({
  access,
  entries: [],
  loading: false,
  error: false,
  capped: false,
  count: null,
  busy: false,
  changePermission: async () => {},
});

const mockLocale = () =>
  vi.stubGlobal("chrome", {
    i18n: { getMessage: (id: string) => (id === "@@ui_locale" ? "de" : id) },
  });

describe("history views", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("places the history button immediately to the right of Recently in the popup and side panel", () => {
    mockLocale();
    for (const sidePanel of [false, true]) {
      const html = renderToStaticMarkup(
        <Header
          sidePanel={sidePanel}
          currentPage="root"
          searchText=""
          setSearchText={() => {}}
          setCurrentPage={() => {}}
          searchCounts={null}
        />,
      );
      const labels = Array.from(
        html.matchAll(/aria-label="([^"]+)"/g),
        (match) => match[1],
      );
      const closed = labels.indexOf("recently_closed_header");
      expect(closed).toBeGreaterThan(-1);
      expect(labels[closed + 1]).toBe("history_header");
      expect(labels[closed + 2]).toBe("bookmarks_header");
    }
  });

  it("places the same history button next to Recently in the dashboard", () => {
    mockLocale();
    const html = renderToStaticMarkup(<TabSearchForm />);
    const labels = Array.from(
      html.matchAll(/aria-label="([^"]+)"/g),
      (match) => match[1],
    );
    const closed = labels.indexOf("recently_closed_header");
    expect(closed).toBeGreaterThan(-1);
    expect(labels[closed + 1]).toBe("history_header");
    expect(labels[closed + 2]).toBe("bookmarks_header");
  });

  it("explains opt-in before access and provides a revoke button after opt-in", () => {
    mockLocale();
    const denied = renderToStaticMarkup(
      <HistoryAccessPanel history={state("denied")} standalone />,
    );
    const granted = renderToStaticMarkup(
      <HistoryAccessPanel history={state("allowed")} standalone />,
    );
    expect(denied).toContain("history_permission_explanation");
    expect(denied).toContain("history_allow");
    expect(denied).not.toContain("history_revoke");
    expect(granted).toContain("history_revoke");
    expect(granted).not.toContain("history_allow");
  });

  it("shows grouped dates, titles and URLs without loading external favicons", () => {
    mockLocale();
    const entries = [
      {
        id: "2",
        title: "Test newest",
        url: "https://example.test/two",
        lastVisitTime: new Date(2027, 0, 2, 20, 20).getTime(),
      },
      {
        id: "1",
        title: "Test older",
        url: "https://example.test/one",
        lastVisitTime: new Date(2027, 0, 1, 8, 15).getTime(),
      },
    ];
    const html = renderToStaticMarkup(
      <HistoryRows entries={entries} onOpen={() => {}} />,
    );
    expect(html).toContain("2. Januar 2027");
    expect(html).toContain("1. Januar 2027");
    expect(html.indexOf("Test newest")).toBeLessThan(
      html.indexOf("Test older"),
    );
    expect(html).toContain("https://example.test/two");
    expect(html).not.toContain("<img");
  });
});
