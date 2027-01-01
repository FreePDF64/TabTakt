import { addTabGroupingListeners } from "../platform/background/AutoTabGrouping";
import { addMaximizedNavigationListener } from "../platform/background/MaximizedNavigation";
import { addResolveDuplicatesListener } from "../platform/background/ResolveDuplicates";
import { addTabAccessesListener } from "../platform/background/TabActivityTracker";
import { activateTabCleanerScheduler } from "../platform/background/TabCleanerScheduler";
import { addTabCountBadge } from "../platform/background/TabCountBadge";
import { addToolBarActions } from "../platform/background/ToolBarAction";

// TabCountBadge
addTabCountBadge();

// TabActivityTracker
addTabAccessesListener();

// TabCleanerScheduler
activateTabCleanerScheduler();

// AutoTabGrouping
addTabGroupingListeners();

// ToolBarAction
addToolBarActions();

// Maximized navigation (independent of popup lifetime)
addMaximizedNavigationListener();

// Explicit duplicate cleanup requests
addResolveDuplicatesListener();
