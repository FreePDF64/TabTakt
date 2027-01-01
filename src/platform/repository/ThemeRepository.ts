import {
  defaultMode,
  type Mode,
  normalizeThemeColor,
  normalizeToolbarColor,
  type ThemeColor,
  type ToolbarColor,
} from "../../model/Theme";
import { ChromeLocalStorage } from "../storage/ChromeLocalStorage";

export const getMode = async (): Promise<Mode> => {
  const mode = await ChromeLocalStorage.getMode();
  if (!mode) return defaultMode;

  return mode;
};

export const updateMode = (mode: Mode): Promise<void> => {
  return ChromeLocalStorage.updateMode(mode);
};

export const addListenerOnChangeMode = (
  callback: (mode: Mode) => void,
): ChromeLocalStorage.ChangeListener => {
  return ChromeLocalStorage.addListenerOnChangeMode(callback);
};

export const removeListenerOnChangeMode = (
  listener: ChromeLocalStorage.ChangeListener,
) => {
  ChromeLocalStorage.removeListenerOnChange(listener);
};

export const getThemeColor = async (): Promise<ThemeColor> => {
  const color = await ChromeLocalStorage.getThemeColor();
  return normalizeThemeColor(color);
};

export const updateThemeColor = async (color: ThemeColor): Promise<void> => {
  return await ChromeLocalStorage.updateThemeColor(normalizeThemeColor(color));
};

export const addListenerOnChangeThemeColor = (
  callback: (color: ThemeColor) => void,
): ChromeLocalStorage.ChangeListener => {
  return ChromeLocalStorage.addListenerOnChangeThemeColor((value) =>
    callback(normalizeThemeColor(value)),
  );
};

export const removeListenerOnChangeThemeColor = (
  listener: ChromeLocalStorage.ChangeListener,
) => {
  ChromeLocalStorage.removeListenerOnChange(listener);
};

export const getToolbarColor = async (): Promise<ToolbarColor> =>
  normalizeToolbarColor(await ChromeLocalStorage.getToolbarColor());

export const updateToolbarColor = (color: ToolbarColor): Promise<void> =>
  ChromeLocalStorage.updateToolbarColor(normalizeToolbarColor(color));

export const addListenerOnChangeToolbarColor = (
  callback: (color: ToolbarColor) => void,
): ChromeLocalStorage.ChangeListener =>
  ChromeLocalStorage.addListenerOnChangeToolbarColor((value) =>
    callback(normalizeToolbarColor(value)),
  );

export const removeListenerOnChangeToolbarColor = (
  listener: ChromeLocalStorage.ChangeListener,
) => ChromeLocalStorage.removeListenerOnChange(listener);
