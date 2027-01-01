import t from "../../i18n/Translations";
import {
  getToolbarSetting,
  navigateToOptionsPage,
  openProjectPage,
} from "../repository/SettingsRepository";
import {
  getTabGroupSetting,
  groupTabsBySetting,
} from "../repository/TabGroupSettingRepository";
import { setToolbarIconBehavior } from "../repository/ToolbarRepository";
import { getWindows, saveWindow } from "../repository/WindowsRepository";

const saveCurrentWindowId = "saveCurrentWindow";
const groupTabsNowId = "groupTabsNow";
const openDashboardId = "openDashboard";
const projectPageSeparatorId = "projectPageSeparator";
const openProjectPageId = "openProjectPage";

export const addToolBarActions = async () => {
  chrome.contextMenus.create({
    id: saveCurrentWindowId,
    title: t.saveCurrentWindow,
    contexts: ["action"],
  });
  chrome.contextMenus.create({
    id: groupTabsNowId,
    title: t.tabGroupingGroupTabsNow,
    contexts: ["action"],
  });
  chrome.contextMenus.create({
    id: openDashboardId,
    title: t.openDashboard,
    contexts: ["action"],
  });

  chrome.contextMenus.create({
    id: projectPageSeparatorId,
    type: "separator",
    contexts: ["action"],
  });
  chrome.contextMenus.create({
    id: openProjectPageId,
    title: t.projectPage,
    contexts: ["action"],
  });

  const toolbarSetting = await getToolbarSetting();
  setToolbarIconBehavior(toolbarSetting.iconClickOpenView);
};

chrome.contextMenus.onClicked.addListener(async (info) => {
  switch (info.menuItemId) {
    case saveCurrentWindowId: {
      const windows = await getWindows();
      const currentWindow = windows.find((w) => w.focused);
      await saveWindow(currentWindow);

      break;
    }
    case groupTabsNowId: {
      const setting = await getTabGroupSetting();
      await groupTabsBySetting(setting);

      break;
    }
    case openDashboardId:
      navigateToOptionsPage();
      break;
    case openProjectPageId:
      await openProjectPage();
      break;
  }
});
