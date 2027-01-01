import {
  amber,
  blue,
  blueGrey,
  brown,
  cyan,
  deepOrange,
  deepPurple,
  green,
  grey,
  indigo,
  lightBlue,
  lightGreen,
  lime,
  orange,
  pink,
  purple,
  red,
  teal,
  yellow,
} from "@mui/material/colors";
import { darken, getContrastRatio } from "@mui/material/styles";
import {
  defaultThemeColor,
  isCustomColor,
  type Mode,
  normalizeThemeColor,
  type PresetThemeColor,
  type ThemeColor,
  type ToolbarColor,
} from "../../model/Theme";

type ShadeSet = Record<50 | 200 | 400 | 700 | 800, string>;
type ColorPalette = {
  main: string;
  light: string;
  dark: string;
  contrastText: string;
};

// Existing shades retain their previous light/dark appearance.
const presets: Record<PresetThemeColor, ShadeSet> = {
  grey,
  blueGrey,
  blue,
  lightBlue,
  indigo,
  deepPurple,
  purple,
  pink,
  red,
  deepOrange,
  orange,
  amber,
  yellow,
  lime,
  lightGreen,
  green,
  teal,
  cyan,
  brown,
  navy: {
    50: "#e9eef9",
    200: "#a7bce8",
    400: "#6483bb",
    700: "#294a84",
    800: "#203965",
  },
  plum: {
    50: "#f7eaf5",
    200: "#dfa8d5",
    400: "#b867ab",
    700: "#873478",
    800: "#66265b",
  },
  burgundy: {
    50: "#f9e9ee",
    200: "#e7a9b9",
    400: "#bf5a75",
    700: "#921d40",
    800: "#701531",
  },
  olive: {
    50: "#f4f4e5",
    200: "#cfd395",
    400: "#a1aa59",
    700: "#707b27",
    800: "#555e1e",
  },
  forest: {
    50: "#e5f3ed",
    200: "#a1d2b7",
    400: "#55a17b",
    700: "#256744",
    800: "#1d5035",
  },
};

export const foregroundOnColor = (color: string): "#000000" | "#ffffff" =>
  getContrastRatio(color, "#000000") >= getContrastRatio(color, "#ffffff")
    ? "#000000"
    : "#ffffff";

const mixHex = (hex: string, target: 0 | 255, amount: number): string =>
  "#" +
  [1, 3, 5]
    .map((index) =>
      Math.round(
        Number.parseInt(hex.slice(index, index + 2), 16) * (1 - amount) +
          target * amount,
      )
        .toString(16)
        .padStart(2, "0"),
    )
    .join("");

// A custom accent must remain visible as text/icons on the normal surface.
// Adjust only if necessary; the explicitly selected toolbar hex stays exact.
export const readableCustomAccent = (hex: string, mode: Mode): string => {
  const darkMode = mode === "dark";
  const surface = darkMode ? "#121212" : "#ffffff";
  if (getContrastRatio(hex, surface) >= 4.5) return hex;
  let left = 0;
  let right = 1;
  for (let i = 0; i < 10; i += 1) {
    const mid = (left + right) / 2;
    if (
      getContrastRatio(mixHex(hex, darkMode ? 255 : 0, mid), surface) >= 4.5
    ) {
      right = mid;
    } else {
      left = mid;
    }
  }
  return mixHex(hex, darkMode ? 255 : 0, right);
};

export const themeColorPaletteBy = (
  value: ThemeColor,
  mode: Mode,
): ColorPalette => {
  const color = normalizeThemeColor(value);
  let shades: Omit<ColorPalette, "contrastText">;
  if (isCustomColor(color)) {
    const main = readableCustomAccent(color, mode);
    shades = {
      main,
      light: mixHex(main, 255, 0.3),
      dark: mixHex(main, 0, 0.23),
    };
  } else {
    const preset =
      presets[color] ?? presets[defaultThemeColor as PresetThemeColor];
    shades =
      mode === "dark"
        ? { main: preset[200], light: preset[50], dark: preset[400] }
        : { main: preset[700], light: preset[400], dark: preset[800] };
  }
  return { ...shades, contrastText: foregroundOnColor(shades.main) };
};

// Use the real toolbar color, including exact custom hex colors, for the preview.
export const toolbarColorValue = (color: ThemeColor, mode: Mode): string =>
  isCustomColor(color) ? color : themeColorPaletteBy(color, mode).main;

export const toolbarColorStyle = (
  color: ToolbarColor,
  mode: Mode,
  primary: string,
  paper: string,
  subdued = false,
) => {
  // Preserve the original MUI dark/primary toolbar when no override is set.
  if (!color && !subdued) return {};
  const base = color
    ? toolbarColorValue(color, mode)
    : mode === "dark"
      ? paper
      : primary;
  const background = subdued ? darken(base, 0.12) : base;
  return {
    backgroundColor: background,
    backgroundImage: "none",
    color: foregroundOnColor(background),
  };
};
