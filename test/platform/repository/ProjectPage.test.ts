import { afterEach, expect, it, vi } from "vitest";
import {
  openProjectPage,
  openReviewPage,
} from "../../../src/platform/repository/SettingsRepository";

afterEach(() => vi.unstubAllGlobals());

it("opens the TabTakt project page in a new tab", async () => {
  const create = vi.fn().mockResolvedValue({});
  vi.stubGlobal("chrome", { tabs: { create } });
  await openProjectPage();
  expect(create).toHaveBeenCalledExactlyOnceWith({
    url: "https://github.com/FreePDF64/TabTakt",
  });
});

it("opens only TabTakt’s review page in a new tab when requested", async () => {
  const create = vi.fn().mockResolvedValue({});
  vi.stubGlobal("chrome", { tabs: { create } });
  await openReviewPage();
  expect(create).toHaveBeenCalledExactlyOnceWith({
    url: "https://chromewebstore.google.com/detail/fhgoppbcnjcefapdncaepnjhbmammggi/reviews",
  });
});
