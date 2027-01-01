import { afterEach, describe, expect, it, vi } from "vitest";
import {
  defaultThemeColor,
  normalizeThemeColor,
  normalizeToolbarColor,
  themeColors,
} from "../../../src/model/Theme";
import {
  addListenerOnChangeThemeColor,
  addListenerOnChangeToolbarColor,
  getThemeColor,
  getToolbarColor,
  removeListenerOnChangeThemeColor,
  removeListenerOnChangeToolbarColor,
  updateThemeColor,
  updateToolbarColor,
} from "../../../src/platform/repository/ThemeRepository";

describe("independent local appearance colors", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("preserves all former colors and accepts exactly 24 named presets and six-digit hex", () => {
    expect(new Set(themeColors).size).toBe(24);
    for (const color of [
      "grey",
      "blue",
      "red",
      "yellow",
      "green",
      "pink",
      "purple",
      "cyan",
      "orange",
    ])
      expect(normalizeThemeColor(color)).toBe(color);
    for (const preset of themeColors)
      expect(normalizeThemeColor(preset)).toBe(preset);
    expect(normalizeThemeColor("#AABBCC")).toBe("#aabbcc");
    expect(normalizeToolbarColor("123456")).toBe("#123456");
    for (const invalid of [
      undefined,
      null,
      123,
      "transparent",
      "#abcd",
      "rgb(0,0,0)",
      {},
    ]) {
      expect(normalizeThemeColor(invalid)).toBe(defaultThemeColor);
      expect(normalizeToolbarColor(invalid)).toBeNull();
    }
  });

  it("saves each color independently and restores linked-toolbar mode", async () => {
    const values: Record<string, unknown> = { theme_color: "red" };
    const get = vi.fn(async () => values);
    const set = vi.fn(async (change) => Object.assign(values, change));
    vi.stubGlobal("chrome", { storage: { local: { get, set } } });

    expect(await getThemeColor()).toBe("red");
    expect(await getToolbarColor()).toBeNull();
    await updateToolbarColor("#12AB34");
    expect(await getToolbarColor()).toBe("#12ab34");
    expect(await getThemeColor()).toBe("red");
    await updateThemeColor("indigo");
    expect(await getThemeColor()).toBe("indigo");
    expect(await getToolbarColor()).toBe("#12ab34");
    await updateToolbarColor(null);
    expect(await getToolbarColor()).toBeNull();
    expect(await getThemeColor()).toBe("indigo");
    expect(set.mock.calls.map(([change]) => change)).toEqual([
      { toolbar_color: "#12ab34" },
      { theme_color: "indigo" },
      { toolbar_color: null },
    ]);
  });

  it("notifies only the changed preference in local storage and handles removal", async () => {
    const addListener = vi.fn();
    const removeListener = vi.fn();
    vi.stubGlobal("chrome", {
      storage: { onChanged: { addListener, removeListener } },
    });
    const themeChanged = vi.fn();
    const toolbarChanged = vi.fn();
    const themeListener = addListenerOnChangeThemeColor(themeChanged);
    const toolbarListener = addListenerOnChangeToolbarColor(toolbarChanged);
    const emit = async (changes: any, area: string) => {
      await themeListener(changes, area);
      await toolbarListener(changes, area);
    };
    await emit({ toolbar_color: { newValue: "indigo" } }, "sync");
    expect(toolbarChanged).not.toHaveBeenCalled();
    await emit({ theme_color: { newValue: "plum" } }, "local");
    await emit({ toolbar_color: { newValue: "#FFFFFF" } }, "local");
    await emit({ toolbar_color: { oldValue: "#FFFFFF" } }, "local");
    await emit({ theme_color: { oldValue: "plum" } }, "local");
    expect(themeChanged.mock.calls).toEqual([["plum"], ["blue"]]);
    expect(toolbarChanged.mock.calls).toEqual([["#ffffff"], [null]]);
    removeListenerOnChangeThemeColor(themeListener);
    removeListenerOnChangeToolbarColor(toolbarListener);
    expect(removeListener.mock.calls).toEqual([
      [themeListener],
      [toolbarListener],
    ]);
  });
});
