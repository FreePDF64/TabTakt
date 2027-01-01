import AddIcon from "@mui/icons-material/Add";
import CancelPresentationIcon from "@mui/icons-material/CancelPresentation";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import ControlPointIcon from "@mui/icons-material/ControlPoint";
import ControlPointDuplicateIcon from "@mui/icons-material/ControlPointDuplicate";
import CropFreeIcon from "@mui/icons-material/CropFree";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import GitHubIcon from "@mui/icons-material/GitHub";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import InputIcon from "@mui/icons-material/Input";
import LayersClearOutlinedIcon from "@mui/icons-material/LayersClearOutlined";
import LibraryAddIcon from "@mui/icons-material/LibraryAdd";
import OpenInBrowserIcon from "@mui/icons-material/OpenInBrowser";
import PhotoCameraIcon from "@mui/icons-material/PhotoCamera";
import PushPinIcon from "@mui/icons-material/PushPin";
import SpaceDashboardOutlinedIcon from "@mui/icons-material/SpaceDashboard";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import SyncIcon from "@mui/icons-material/Sync";
import Divider from "@mui/material/Divider";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Snackbar from "@mui/material/Snackbar";
import SvgIcon from "@mui/material/SvgIcon";
import type React from "react";
import { useState } from "react";
import t from "../../i18n/Translations";
import type { Tab } from "../../model/Tab";
import type {
  Pinned,
  StoredTabGroup,
  TabGroup,
} from "../../model/TabContainer";
import type { StoredWindow, Window } from "../../model/Window";
import { resolveAllDuplicatesInBackground } from "../../platform/repository/ResolveDuplicatesRepository";
import {
  navigateToOptionsPage,
  openProjectPage,
  openReviewPage,
  openSidePanel,
} from "../../platform/repository/SettingsRepository";
import {
  closeTabGroup,
  removeStoredTabGroup,
  restoreTabGroup,
  saveTabGroup,
  ungroup,
} from "../../platform/repository/TabGroupRepository";
import {
  addTabToNewGroup,
  closeTabs,
  createNewTabInGroup,
  createNewTabInWindow,
  createNewTabNext,
  duplicateTab,
  pinTab,
  removeFromGroup,
  screenshotVisibleArea,
  unpinAllTabs,
  unpinTab,
} from "../../platform/repository/TabsRepository";
import {
  closeWindow,
  removeStoredWindow,
  restoreWindow,
  saveWindow,
  saveWindows,
} from "../../platform/repository/WindowsRepository";
import mergeWindow from "../functions/mergeWindow";

type ActionMenuItemAttrs =
  | {
      type: "Divider";
    }
  | {
      type: "MenuItem";
      label: string;
      icon: React.ReactNode;
      action: () => void;
      disabled?: boolean;
    };
type ActionMenuProps = {
  items: ActionMenuItemAttrs[];
  isOpenMenu: boolean;
  anchorElement: HTMLElement;
  onCloseMenu: () => void;
};
type TabItemActionMenuProps = Omit<ActionMenuProps, "items"> & {
  tab: Tab;
};
type PinnedActionMenuProps = Omit<ActionMenuProps, "items"> & {
  pinned: Pinned;
};
type TabGroupActionMenuProps = Omit<ActionMenuProps, "items"> & {
  tabGroup: TabGroup;
};
type WindowActionMenuProps = Omit<ActionMenuProps, "items"> & {
  windows: Window[];
  currentIndex: number;
};
type ActionMenuItemProps = {
  label: string;
  icon: React.ReactNode;
  onClickMenu: () => void;
  disabled?: boolean;
};

const ActionMenuItem = (props: ActionMenuItemProps) => {
  const { label, icon, onClickMenu, disabled } = props;

  return (
    <MenuItem
      onClick={onClickMenu}
      disabled={disabled}
      style={{ minHeight: "24px" }}
    >
      <ListItemIcon>{icon}</ListItemIcon>
      <ListItemText>{label}</ListItemText>
    </MenuItem>
  );
};

export const TabItemActionMenu = (props: TabItemActionMenuProps) => {
  const { tab, isOpenMenu, anchorElement, onCloseMenu } = props;

  const items: ActionMenuItemAttrs[] = [
    {
      type: "MenuItem",
      label: t.addNewTabNext,
      icon: <ControlPointIcon fontSize="small" />,
      action: () => createNewTabNext(tab.id),
    },
    tab.groupId && {
      type: "MenuItem",
      label: t.removeFromGroup,
      icon: <CropFreeIcon fontSize="small" />,
      action: () => removeFromGroup(tab.id),
    },
    !tab.groupId && {
      type: "MenuItem",
      label: t.addToNewGroup,
      icon: <LibraryAddIcon fontSize="small" />,
      action: () => addTabToNewGroup(tab.id, tab.windowId),
    },
    {
      type: "Divider",
    },
    {
      type: "MenuItem",
      label: t.copyUrl,
      icon: <ContentCopyIcon fontSize="small" />,
      action: () => navigator.clipboard.writeText(tab.url.href),
    },
    {
      type: "MenuItem",
      label: t.duplicateTab,
      icon: <ControlPointDuplicateIcon fontSize="small" />,
      action: () => duplicateTab(tab.id),
    },
    tab.pinned && {
      type: "MenuItem",
      label: t.unpin,
      icon: <PushPinIcon fontSize="small" />,
      action: () => unpinTab(tab.id),
    },
    !tab.pinned && {
      type: "MenuItem",
      label: t.pin,
      icon: <PushPinIcon fontSize="small" />,
      action: () => pinTab(tab.id),
    },
    tab.active && {
      type: "Divider",
    },
    tab.active && {
      type: "MenuItem",
      label: t.screenshotVisibleArea,
      icon: <PhotoCameraIcon fontSize="small" />,
      action: () => {
        screenshotVisibleArea(tab.windowId, (dataUrl) => {
          const link = document.createElement("a");
          link.href = dataUrl;
          link.download = `${tab.title}.png`;
          link.click();
          link.remove();
        });
      },
    },
  ];

  return (
    <ActionMenu
      items={items}
      isOpenMenu={isOpenMenu}
      anchorElement={anchorElement}
      onCloseMenu={onCloseMenu}
    />
  );
};

export const PinnedActionMenu = (props: PinnedActionMenuProps) => {
  const { pinned, isOpenMenu, anchorElement, onCloseMenu } = props;

  const items: ActionMenuItemAttrs[] = [
    {
      type: "MenuItem",
      label: t.unpinAll,
      icon: <PushPinIcon fontSize="small" />,
      action: () => unpinAllTabs(pinned.children),
    },
    {
      type: "Divider",
    },
    {
      type: "MenuItem",
      label: t.closeAll,
      icon: <HighlightOffIcon fontSize="small" />,
      action: () => closeTabs(pinned.children.map((tab) => tab.id)),
    },
  ];

  return (
    <ActionMenu
      items={items}
      isOpenMenu={isOpenMenu}
      anchorElement={anchorElement}
      onCloseMenu={onCloseMenu}
    />
  );
};

export const TabGroupActionMenu = (props: TabGroupActionMenuProps) => {
  const { tabGroup, isOpenMenu, anchorElement, onCloseMenu } = props;

  const items: ActionMenuItemAttrs[] = [
    {
      type: "MenuItem",
      label: t.addNewTabInGroup,
      icon: <ControlPointIcon fontSize="small" />,
      action: () => createNewTabInGroup(tabGroup.id),
    },
    {
      type: "MenuItem",
      label: t.saveTabGroup,
      icon: <SyncIcon fontSize="small" />,
      action: () => saveTabGroup(tabGroup),
    },
    {
      type: "MenuItem",
      label: t.ungroup,
      icon: <CropFreeIcon fontSize="small" />,
      action: () => ungroup(tabGroup),
    },
    {
      type: "Divider",
    },
    {
      type: "MenuItem",
      label: t.closeGroup,
      icon: <HighlightOffIcon fontSize="small" />,
      action: () => closeTabGroup(tabGroup),
    },
  ];

  return (
    <ActionMenu
      items={items}
      isOpenMenu={isOpenMenu}
      anchorElement={anchorElement}
      onCloseMenu={onCloseMenu}
    />
  );
};

export const WindowActionMenu = (props: WindowActionMenuProps) => {
  const { windows, currentIndex, isOpenMenu, anchorElement, onCloseMenu } =
    props;
  const window = windows[currentIndex];
  const hasMultipleWindows = windows.length > 1;
  const hasWindowOnRightSide =
    hasMultipleWindows && currentIndex !== windows.length - 1;
  const hasWindowOnLeftSide = hasMultipleWindows && currentIndex !== 0;

  const [running, setRunning] = useState(false);
  const [message, setMessage] = useState("");

  const handleResolveDuplicates = async () => {
    if (running) return;
    setRunning(true);
    setMessage("");
    try {
      const result = await resolveAllDuplicatesInBackground();
      setMessage(
        result.failed
          ? t.resolveAllDuplicatesPartial(result.closed)
          : result.closed
            ? t.resolveAllDuplicatesResult(result.closed)
            : t.resolveAllDuplicatesEmpty,
      );
    } catch {
      setMessage(t.resolveAllDuplicatesError);
    } finally {
      setRunning(false);
    }
  };

  const items: ActionMenuItemAttrs[] = [
    {
      type: "MenuItem",
      label: t.addNewTabInWindow,
      icon: <ControlPointIcon fontSize="small" />,
      action: () => createNewTabInWindow(window.id),
    },
    {
      type: "MenuItem",
      label: t.saveWindow,
      icon: <SyncIcon fontSize="small" />,
      action: () => saveWindow(window),
    },
    hasMultipleWindows && {
      type: "MenuItem",
      label: t.saveAllWindows,
      icon: <SyncIcon fontSize="small" />,
      action: () => saveWindows(windows),
    },
    hasWindowOnRightSide && {
      type: "MenuItem",
      label: t.mergeRightWindow,
      icon: <InputIcon fontSize="small" sx={{ transform: "scaleX(-1)" }} />,
      action: () => mergeWindow(window.id, windows[currentIndex + 1]),
    },
    hasWindowOnLeftSide && {
      type: "MenuItem",
      label: t.mergeLeftWindow,
      icon: <InputIcon fontSize="small" />,
      action: () => mergeWindow(window.id, windows[currentIndex - 1]),
    },
    {
      type: "Divider",
    },
    {
      type: "MenuItem",
      label: t.resolveAllDuplicates,
      icon: <LayersClearOutlinedIcon fontSize="small" />,
      disabled: running,
      action: () => void handleResolveDuplicates(),
    },
    {
      type: "Divider",
    },
    {
      type: "MenuItem",
      label: t.closeWindow,
      icon: <CancelPresentationIcon fontSize="small" />,
      action: () => closeWindow(window),
    },
  ];

  return (
    <>
      <ActionMenu
        items={items}
        isOpenMenu={isOpenMenu}
        anchorElement={anchorElement}
        onCloseMenu={onCloseMenu}
      />
      <Snackbar
        open={message !== ""}
        message={message}
        autoHideDuration={4000}
        onClose={() => setMessage("")}
      />
    </>
  );
};

const projectActions = (): ActionMenuItemAttrs[] => [
  {
    type: "MenuItem",
    label: t.projectPage,
    icon: <GitHubIcon fontSize="small" />,
    action: () => openProjectPage(),
  },
  {
    type: "MenuItem",
    label: t.rateTabTakt,
    icon: <StarBorderIcon fontSize="small" />,
    action: () => openReviewPage(),
  },
];

export const DashboardHeaderActionMenu = (
  props: Omit<ActionMenuProps, "items">,
) => <ActionMenu {...props} items={projectActions()} />;

type PopupHeaderActionMenuProps = Omit<ActionMenuProps, "items"> & {
  sidePanel: boolean;
};
export const PopupHeaderActionMenu = (props: PopupHeaderActionMenuProps) => {
  const { isOpenMenu, anchorElement, onCloseMenu, sidePanel } = props;

  const items: ActionMenuItemAttrs[] = [
    sidePanel && {
      type: "MenuItem",
      label: t.closeSidePanel,
      icon: (
        <SvgIcon fontSize="small">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="CloseSidePanel"
            height="24"
            width="24"
            viewBox="0 -960 960 960"
            fill="currentColor"
          >
            <path d="M300-640v320l160-160-160-160ZM200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h560q33 0 56.5 23.5T840-760v560q0 33-23.5 56.5T760-120H200Zm360-80v-560H200v560h360Z" />
          </svg>
        </SvgIcon>
      ),
      action: async () => {
        await openSidePanel();
        window.close();
      },
    },
    !sidePanel && {
      type: "MenuItem",
      label: t.openSidePanel,
      icon: (
        <SvgIcon fontSize="small">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="OpenSidePanel"
            height="24"
            width="24"
            viewBox="0 -960 960 960"
            fill="currentColor"
          >
            <path d="M460-320v-320L300-480l160 160ZM200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h560q33 0 56.5 23.5T840-760v560q0 33-23.5 56.5T760-120H200Zm360-80v-560H200v560h360Z" />
          </svg>
        </SvgIcon>
      ),
      action: async () => {
        await openSidePanel();
        window.close();
      },
    },
    {
      type: "MenuItem",
      label: t.openDashboard,
      icon: <SpaceDashboardOutlinedIcon fontSize="small" />,
      action: () => navigateToOptionsPage(),
    },
    { type: "Divider" },
    ...projectActions(),
  ];

  return (
    <ActionMenu
      items={items}
      isOpenMenu={isOpenMenu}
      anchorElement={anchorElement}
      onCloseMenu={onCloseMenu}
    />
  );
};

type StoredWindowActionMenuProps = Omit<ActionMenuProps, "items"> & {
  window: StoredWindow;
  onClickAddTabAction: () => void;
  onClickEditAction: () => void;
};
export const StoredWindowActionMenu = (props: StoredWindowActionMenuProps) => {
  const {
    window,
    onClickAddTabAction,
    onClickEditAction,
    isOpenMenu,
    anchorElement,
    onCloseMenu,
  } = props;
  const onClickAddButton = () => {
    onClickAddTabAction();
  };
  const onClickEditButton = () => {
    onClickEditAction();
  };
  const onClickRestoreButton = () => {
    restoreWindow(window);
  };
  const onClickRemoveButton = () => {
    removeStoredWindow(window.internalUid);
  };

  const items: ActionMenuItemAttrs[] = [
    {
      type: "MenuItem",
      label: t.addTab,
      icon: <AddIcon fontSize="small" />,
      action: onClickAddButton,
    },
    {
      type: "MenuItem",
      label: t.editTitle,
      icon: <EditIcon fontSize="small" />,
      action: onClickEditButton,
    },
    {
      type: "MenuItem",
      label: t.open,
      icon: <OpenInBrowserIcon fontSize="small" />,
      action: onClickRestoreButton,
    },
    {
      type: "Divider",
    },
    {
      type: "MenuItem",
      label: t.remove,
      icon: <DeleteIcon fontSize="small" />,
      action: onClickRemoveButton,
    },
  ];

  return (
    <ActionMenu
      items={items}
      isOpenMenu={isOpenMenu}
      anchorElement={anchorElement}
      onCloseMenu={onCloseMenu}
    />
  );
};

type StoredTabGroupActionMenuProps = Omit<ActionMenuProps, "items"> & {
  group: StoredTabGroup;
  onClickAddTabAction: () => void;
  onClickEditAction: () => void;
};
export const StoredTabGroupActionMenu = (
  props: StoredTabGroupActionMenuProps,
) => {
  const {
    group,
    onClickAddTabAction,
    onClickEditAction,
    isOpenMenu,
    anchorElement,
    onCloseMenu,
  } = props;
  const onClickAddButton = () => {
    onClickAddTabAction();
  };
  const onClickEditButton = () => {
    onClickEditAction();
  };
  const onClickRestoreButton = () => {
    restoreTabGroup(group);
  };
  const onClickRemoveButton = () => {
    removeStoredTabGroup(group.internalUid);
  };

  const items: ActionMenuItemAttrs[] = [
    {
      type: "MenuItem",
      label: t.addTab,
      icon: <AddIcon fontSize="small" />,
      action: onClickAddButton,
    },
    {
      type: "MenuItem",
      label: t.editTitle,
      icon: <EditIcon fontSize="small" />,
      action: onClickEditButton,
    },
    {
      type: "MenuItem",
      label: t.open,
      icon: <OpenInBrowserIcon fontSize="small" />,
      action: onClickRestoreButton,
    },
    {
      type: "Divider",
    },
    {
      type: "MenuItem",
      label: t.remove,
      icon: <DeleteIcon fontSize="small" />,
      action: onClickRemoveButton,
    },
  ];

  return (
    <ActionMenu
      items={items}
      isOpenMenu={isOpenMenu}
      anchorElement={anchorElement}
      onCloseMenu={onCloseMenu}
    />
  );
};

const ActionMenu = (props: ActionMenuProps) => {
  const { items, isOpenMenu, anchorElement, onCloseMenu } = props;

  const onClickMenu = (action: () => void) => {
    action();
    onCloseMenu();
  };

  return (
    <Menu
      open={isOpenMenu}
      onClose={onCloseMenu}
      anchorEl={anchorElement}
      slotProps={{
        paper: () => {
          return {
            style: {
              maxHeight: "calc(100% - 24px)",
            },
          };
        },
      }}
      MenuListProps={{
        dense: true,
      }}
    >
      {items.filter(Boolean).map((item, index) => {
        if (item.type === "Divider") {
          return <Divider key={`${item.type}${index}`} />;
        }

        return (
          <ActionMenuItem
            key={item.label}
            label={item.label}
            icon={item.icon}
            disabled={item.disabled}
            onClickMenu={() => onClickMenu(item.action)}
          />
        );
      })}
    </Menu>
  );
};
