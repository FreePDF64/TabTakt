export type BadgeSetting = {
  backgroundColor: string;
  textColor: string;
};

export const defaultBadgeSetting: BadgeSetting = {
  backgroundColor: "#2563EB",
  textColor: "#FFFFFF",
};

export const isBadgeColor = (value: unknown): value is string =>
  typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value);

export const normalizeBadgeSetting = (value: unknown): BadgeSetting => {
  const setting = (value ?? {}) as Partial<BadgeSetting>;
  return {
    backgroundColor: isBadgeColor(setting.backgroundColor)
      ? setting.backgroundColor.toUpperCase()
      : defaultBadgeSetting.backgroundColor,
    textColor: isBadgeColor(setting.textColor)
      ? setting.textColor.toUpperCase()
      : defaultBadgeSetting.textColor,
  };
};
