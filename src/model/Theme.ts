export type Mode = "light" | "dark" | "system";

// Keep the original stored names intact; Chrome's tab-group palette is separate.
export const themeColors = [
  "grey",
  "blueGrey",
  "navy",
  "blue",
  "lightBlue",
  "indigo",
  "deepPurple",
  "purple",
  "plum",
  "pink",
  "burgundy",
  "red",
  "deepOrange",
  "orange",
  "amber",
  "yellow",
  "olive",
  "lime",
  "lightGreen",
  "green",
  "forest",
  "teal",
  "cyan",
  "brown",
] as const;

export type PresetThemeColor = (typeof themeColors)[number];
export type CustomThemeColor = `#${string}`;
export type ThemeColor = PresetThemeColor | CustomThemeColor;
// null keeps the original theme-based toolbar appearance.
export type ToolbarColor = ThemeColor | null;

export const defaultMode: Mode = "light";
export const defaultThemeColor: ThemeColor = "blue";

export const normalizeCustomColor = (
  value: unknown,
): CustomThemeColor | null => {
  if (typeof value !== "string") return null;
  const hex = value.trim().replace(/^#/, "");
  return /^[\da-f]{6}$/i.test(hex) ? `#${hex.toLowerCase()}` : null;
};

const normalizeColor = (value: unknown): ThemeColor | null => {
  if (typeof value !== "string") return null;
  if (themeColors.some((preset) => preset === value))
    return value as PresetThemeColor;
  return normalizeCustomColor(value);
};

export const normalizeThemeColor = (value: unknown): ThemeColor =>
  normalizeColor(value) ?? defaultThemeColor;

export const normalizeToolbarColor = (value: unknown): ToolbarColor =>
  normalizeColor(value);

export const isCustomColor = (value: ThemeColor): value is CustomThemeColor =>
  value.startsWith("#");
