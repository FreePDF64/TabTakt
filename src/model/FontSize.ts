export const MIN_FONT_SIZE = 10;
export const MAX_FONT_SIZE = 20;
export const DEFAULT_POPUP_FONT_SIZE = 12;
export const DEFAULT_DASHBOARD_FONT_SIZE = 14;

// null restores the original typography of each view.
export type FontSizeSetting = number | null;

export const normalizeFontSize = (value: unknown): FontSizeSetting =>
  typeof value === "number" &&
  Number.isInteger(value) &&
  value >= MIN_FONT_SIZE &&
  value <= MAX_FONT_SIZE
    ? value
    : null;

export const stepFontSize = (size: number, direction: number): number =>
  Math.max(MIN_FONT_SIZE, Math.min(MAX_FONT_SIZE, size + Math.sign(direction)));
