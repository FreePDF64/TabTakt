import { afterEach, describe, expect, it, vi } from "vitest";
import {
  addResolveDuplicatesListener,
  resolveAllDuplicates,
} from "../../../src/platform/background/ResolveDuplicates";
import {
  RESOLVE_DUPLICATES_REQUEST,
  resolveAllDuplicatesInBackground,
} from "../../../src/platform/repository/ResolveDuplicatesRepository";

const url = "https://example.test/a?x=1#top";
const tab = (id: number, overrides: Partial<chrome.tabs.Tab> = {}) =>
  ({
    id,
    url,
    windowId: 1,
    pinned: false,
    audible: false,
    incognito: false,
    active: false,
    ...overrides,
  }) as chrome.tabs.Tab;

const setup = (tabs: chrome.tabs.Tab[]) => {
  const handlers = { message: null };
  const lookup = (id: number) => {
    const found = tabs.find((entry) => entry.id === id);
    if (!found) throw new Error("Missing tab");
    return found;
  };
  const get = vi.fn(async (id: number) => lookup(id));
  const query = vi.fn(async () => [...tabs]);
  const remove = vi.fn(async (id: number) => {
    tabs.splice(
      tabs.findIndex((entry) => entry.id === id),
      1,
    );
  });
  const update = vi.fn(
    async (id: number, values: chrome.tabs.UpdateProperties) =>
      Object.assign(lookup(id), values),
  );
  const windowUpdate = vi.fn().mockResolvedValue({});
  const sendMessage = vi.fn(
    async (message) =>
      new Promise((resolve) => {
        expect(handlers.message(message, { id: "extension" }, resolve)).toBe(
          true,
        );
      }),
  );
  vi.stubGlobal("chrome", {
    runtime: {
      id: "extension",
      sendMessage,
      onMessage: {
        addListener: (fn) => {
          handlers.message = fn;
        },
      },
    },
    tabs: { get, query, update, remove },
    windows: {
      get: vi.fn().mockResolvedValue({ focused: true }),
      update: windowUpdate,
    },
  });
  addResolveDuplicatesListener();
  return { handlers, get, query, remove, update, windowUpdate, sendMessage };
};

describe("manual duplicate cleanup", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("does not scan at startup and only runs on an explicit request", async () => {
    const api = setup([tab(1), tab(2)]);
    expect(api.query).not.toHaveBeenCalled();
    const response = vi.fn();
    expect(
      api.handlers.message({ type: "other" }, { id: "extension" }, response),
    ).toBeUndefined();
    expect(
      api.handlers.message(
        { type: RESOLVE_DUPLICATES_REQUEST },
        { id: "other" },
        response,
      ),
    ).toBeUndefined();
    expect(api.query).not.toHaveBeenCalled();
    expect(response).not.toHaveBeenCalled();
    expect(await resolveAllDuplicatesInBackground()).toEqual({
      closed: 1,
      failed: 0,
    });
    expect(api.sendMessage).toHaveBeenCalledExactlyOnceWith({
      type: RESOLVE_DUPLICATES_REQUEST,
    });
    expect(api.query).toHaveBeenCalledExactlyOnceWith({ windowType: "normal" });
  });

  it("cleans across windows and keeps active / recent tabs with identical exact URLs", async () => {
    const api = setup([
      tab(1),
      tab(2, { windowId: 2 }),
      tab(3, { active: true }),
      tab(4, { url: "file:///test.pdf", lastAccessed: 200 }),
      tab(5, { url: "file:///test.pdf", lastAccessed: 100 }),
      tab(6, { url: url.replace("#top", "#bottom") }),
    ]);
    expect(await resolveAllDuplicates()).toEqual({ closed: 3, failed: 0 });
    expect(api.remove.mock.calls.map(([id]) => id)).toEqual([1, 2, 5]);
    expect(api.update).not.toHaveBeenCalled();
    expect(api.query).toHaveBeenCalledTimes(1);
  });

  it("keeps all pinned and audible copies, separates private tabs, and ignores unsupported schemes", async () => {
    const api = setup([
      tab(1),
      tab(2, { pinned: true }),
      tab(3, { audible: true }),
      tab(4, { pinned: true }),
      tab(5, { incognito: true }),
      tab(6, { incognito: true }),
      tab(7, { url: url.replace("x=1", "x=2") }),
      tab(8, { url: "chrome-extension://example/settings.html" }),
      tab(9, { url: "chrome-extension://example/settings.html" }),
      tab(10, { pendingUrl: "https://different.test/" }),
    ]);
    expect(await resolveAllDuplicates()).toEqual({ closed: 2, failed: 0 });
    expect(api.remove.mock.calls.map(([id]) => id)).toEqual([1, 6]);
  });

  it("resolves identical new-tab pages across windows without using their localized titles", async () => {
    const api = setup([
      tab(1, { url: "chrome://newtab/", title: "New Tab" }),
      tab(2, {
        url: "chrome://newtab/",
        title: "Neuer Tab",
        windowId: 2,
        active: true,
      }),
      tab(3, { url: "edge://newtab/" }),
      tab(4, { url: "edge://newtab/" }),
      tab(5, { url: "brave://newtab/" }),
      tab(6, { url: "brave://newtab/" }),
      tab(7, { url: "chrome://new-tab-page/" }),
      tab(8, { url: "chrome://new-tab-page/" }),
      tab(9, { url: "about:newtab" }),
      tab(10, { url: "about:newtab" }),
      tab(11, { url: "about:blank" }),
      tab(12, { url: "about:blank" }),
      tab(13, { url: "chrome-extension://example/settings.html" }),
      tab(14, { url: "chrome-extension://example/settings.html" }),
    ]);
    expect(await resolveAllDuplicates()).toEqual({ closed: 5, failed: 0 });
    expect(api.remove.mock.calls.map(([id]) => id)).toEqual([1, 4, 6, 8, 10]);
  });

  it("protects pinned new tabs, separates private new tabs, and leaves pending navigations alone", async () => {
    const url = "chrome://newtab/";
    const api = setup([
      tab(1, { url, pinned: true }),
      tab(2, { url, pinned: true }),
      tab(3, { url }),
      tab(4, { url, audible: true }),
      tab(5, { url, incognito: true }),
      tab(6, { url, incognito: true }),
      tab(7, { url, pendingUrl: "https://different.test/" }),
    ]);
    expect(await resolveAllDuplicates()).toEqual({ closed: 2, failed: 0 });
    expect(api.remove.mock.calls.map(([id]) => id)).toEqual([3, 6]);
  });

  it("cleans browser-internal pages by exact URL across windows and keeps distinct subpages", async () => {
    const api = setup([
      tab(1, { url: "chrome://settings/" }),
      tab(2, { url: "chrome://settings/", windowId: 2, active: true }),
      tab(3, { url: "chrome://settings/privacy" }),
      tab(4, { url: "chrome://settings/appearance" }),
      tab(5, { url: "chrome://history/" }),
      tab(6, { url: "chrome://history/" }),
      tab(7, { url: "chrome://downloads/", pinned: true }),
      tab(8, { url: "chrome://downloads/" }),
      tab(9, { url: "chrome://extensions/" }),
      tab(10, { url: "chrome://extensions/" }),
      tab(11, { url: "edge://settings/privacy" }),
      tab(12, { url: "edge://settings/privacy" }),
      tab(13, { url: "chrome://flags/#example" }),
      tab(14, { url: "chrome://flags/#another" }),
      tab(15, { url: "chrome://settings/", incognito: true }),
    ]);
    expect(await resolveAllDuplicates()).toEqual({ closed: 5, failed: 0 });
    expect(api.remove.mock.calls.map(([id]) => id)).toEqual([1, 6, 8, 10, 12]);
  });

  it("checks fresh tab data before closing", async () => {
    const candidate = tab(2);
    const api = setup([tab(1), candidate]);
    api.query.mockImplementationOnce(async () => {
      const snapshot = [{ ...tab(1) }, { ...candidate }];
      candidate.pinned = true;
      return snapshot;
    });
    expect(await resolveAllDuplicates()).toEqual({ closed: 0, failed: 0 });
    expect(api.remove).not.toHaveBeenCalled();
  });

  it("preserves the candidate if the survivor navigates during cleanup", async () => {
    const a = tab(1);
    const b = tab(2);
    const api = setup([a, b]);
    api.query.mockImplementationOnce(async () => {
      const snapshot = [{ ...a }, b];
      a.url = "https://different.test/";
      return snapshot;
    });
    expect(await resolveAllDuplicates()).toEqual({ closed: 0, failed: 0 });
    expect(api.remove).not.toHaveBeenCalled();
  });

  it("can safely switch to a protected survivor in the focused window", async () => {
    const api = setup([
      tab(1, { pinned: true, windowId: 2 }),
      tab(2, { active: true }),
    ]);
    expect(await resolveAllDuplicates()).toEqual({ closed: 1, failed: 0 });
    expect(api.update).toHaveBeenCalledWith(1, { active: true });
    expect(api.windowUpdate).toHaveBeenCalledWith(2, { focused: true });
    expect(api.remove).toHaveBeenCalledExactlyOnceWith(2);
  });

  it("reports failed removals and continues other groups", async () => {
    const api = setup([
      tab(1),
      tab(2),
      tab(3, { url: "https://other.test" }),
      tab(4, { url: "https://other.test" }),
    ]);
    api.remove.mockRejectedValueOnce(new Error("Tab unavailable"));
    expect(await resolveAllDuplicates()).toEqual({ closed: 1, failed: 1 });
    expect(api.remove.mock.calls.map(([id]) => id)).toEqual([2, 4]);
  });

  it("coalesces concurrent clicks and permits a later independent click", async () => {
    const api = setup([tab(1), tab(2), tab(3)]);
    const [a, b] = await Promise.all([
      resolveAllDuplicatesInBackground(),
      resolveAllDuplicatesInBackground(),
    ]);
    expect(a).toEqual({ closed: 2, failed: 0 });
    expect(b).toEqual(a);
    expect(api.query).toHaveBeenCalledTimes(1);
    expect(await resolveAllDuplicatesInBackground()).toEqual({
      closed: 0,
      failed: 0,
    });
    expect(api.query).toHaveBeenCalledTimes(2);
  });

  it("returns an error when the browser cannot list tabs", async () => {
    const api = setup([tab(1), tab(2)]);
    api.query.mockRejectedValueOnce(new Error("Unavailable"));
    await expect(resolveAllDuplicatesInBackground()).rejects.toThrow(
      "Duplicate cleanup failed",
    );
    expect(api.remove).not.toHaveBeenCalled();
  });
});
