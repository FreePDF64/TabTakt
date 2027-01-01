import type { Tab, TabId, TabStatus } from "../../model/Tab";
import type { WindowId } from "../../model/Window";
import { ChromeLocalStorage } from "../storage/ChromeLocalStorage";
import { ChromeSessionStorage } from "../storage/ChromeSessionStorage";

export const focusTab = async (tab: Tab) => {
  const isExistingTab = await chrome.tabs
    .get(tab.id)
    .then(() => true)
    .catch(() => false);
  if (isExistingTab) {
    chrome.windows.update(tab.windowId, { focused: true });
    chrome.tabs.update(tab.id, { active: true });
  } else {
    chrome.tabs.create({ url: tab.url.toString() });
  }
};

export const closeTab = async (tabId: number) => {
  await chrome.tabs.remove(tabId);
};

export const closeTabs = async (tabIds: number[]) => {
  await chrome.tabs.remove(tabIds);
};

export const updateTabLastActivatedAt = async (
  tabId: number,
  options?: {
    onlyActiveTab?: boolean;
  },
) => {
  const tab = (await chrome.tabs
    .get(tabId)
    .catch(() => null)) as chrome.tabs.Tab | null;
  if (!tab || tab.status !== "complete") return;
  if (options?.onlyActiveTab && !tab.active) return;

  const lastActivatedAt = new Date();

  await ChromeSessionStorage.updateTabLastAccesses(tab.id, lastActivatedAt);

  const key = await tabKeyForLastAccessesInLocal(
    tab.title,
    tab.url !== "" ? tab.url : tab.pendingUrl,
  );
  await ChromeLocalStorage.updateTabLastAccesses(key, lastActivatedAt);
};

export const cleanupTabLastActivatedAt = async (tabId: number) => {
  await ChromeSessionStorage.cleanupTabLastAccesses(tabId);

  const windows = await chrome.windows.getAll({
    populate: true,
    windowTypes: ["normal"],
  });
  const keepKeysPromises = windows
    .flatMap((window) => window.tabs)
    .map(async (tab) => {
      const key = await tabKeyForLastAccessesInLocal(
        tab.title,
        tab.url !== "" ? tab.url : tab.pendingUrl,
      );
      return key;
    });
  const keepKeys = await Promise.all(keepKeysPromises);
  await ChromeLocalStorage.cleanupTabLastAccesses(keepKeys);
};

export const duplicateTab = async (tabId: number) => {
  const tab = await chrome.tabs.get(tabId);
  return chrome.tabs.create({
    index: tab.index + 1,
    url: tab.url,
    windowId: tab.windowId,
    active: false,
  });
};

export const createNewTab = (url: string) => {
  return chrome.tabs.create({ url });
};

export const createNewTabNext = async (tabId: number) => {
  const tab = await chrome.tabs.get(tabId);
  return chrome.tabs.create({
    index: tab.index + 1,
    windowId: tab.windowId,
    active: false,
  });
};

export const createNewTabInGroup = async (groupId: number) => {
  const group = await chrome.tabGroups.get(groupId);
  const newTab = await chrome.tabs.create({
    windowId: group.windowId,
    active: false,
  });
  return chrome.tabs.group({ tabIds: [newTab.id], groupId });
};

export const createNewTabInWindow = async (windowId: number) => {
  return chrome.tabs.create({ windowId, active: false });
};

export const pinTab = async (tabId: number) => {
  await chrome.tabs.update(tabId, { pinned: true });
};

export const unpinTab = async (tabId: number) => {
  await chrome.tabs.update(tabId, { pinned: false });
};

export const screenshotVisibleArea = (
  windowId: number,
  callback: (dataUrl: string) => void,
) => {
  chrome.tabs.captureVisibleTab(windowId, { format: "png" }, (dataUrl) =>
    callback(dataUrl),
  );
};

export const moveTab = async (
  tabId: number,
  windowId: number,
  index: number,
) => {
  await chrome.tabs.move(tabId, { windowId, index });
};

export const addTabsToGroup = async (tabIds: number[], groupId: number) => {
  if (tabIds.length === 0) return;

  await chrome.tabs.group({ tabIds: tabIds as [number, ...number[]], groupId });
};

export const addTabToNewGroup = async (tabId: number, windowId: number) => {
  await chrome.tabs.group({ tabIds: [tabId], createProperties: { windowId } });
};

export const removeFromGroup = async (tabId: number) => {
  await chrome.tabs.ungroup(tabId);
};

export const moveTabOutOfGroup = async (
  tabId: number,
  windowId: number,
  index: number,
) => {
  await chrome.tabs.ungroup(tabId);
  await chrome.tabs.move(tabId, { windowId, index });
};

export const moveTabToOtherWindow = async (
  tabId: TabId,
  windowId: WindowId,
) => {
  await chrome.tabs.move(tabId, { windowId, index: -1 });
};

export const unpinAllTabs = async (tabs: Tab[]) => {
  for (const tab of tabs) {
    await unpinTab(tab.id);
  }
};

export const parseTab = (tab: chrome.tabs.Tab): Tab => {
  return {
    id: tab.id,
    groupId:
      tab.groupId === chrome.tabGroups.TAB_GROUP_ID_NONE ? null : tab.groupId,
    windowId:
      tab.windowId === chrome.windows.WINDOW_ID_NONE ? null : tab.windowId,
    title: tab.title,
    url: tab.url && tab.url !== "" ? new URL(tab.url) : new URL(tab.pendingUrl),
    favIconUrl:
      tab.favIconUrl && tab.favIconUrl !== "" ? new URL(tab.favIconUrl) : null,
    active: tab.active,
    audible: tab.audible,
    pinned: tab.pinned,
    status: tab.status ? (tab.status as TabStatus) : undefined,
    discarded: tab.discarded,
  };
};

export const applyLastActivatedAt = async (
  tab: Tab,
  lastAccesses: {
    session: {
      [tabId: string]: { lastActivatedAt: string };
    };
    local: {
      [key: number]: { lastActivatedAt: string };
    };
  },
) => {
  const { session, local } = lastAccesses;

  if (session[tab.id])
    return {
      ...tab,
      lastActivatedAt: new Date(session[tab.id].lastActivatedAt),
    };

  const key = await tabKeyForLastAccessesInLocal(tab.title, tab.url.toString());
  if (local[key])
    return {
      ...tab,
      lastActivatedAt: new Date(local[key].lastActivatedAt),
    };

  return tab;
};

const tabKeyForLastAccessesInLocal = (title: string, url: string) =>
  generateHash(`${title}${url}`);

export const addListenerOnChangeTabs = (callback: () => Promise<void>) => {
  const listener = async () => {
    await callback();
  };
  chrome.tabs.onCreated.addListener(listener);
  chrome.tabs.onActivated.addListener(listener);
  chrome.tabs.onAttached.addListener(listener);
  chrome.tabs.onUpdated.addListener(listener);
  chrome.tabs.onMoved.addListener(listener);
  chrome.tabs.onRemoved.addListener(listener);
  chrome.tabGroups.onUpdated.addListener(listener);
  chrome.windows.onFocusChanged.addListener(listener);

  return listener;
};

export const removeListenerOnChangeTabs = (listener: () => Promise<void>) => {
  chrome.tabs.onCreated.removeListener(listener);
  chrome.tabs.onActivated.removeListener(listener);
  chrome.tabs.onAttached.removeListener(listener);
  chrome.tabs.onUpdated.removeListener(listener);
  chrome.tabs.onMoved.removeListener(listener);
  chrome.tabs.onRemoved.removeListener(listener);
  chrome.tabGroups.onUpdated.removeListener(listener);
  chrome.windows.onFocusChanged.removeListener(listener);
};

const generateHash = async (value: string) => {
  const encoder = new TextEncoder();
  const data = encoder.encode(value);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
  return hashHex;
};
