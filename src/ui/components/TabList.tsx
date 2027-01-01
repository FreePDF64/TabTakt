import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import List from "@mui/material/List";
import { memo, useContext, useLayoutEffect, useRef, useState } from "react";
import type { Tab } from "../../model/Tab";
import { isPinned, isTabGroup } from "../../model/TabContainer";
import type { WindowChild } from "../../model/Window";
import { WindowsContext } from "../contexts/WindowsContext";
import PinnedContainer from "./PinnedContainer";
import SortableItem from "./SortableItem";
import SortableTabs from "./SortableTabs";
import TabGroupContainer from "./TabGroupContainer";
import TabItem from "./TabItem";

type TabListProps = {
  selectedWindowIndex: number;
  autoRevealActive?: boolean;
};

const TabList = memo((props: TabListProps) => {
  const { selectedWindowIndex, autoRevealActive = false } = props;
  const { windows } = useContext(WindowsContext);
  const window = windows[selectedWindowIndex];
  const [pinnedCollapsed, setPinnedCollapsed] = useState(
    () =>
      !(autoRevealActive && window?.children.some(
        (child) => isPinned(child) && child.children.some((tab) => tab.active),
      )),
  );
  const listRef = useRef<HTMLUListElement>(null);
  const didReveal = useRef(false);

  useLayoutEffect(() => {
    if (!autoRevealActive || didReveal.current || !listRef.current) return;
    const list = listRef.current;
    const active = list.querySelector<HTMLElement>('[data-active-tab="true"]');
    if (!active) return;
    // Scroll the list only; keep the toolbar and browser-window selector visible.
    const viewport = list.getBoundingClientRect();
    const row = active.getBoundingClientRect();
    if (row.top < viewport.top || row.bottom > viewport.bottom) {
      list.scrollTop +=
        row.top - viewport.top - (list.clientHeight - row.height) / 2;
    }
    didReveal.current = true;
  }, [autoRevealActive, window]);

  const convertToElement = (child: WindowChild) => {
    if (isPinned(child)) {
      return (
        <PinnedContainer
          key={child.id}
          pinned={child}
          collapsed={pinnedCollapsed}
          toggleCollapsed={() => setPinnedCollapsed(!pinnedCollapsed)}
          data={{ type: "pinned", parentType: "window", windowId: window.id }}
        >
          <SortableTabs
            id={child.id}
            parentType="pinned"
            windowId={window.id}
            tabs={child.children}
          />
        </PinnedContainer>
      );
    }
    if (isTabGroup(child)) {
      return (
        <SortableItem
          key={child.id}
          id={child.id.toString()}
          data={{ type: "tabGroup", parentType: "window", windowId: window.id }}
        >
          <TabGroupContainer
            tabGroup={child}
            initiallyExpanded={
              autoRevealActive && !didReveal.current && child.children.some((tab) => tab.active)
            }
          >
            <SortableTabs
              id={child.id.toString()}
              parentType="tabGroup"
              windowId={window.id}
              tabs={child.children}
            />
          </TabGroupContainer>
        </SortableItem>
      );
    }

    const tab = child as Tab;
    return (
      <SortableItem
        key={tab.id}
        id={tab.id.toString()}
        data={{ type: "tab", parentType: "window", windowId: window.id }}
      >
        <TabItem tab={tab} cursorGrabbing />
      </SortableItem>
    );
  };

  return (
    <List
      ref={listRef}
      sx={{
        width: "100%",
        bgcolor: "background.paper",
        ...(autoRevealActive
          ? { overflowY: "auto", minHeight: 0, flex: "1 1 auto" }
          : {}),
      }}
      disablePadding
    >
      {window && (
        <SortableContext
          id={window.id.toString()}
          items={window.children.map((child) => child.id.toString())}
          strategy={verticalListSortingStrategy}
        >
          {window.children.map((child) => convertToElement(child))}
        </SortableContext>
      )}
    </List>
  );
});

export default TabList;
