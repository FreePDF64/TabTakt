import { type FontSizeSetting, normalizeFontSize } from "../../model/FontSize";

const FONT_SIZE_KEY = "font_size_setting";

export const getFontSizeSetting = async (): Promise<FontSizeSetting> => {
  const values = await chrome.storage.local.get(FONT_SIZE_KEY);
  return normalizeFontSize(values[FONT_SIZE_KEY]);
};

export const updateFontSizeSetting = (size: FontSizeSetting): Promise<void> =>
  chrome.storage.local.set({ [FONT_SIZE_KEY]: normalizeFontSize(size) });

export const listenToFontSizeSetting = (
  callback: (size: FontSizeSetting) => void,
): (() => void) => {
  const listener = (
    changes: { [key: string]: chrome.storage.StorageChange },
    areaName: string,
  ) => {
    if (areaName === "local" && FONT_SIZE_KEY in changes) {
      callback(normalizeFontSize(changes[FONT_SIZE_KEY].newValue));
    }
  };
  chrome.storage.onChanged.addListener(listener);
  return () => chrome.storage.onChanged.removeListener(listener);
};
