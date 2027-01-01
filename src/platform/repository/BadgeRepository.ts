import {
  type BadgeSetting,
  normalizeBadgeSetting,
} from "../../model/BadgeSetting";

export const BADGE_SETTING_KEY = "tab_count_badge_setting";

export const getBadgeSetting = async (): Promise<BadgeSetting> => {
  const result = await chrome.storage.local.get(BADGE_SETTING_KEY);
  return normalizeBadgeSetting(result[BADGE_SETTING_KEY]);
};

export const updateBadgeSetting = (setting: BadgeSetting): Promise<void> =>
  chrome.storage.local.set({
    [BADGE_SETTING_KEY]: normalizeBadgeSetting(setting),
  });

export const isBadgeSettingChange = (
  changes: Record<string, chrome.storage.StorageChange>,
  areaName: string,
) => areaName === "local" && BADGE_SETTING_KEY in changes;
