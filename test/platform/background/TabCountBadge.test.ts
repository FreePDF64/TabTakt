/// <reference types="node" />
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import t from "../../../src/i18n/Translations";
import { addTabCountBadge } from "../../../src/platform/background/TabCountBadge";
import {
  BADGE_SETTING_KEY,
  updateBadgeSetting,
} from "../../../src/platform/repository/BadgeRepository";

const makeEvent = () => {
  const listeners: (() => void)[] = [];
  return {
    addListener: vi.fn((listener: () => void) => listeners.push(listener)),
    fire: () =>
      listeners.forEach((listener) => {
        listener();
      }),
  };
};

const makeTabs = (count: number, windowId = 1) =>
  Array.from({ length: count }, () => ({ windowId }));

type Catalog = Record<
  string,
  { message: string; placeholders?: Record<string, { content: string }> }
>;
const readLocale = (locale: string): Catalog =>
  JSON.parse(
    readFileSync(resolve("dist", "_locales", locale, "messages.json"), "utf8"),
  );

const tooltip = (counts: number[]) =>
  [
    "TabTakt",
    t.badgeTotalTabs(counts.reduce((sum, count) => sum + count, 0)),
    ...counts.map((count, i) => t.badgeWindowTabs(i + 1, count)),
  ].join("\n");

const makeChrome = (initialCount: number, locale = "de") => {
  const catalog = readLocale(locale);
  const query = vi.fn(async () => makeTabs(initialCount));
  let data: Record<string, unknown> = {};
  const listeners: ((
    changes: Record<string, chrome.storage.StorageChange>,
    area: string,
  ) => void)[] = [];
  const fireChange = (
    changes: Record<string, chrome.storage.StorageChange>,
    area = "local",
  ) =>
    listeners.forEach((listener) => {
      listener(changes, area);
    });
  const storage = {
    local: {
      get: vi.fn(async () => data),
      set: vi.fn(async (value: Record<string, unknown>) => {
        data = { ...data, ...value };
        const changes: Record<string, chrome.storage.StorageChange> = {};
        Object.keys(value).forEach((key) => {
          changes[key] = { newValue: value[key] };
        });
        fireChange(changes);
      }),
    },
    onChanged: {
      addListener: vi.fn((listener: (typeof listeners)[number]) => {
        listeners.push(listener);
      }),
    },
    fireChange,
  };
  return {
    storage,
    tabs: {
      query,
      onCreated: makeEvent(),
      onRemoved: makeEvent(),
      onReplaced: makeEvent(),
      onAttached: makeEvent(),
      onDetached: makeEvent(),
    },
    windows: { onCreated: makeEvent(), onRemoved: makeEvent() },
    runtime: { onInstalled: makeEvent(), onStartup: makeEvent() },
    i18n: {
      getUILanguage: vi.fn(() => locale),
      getMessage: vi.fn((key: string, substitutions: string[] = []) => {
        const entry = catalog[key];
        if (!entry) return "";
        return entry.message.replace(
          /\$([a-z]+)\$/gi,
          (original, name: string) => {
            const content = entry.placeholders?.[name.toLowerCase()]?.content;
            return content
              ? substitutions[Number(content.slice(1)) - 1]
              : original;
          },
        );
      }),
    },
    action: {
      setBadgeBackgroundColor: vi.fn(async () => {}),
      setBadgeTextColor: vi.fn(async () => {}),
      setBadgeText: vi.fn(async () => {}),
      setTitle: vi.fn(async () => {}),
    },
  };
};

describe("global tab-count badge", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("counts every accessible tab on startup without filtering by window", async () => {
    const browser = makeChrome(42);
    vi.stubGlobal("chrome", browser);
    addTabCountBadge();

    await vi.waitFor(() => {
      expect(browser.tabs.query).toHaveBeenCalledWith({});
      expect(tooltip([42])).toContain("Gesamt: 42 Tabs");
      expect(browser.action.setBadgeText).toHaveBeenLastCalledWith({
        text: "42",
      });
      expect(browser.action.setTitle).toHaveBeenLastCalledWith({
        title: tooltip([42]),
      });
    });
  });

  it("updates after tab and window events, including zero", async () => {
    const browser = makeChrome(2);
    vi.stubGlobal("chrome", browser);
    addTabCountBadge();
    await vi.waitFor(() =>
      expect(browser.action.setBadgeText).toHaveBeenLastCalledWith({
        text: "2",
      }),
    );

    const events = [
      browser.tabs.onCreated,
      browser.tabs.onRemoved,
      browser.windows.onCreated,
      browser.windows.onRemoved,
      browser.tabs.onAttached,
      browser.tabs.onDetached,
      browser.tabs.onReplaced,
      browser.runtime.onStartup,
      browser.runtime.onInstalled,
    ];
    for (let i = 0; i < events.length; i++) {
      const event = events[i];
      browser.tabs.query.mockResolvedValue(makeTabs(i));
      event.fire();
      await vi.waitFor(() =>
        expect(browser.action.setBadgeText).toHaveBeenLastCalledWith({
          text: String(i),
        }),
      );
    }
    expect(browser.action.setBadgeText).toHaveBeenCalledTimes(
      events.length + 1,
    );
  });

  it("keeps the latest count if an event arrives during a slow query", async () => {
    const browser = makeChrome(5);
    let resolveOld: (value: ReturnType<typeof makeTabs>) => void;
    browser.tabs.query.mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          resolveOld = resolve;
        }),
    );
    vi.stubGlobal("chrome", browser);
    addTabCountBadge();

    browser.tabs.query.mockResolvedValue(makeTabs(7));
    browser.tabs.onCreated.fire();
    resolveOld(makeTabs(5));

    await vi.waitFor(() =>
      expect(browser.action.setBadgeText).toHaveBeenLastCalledWith({
        text: "7",
      }),
    );
    expect(browser.action.setBadgeText).toHaveBeenCalledTimes(1);
  });

  it("shows the exact total in the tooltip when the badge reaches its limit", async () => {
    const browser = makeChrome(10001);
    vi.stubGlobal("chrome", browser);
    addTabCountBadge();

    await vi.waitFor(() => {
      expect(browser.action.setBadgeText).toHaveBeenLastCalledWith({
        text: "10k+",
      });
      expect(browser.action.setTitle).toHaveBeenLastCalledWith({
        title: tooltip([10001]),
      });
    });
  });

  it("keeps the total and updates the per-window tooltip when moving tabs", async () => {
    const browser = makeChrome(5);
    browser.tabs.query.mockResolvedValue([
      ...makeTabs(2, 20),
      ...makeTabs(3, 10),
    ]);
    vi.stubGlobal("chrome", browser);
    addTabCountBadge();
    await vi.waitFor(() =>
      expect(browser.action.setTitle).toHaveBeenLastCalledWith({
        title: tooltip([3, 2]),
      }),
    );
    const queryCalls = browser.tabs.query.mock.calls.length;
    browser.tabs.query.mockResolvedValue([
      ...makeTabs(1, 10),
      ...makeTabs(4, 20),
    ]);
    browser.tabs.onDetached.fire();
    browser.tabs.onAttached.fire();
    await vi.waitFor(() =>
      expect(browser.tabs.query.mock.calls.length).toBeGreaterThan(queryCalls),
    );
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(browser.action.setTitle).toHaveBeenLastCalledWith({
      title: tooltip([1, 4]),
    });
    expect(browser.action.setTitle).toHaveBeenCalledTimes(2);
    expect(browser.action.setBadgeText).toHaveBeenCalledTimes(1);
  });

  it("loads saved colors on startup and updates them without changing the count", async () => {
    const browser = makeChrome(3);
    vi.stubGlobal("chrome", browser);
    await updateBadgeSetting({
      backgroundColor: "#abcdef",
      textColor: "#123456",
    });
    addTabCountBadge();
    await vi.waitFor(() => {
      expect(browser.action.setBadgeBackgroundColor).toHaveBeenLastCalledWith({
        color: "#ABCDEF",
      });
      expect(browser.action.setBadgeTextColor).toHaveBeenLastCalledWith({
        color: "#123456",
      });
    });
    await updateBadgeSetting({
      backgroundColor: "#000000",
      textColor: "#00FF00",
    });
    await vi.waitFor(() => {
      expect(browser.action.setBadgeBackgroundColor).toHaveBeenLastCalledWith({
        color: "#000000",
      });
      expect(browser.action.setBadgeTextColor).toHaveBeenLastCalledWith({
        color: "#00FF00",
      });
    });
    expect(browser.action.setBadgeText).toHaveBeenCalledTimes(1);
    expect(browser.action.setTitle).toHaveBeenCalledTimes(1);
  });

  it("uses safe defaults for invalid stored colors and ignores unrelated changes", async () => {
    const browser = makeChrome(1);
    await browser.storage.local.set({
      [BADGE_SETTING_KEY]: { backgroundColor: "bad", textColor: null },
    });
    vi.stubGlobal("chrome", browser);
    addTabCountBadge();
    await vi.waitFor(() => {
      expect(browser.action.setBadgeBackgroundColor).toHaveBeenLastCalledWith({
        color: "#2563EB",
      });
      expect(browser.action.setBadgeTextColor).toHaveBeenLastCalledWith({
        color: "#FFFFFF",
      });
    });
    const calls = browser.tabs.query.mock.calls.length;
    browser.storage.fireChange({ unrelated: { newValue: 1 } });
    browser.storage.fireChange(
      { [BADGE_SETTING_KEY]: { newValue: {} } },
      "sync",
    );
    expect(browser.tabs.query).toHaveBeenCalledTimes(calls);
  });

  it.each(["de", "en", "en_US", "en_GB", "bg", "fa", "fr", "ja", "ko", "pl"])(
    "localizes settings and the tooltip in %s",
    async (locale) => {
      const browser = makeChrome(5, locale);
      browser.tabs.query.mockResolvedValue([
        ...makeTabs(2, 1),
        ...makeTabs(3, 2),
      ]);
      vi.stubGlobal("chrome", browser);
      addTabCountBadge();
      await vi.waitFor(() => {
        expect(browser.action.setBadgeText).toHaveBeenLastCalledWith({
          text: "5",
        });
        expect(browser.action.setTitle).toHaveBeenLastCalledWith({
          title: tooltip([2, 3]),
        });
      });
      const texts = [
        t.badgeHeader,
        t.badgeBackgroundColor,
        t.badgeTextColor,
        t.badgePreview,
        t.badgeApply,
        t.badgeResetColors,
        t.badgeSaved,
        t.badgeError,
        t.rateTabTakt,
        t.badgeTotalTabs(5),
      ];
      expect(
        texts.every((text) => text.length > 0 && !/\$[a-z]+\$/i.test(text)),
      ).toBe(true);
    },
  );

  it("recovers after a temporary query error", async () => {
    const browser = makeChrome(3);
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    browser.tabs.query.mockRejectedValueOnce(new Error("Temporary error"));
    vi.stubGlobal("chrome", browser);
    addTabCountBadge();

    await vi.waitFor(() => expect(warn).toHaveBeenCalled());
    browser.tabs.onCreated.fire();
    await vi.waitFor(() =>
      expect(browser.action.setBadgeText).toHaveBeenLastCalledWith({
        text: "3",
      }),
    );
  });
});
