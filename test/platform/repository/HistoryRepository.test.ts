import { afterEach, describe, expect, it, vi } from "vitest";
import {
  HISTORY_LIMIT,
  historyTimeRange,
  isHistoryUrl,
  searchBrowserHistory,
} from "../../../src/platform/repository/HistoryRepository";

describe("browser history", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("uses local calendar boundaries, including midnight yesterday", () => {
    const now = new Date(2027, 0, 2, 20, 32);
    expect(historyTimeRange("today", now)).toEqual({
      startTime: new Date(2027, 0, 2).getTime(),
    });
    expect(historyTimeRange("yesterday", now)).toEqual({
      startTime: new Date(2027, 0, 1).getTime(),
      endTime: new Date(2027, 0, 2).getTime(),
    });
    expect(historyTimeRange("week", now)).toEqual({
      startTime: new Date(2026, 11, 27).getTime(),
    });
    expect(historyTimeRange("month", now)).toEqual({
      startTime: new Date(2026, 11, 4).getTime(),
    });
    expect(historyTimeRange("all", now)).toEqual({ startTime: 0 });
  });

  it("uses native search across all retained dates and sorts valid URLs by last visit", async () => {
    const search = vi.fn(async () => [
      { id: "1", url: "https://example.test/a", lastVisitTime: 1 },
      {
        id: "2",
        title: "Title",
        url: "https://example.test/b",
        lastVisitTime: 2,
      },
      { id: "3", url: "javascript:alert(1)", lastVisitTime: 3 },
      { id: "4", title: "Missing URL", lastVisitTime: 4 },
      { id: "5", url: "https://example.test/c" },
    ]);
    vi.stubGlobal("chrome", { history: { search } });
    const data = await searchBrowserHistory(" example ");
    expect(search).toHaveBeenCalledWith({
      text: "example",
      startTime: 0,
      maxResults: HISTORY_LIMIT + 1,
    });
    expect(data.entries.map((entry) => [entry.id, entry.title])).toEqual([
      ["2", "Title"],
      ["1", "https://example.test/a"],
    ]);
    expect(data.capped).toBe(false);
  });

  it("marks the native result limit rather than pretending it is the full count", async () => {
    const items = Array.from({ length: HISTORY_LIMIT + 1 }, (_, index) => ({
      id: String(index),
      url: `https://example.test/${index}`,
      lastVisitTime: HISTORY_LIMIT - index,
    }));
    vi.stubGlobal("chrome", { history: { search: vi.fn(async () => items) } });
    const data = await searchBrowserHistory("");
    expect(data.entries).toHaveLength(HISTORY_LIMIT);
    expect(data.capped).toBe(true);
  });

  it("prevents executable and unsupported result URLs", () => {
    expect(isHistoryUrl("javascript:alert(1)")).toBe(false);
    expect(isHistoryUrl("data:text/html,test")).toBe(false);
    expect(isHistoryUrl("chrome://settings")).toBe(false);
    expect(isHistoryUrl("file:///C:/test.pdf")).toBe(true);
    expect(isHistoryUrl("https://example.test/")).toBe(true);
  });
});
