import {
  cleanupTabLastActivatedAt,
  updateTabLastActivatedAt,
} from "../repository/TabsRepository";

export const addTabAccessesListener = () => {
  chrome.tabs.onCreated.addListener((tab) => {
    updateTabLastActivatedAt(tab.id);
  });
  chrome.tabs.onActivated.addListener((activeInfo) => {
    const { tabId } = activeInfo;
    updateTabLastActivatedAt(tabId);
  });
  chrome.tabs.onUpdated.addListener((tabId) => {
    updateTabLastActivatedAt(tabId, { onlyActiveTab: true });
  });
  chrome.tabs.onRemoved.addListener((tabId) => {
    cleanupTabLastActivatedAt(tabId);
  });
};
