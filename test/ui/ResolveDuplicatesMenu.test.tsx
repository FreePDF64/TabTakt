import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { WindowActionMenu } from "../../src/ui/components/ActionMenu";
import TidyTabsPage from "../../src/ui/popup/TidyTabsPage";

const { actions } = vi.hoisted(() => ({ actions: [] as (() => void)[] }));

// The real Material UI Menu is rendered in a browser portal. Render its
// children inline here so the exact menu order and click targets are testable.
vi.mock("@mui/material/Menu", () => ({
  default: ({ children }: { children: ReactNode }) => <ul>{children}</ul>,
}));
vi.mock("@mui/material/MenuItem", () => ({
  default: ({
    children,
    onClick,
  }: {
    children: ReactNode;
    onClick: () => void;
  }) => {
    actions.push(onClick);
    return <li>{children}</li>;
  },
}));

const setChrome = () => {
  const sendMessage = vi.fn().mockResolvedValue({
    ok: true,
    result: { closed: 3, failed: 0 },
  });
  vi.stubGlobal("chrome", {
    i18n: { getMessage: (key: string) => key },
    runtime: { sendMessage },
  });
  return sendMessage;
};

describe("manual duplicate cleanup placement", () => {
  afterEach(() => {
    actions.length = 0;
    vi.unstubAllGlobals();
  });

  it("adds the cleanup only to the window menu between two dividers", () => {
    const sendMessage = setChrome();
    const onCloseMenu = vi.fn();
    const markup = renderToStaticMarkup(
      <WindowActionMenu
        windows={[{ id: 1, focused: true, children: [] }]}
        currentIndex={0}
        isOpenMenu
        anchorElement={null}
        onCloseMenu={onCloseMenu}
      />,
    );
    const save = markup.indexOf(">save_window<");
    const cleanup = markup.indexOf(">resolve_all_duplicates<");
    const dividerAbove = markup.indexOf("<hr", save);
    const dividerBelow = markup.indexOf("<hr", cleanup);
    const close = markup.indexOf(">close_window<");
    expect(save).toBeGreaterThan(-1);
    expect(dividerAbove).toBeGreaterThan(save);
    expect(cleanup).toBeGreaterThan(dividerAbove);
    expect(dividerBelow).toBeGreaterThan(cleanup);
    expect(close).toBeGreaterThan(dividerBelow);
    expect(markup.match(/<hr/g)).toHaveLength(2);
    expect(markup.match(/>resolve_all_duplicates</g)).toHaveLength(1);
    expect(sendMessage).not.toHaveBeenCalled();
    expect(actions).toHaveLength(4);
    actions[2]();
    expect(sendMessage).toHaveBeenCalledExactlyOnceWith({
      type: "tabtakt:resolveAllDuplicates",
    });
    expect(onCloseMenu).toHaveBeenCalledOnce();
  });

  it("no longer renders the cleanup button on Organize Tabs", () => {
    const sendMessage = setChrome();
    const markup = renderToStaticMarkup(<TidyTabsPage />);
    expect(markup).not.toContain("resolve_all_duplicates");
    expect(markup).not.toContain("auto_close_duplicates");
    expect(sendMessage).not.toHaveBeenCalled();
  });
});
