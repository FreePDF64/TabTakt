import { afterEach, describe, expect, it, vi } from "vitest";
import { normalizeFontSize, stepFontSize } from "../../../src/model/FontSize";
import {
  getFontSizeSetting,
  listenToFontSizeSetting,
  updateFontSizeSetting,
} from "../../../src/platform/repository/FontSizeRepository";

describe("shared font size setting", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("only accepts whole pixel values from 10 to 20", () => {
    for (const size of [10, 12, 14, 20])
      expect(normalizeFontSize(size)).toBe(size);
    for (const invalid of [undefined, null, 9, 21, 12.5, "12", NaN]) {
      expect(normalizeFontSize(invalid)).toBeNull();
    }
  });

  it("moves by one pixel and stops at both ends", () => {
    expect(stepFontSize(12, 120)).toBe(13);
    expect(stepFontSize(12, -120)).toBe(11);
    expect(stepFontSize(20, 1)).toBe(20);
    expect(stepFontSize(10, -1)).toBe(10);
  });

  it("persists a selected size and restores the default in local storage", async () => {
    const values: Record<string, unknown> = {};
    const get = vi.fn(async () => values);
    const set = vi.fn(async (change) => {
      Object.assign(values, change);
    });
    vi.stubGlobal("chrome", { storage: { local: { get, set } } });
    expect(await getFontSizeSetting()).toBeNull();
    await updateFontSizeSetting(18);
    expect(await getFontSizeSetting()).toBe(18);
    await updateFontSizeSetting(null);
    expect(await getFontSizeSetting()).toBeNull();
    expect(set).toHaveBeenLastCalledWith({ font_size_setting: null });
  });

  it("synchronizes local changes and removes the registered listener", () => {
    const addListener = vi.fn();
    const removeListener = vi.fn();
    vi.stubGlobal("chrome", {
      storage: { onChanged: { addListener, removeListener } },
    });
    const callback = vi.fn();
    const stop = listenToFontSizeSetting(callback);
    const listener = addListener.mock.calls[0][0];
    listener({ font_size_setting: { newValue: 19 } }, "sync");
    listener({ other: { newValue: 19 } }, "local");
    expect(callback).not.toHaveBeenCalled();
    listener({ font_size_setting: { newValue: 19 } }, "local");
    listener({ font_size_setting: { oldValue: 19 } }, "local");
    expect(callback.mock.calls).toEqual([[19], [null]]);
    stop();
    expect(removeListener).toHaveBeenCalledWith(listener);
  });
});
