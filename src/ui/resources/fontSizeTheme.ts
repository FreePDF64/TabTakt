import type { ThemeOptions } from "@mui/material/styles";

// MUI normally scales its SVG icons with typography. Use the original theme
// values instead; explicit per-icon sx sizes continue to take precedence.
export const fixedIconSizes = (
  defaultSize: number,
): ThemeOptions["components"] => ({
  MuiSvgIcon: {
    styleOverrides: {
      fontSizeSmall: { fontSize: `${(20 * defaultSize) / 14 / 16}rem` },
      fontSizeMedium: { fontSize: `${(24 * defaultSize) / 14 / 16}rem` },
      fontSizeLarge: { fontSize: `${(35 * defaultSize) / 14 / 16}rem` },
    },
  },
});
