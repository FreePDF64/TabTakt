import t from "../../i18n/Translations";
import {
  getBadgeSetting,
  isBadgeSettingChange,
} from "../repository/BadgeRepository";

/** Global counter, refreshed on browser events. */
export const addTabCountBadge = () => {
  let updating = false;
  let dirty = false;
  let previous:
    | {
        text: string;
        title: string;
        backgroundColor: string;
        textColor: string;
      }
    | undefined;

  const update = async () => {
    if (updating) return;
    updating = true;

    try {
      do {
        dirty = false;
        // Count all tabs, including pinned, grouped and discarded tabs.
        const [tabs, setting] = await Promise.all([
          chrome.tabs.query({}),
          getBadgeSetting(),
        ]);
        if (dirty) continue;

        const count = tabs.length;
        const text = count < 10_000 ? String(count) : "10k+";
        const windows = new Map<number, number>();
        for (const tab of tabs) {
          windows.set(tab.windowId, (windows.get(tab.windowId) ?? 0) + 1);
        }
        const lines = Array.from(windows.entries())
          .sort(([a], [b]) => a - b)
          .map(([, numberOfTabs], index) =>
            t.badgeWindowTabs(index + 1, numberOfTabs),
          );
        const title = ["TabTakt", t.badgeTotalTabs(count), ...lines].join("\n");
        const next = { text, title, ...setting };
        const operations: Promise<void>[] = [];

        // Refresh only changed components, including the localized tooltip on startup.
        if (previous?.backgroundColor !== next.backgroundColor) {
          operations.push(
            chrome.action.setBadgeBackgroundColor({
              color: next.backgroundColor,
            }),
          );
        }
        if (
          previous?.textColor !== next.textColor &&
          typeof chrome.action.setBadgeTextColor === "function"
        ) {
          operations.push(
            chrome.action.setBadgeTextColor({ color: next.textColor }),
          );
        }
        if (previous?.text !== text) {
          operations.push(chrome.action.setBadgeText({ text }));
        }
        if (previous?.title !== title) {
          operations.push(chrome.action.setTitle({ title }));
        }
        await Promise.all(operations);
        previous = next;
      } while (dirty);
    } catch (error) {
      console.warn("TabTakt: tab-count badge update failed", error);
    } finally {
      updating = false;
      if (dirty) void update();
    }
  };

  const refresh = () => {
    dirty = true;
    void update();
  };

  chrome.tabs.onCreated.addListener(refresh);
  chrome.tabs.onRemoved.addListener(refresh);
  chrome.tabs.onReplaced.addListener(refresh);
  chrome.tabs.onAttached.addListener(refresh);
  chrome.tabs.onDetached.addListener(refresh);
  chrome.windows.onCreated.addListener(refresh);
  chrome.windows.onRemoved.addListener(refresh);
  chrome.runtime.onInstalled.addListener(refresh);
  chrome.runtime.onStartup.addListener(refresh);
  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (isBadgeSettingChange(changes, areaName)) refresh();
  });

  // Also runs when the MV3 service worker is first loaded or restarted.
  refresh();
};
