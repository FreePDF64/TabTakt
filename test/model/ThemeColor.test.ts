import { getContrastRatio } from "@mui/material/styles";
import { describe, expect, it } from "vitest";
import { themeColors } from "../../src/model/Theme";
import {
  foregroundOnColor,
  readableCustomAccent,
  themeColorPaletteBy,
  toolbarColorStyle,
  toolbarColorValue,
} from "../../src/ui/resources/themeColorPalette";

describe("theme colors and toolbar contrast", () => {
  it("returns valid, mode-specific palette colors for all presets", () => {
    for (const color of themeColors) {
      const light = themeColorPaletteBy(color, "light");
      const dark = themeColorPaletteBy(color, "dark");
      for (const palette of [light, dark]) {
        expect(palette.main).toMatch(/^#[a-f0-9]{6}$/i);
        expect(
          getContrastRatio(palette.main, palette.contrastText),
        ).toBeGreaterThanOrEqual(4.5);
      }
      expect(light.main).not.toBe(dark.main);
    }
    expect(themeColorPaletteBy("blue", "light").main).toBe("#1976d2");
    expect(themeColorPaletteBy("blue", "dark").main).toBe("#90caf9");
  });
  it("keeps the custom toolbar HEX exact and selects readable black or white text", () => {
    for (const color of [
      "#ffffff",
      "#000000",
      "#123456",
      "#ffcb00",
      "#7d7d7d",
    ] as const) {
      expect(toolbarColorValue(color, "light")).toBe(color);
      expect(toolbarColorValue(color, "dark")).toBe(color);
      for (const mode of ["light", "dark"] as const) {
        const style = toolbarColorStyle(color, mode, "#1976d2", "#121212");
        expect(style.backgroundColor).toBe(color);
        expect(
          getContrastRatio(style.backgroundColor, style.color),
        ).toBeGreaterThanOrEqual(4.5);
      }
    }
    expect(foregroundOnColor("#ffffff")).toBe("#000000");
    expect(foregroundOnColor("#000000")).toBe("#ffffff");
  });
  it("makes very light/dark custom accents visible on either surface", () => {
    for (const color of [
      "#ffffff",
      "#000000",
      "#b0b0b0",
      "#ffff00",
      "#1976d2",
    ] as const) {
      expect(
        getContrastRatio(readableCustomAccent(color, "light"), "#ffffff"),
      ).toBeGreaterThanOrEqual(4.5);
      expect(
        getContrastRatio(readableCustomAccent(color, "dark"), "#121212"),
      ).toBeGreaterThanOrEqual(4.5);
    }
    expect(readableCustomAccent("#123456", "light")).toBe("#123456");
  });
  it("retains default header appearance and the subdued bookmark/history variant", () => {
    expect(toolbarColorStyle(null, "light", "#1976d2", "#ffffff")).toEqual({});
    expect(toolbarColorStyle(null, "dark", "#90caf9", "#121212")).toEqual({});
    const subdued = toolbarColorStyle(
      "#abcdef",
      "light",
      "#1976d2",
      "#ffffff",
      true,
    );
    expect(subdued.backgroundColor).not.toBe("#abcdef");
    expect(
      getContrastRatio(subdued.backgroundColor, subdued.color),
    ).toBeGreaterThanOrEqual(4.5);
  });
});
