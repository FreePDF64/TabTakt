import { afterEach, describe, expect, it, vi } from "vitest";
import type { StoredTab } from "../../../src/model/Tab";
import type { StoredWindow } from "../../../src/model/Window";
import {
  addWindow,
  restoreWindow,
} from "../../../src/platform/repository/WindowsRepository";

const tab = (uid: string): StoredTab => ({
  type: "tab",
  internalUid: uid,
  title: uid,
  url: new URL(`https://example.test/${uid}`),
});

describe("restore maximized saved windows", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("restores pinned tabs, groups and normal tabs before focusing and maximizing", async () => {
    const stored: StoredWindow = {
      type: "window",
      internalUid: "window1",
      name: "Saved",
      storedAt: new Date(),
      children: [
        { type: "pinned", internalUid: "pinned1", children: [tab("pinned")] },
        {
          type: "tabGroup",
          internalUid: "group1",
          children: [tab("group-a"), tab("group-b")],
        },
        tab("ordinary"),
      ],
    };
    Object.assign(stored.children[1], { name: "Work", color: "blue" });
    let nextId = 20;
    const windowCreate = vi.fn(async () => ({ id: 8, tabs: [{ id: 10 }] }));
    const windowUpdate = vi.fn(async () => ({}));
    const tabCreate = vi.fn(async () => ({ id: nextId++ }));
    const group = vi.fn(async () => 9);
    const groupUpdate = vi.fn(async () => ({}));
    const remove = vi.fn(async () => {});
    vi.stubGlobal("chrome", {
      windows: { create: windowCreate, update: windowUpdate },
      tabs: { create: tabCreate, group, remove },
      tabGroups: { update: groupUpdate },
    });

    await restoreWindow(stored);
    expect(windowCreate).toHaveBeenCalledWith({ focused: false });
    expect(tabCreate).toHaveBeenCalledTimes(4);
    expect(tabCreate).toHaveBeenNthCalledWith(1, {
      url: "https://example.test/pinned",
      active: false,
      pinned: true,
      windowId: 8,
    });
    expect(group).toHaveBeenCalledWith({
      tabIds: [21, 22],
      createProperties: { windowId: 8 },
    });
    expect(groupUpdate).toHaveBeenCalledWith(9, {
      title: "Work",
      color: "blue",
    });
    expect(remove).toHaveBeenCalledWith(10);
    expect(windowUpdate).toHaveBeenCalledWith(8, {
      state: "maximized",
      focused: true,
    });
    expect(windowUpdate.mock.invocationCallOrder[0]).toBeGreaterThan(
      remove.mock.invocationCallOrder[0],
    );
    expect(windowUpdate.mock.invocationCallOrder[0]).toBeGreaterThan(
      groupUpdate.mock.invocationCallOrder[0],
    );
  });

  it("does not change normal Add window behavior", async () => {
    const create = vi.fn(async () => ({ id: 42 }));
    const update = vi.fn();
    vi.stubGlobal("chrome", { windows: { create, update } });
    expect(await addWindow()).toBe(42);
    expect(create).toHaveBeenCalledWith({ focused: false });
    expect(update).not.toHaveBeenCalled();
  });
});
