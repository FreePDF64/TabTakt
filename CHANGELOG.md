# Changelog

<<<<<<< HEAD
## 1.2.0 – January 2, 2027 (Chromium)

- Added a dedicated browser History view (globe icon) directly beside Recently closed in all three views.
- Optional, revocable history permission; read-only search of browser-held titles, URLs and last-visit dates. No additional persistent history storage or tracking.
- Filter by today, yesterday, last 7 or 30 days, or all retained dates. Group entries by date, show time and reopen a page or activate its existing tab.
- Global search includes separate history results and live counts; history is excluded from bulk grouping to prevent opening large numbers of old pages.
- Native history queries are bounded to 10,000 URLs, with an explicit capped count and incremental display in batches of 100.
- Tightened toolbar icon spacing without shrinking the search field; localized all new messages in all ten locale variants.
- Existing settings, saved sessions and backups remain compatible. Firefox remains a separate release.

## 1.1.1 – Chromium
=======
## 1.1.1 – January 01, 2027 (Chromium)
>>>>>>> b9f5188b28899127f1c189cf096cbed0e1ae4ade

- Renamed to TabTakt – Tab Manager & Live Tab Counter; improved localized store summaries.
- Restored live counter tooltip with exact total and per-window counts.
- Added voluntary Rate TabTakt action to the main menu in all three views.
- No new permissions or changes to local storage format.

## 1.1.0 – December 31, 2026 (Chromium)

- **Resolve all duplicates**: a manual action in the open window’s menu (popup, side panel and dashboard) that closes tabs with identical web, file or internal browser URLs (including new tab, settings, history and downloads) across windows. Pinned and audible tabs remain protected. No automatic duplicate cleanup, no new browser permissions.
- All saved windows and tab groups start collapsed when opening their respective views.
- A permanently visible Open button for each saved tab group, including groups within saved windows. The popup closes after successful restoration; the side panel stays open.
- More compact Window and Group buttons in Save & Restore.
- Reduced height of the Export JSON and Import JSON buttons for more space in the popup and side panel.
- Text and icon sizes, button widths and backup functions remain unchanged.
- No new browser permissions. The separate Firefox release remains at 1.0.8.

## 1.0.9 – December 29, 2026 (Chromium)

- Live search hit counts directly in the search field, with separate icons for open tabs, recently closed entries and bookmarks.
- Counts update while typing and when browser data changes. Dedicated bookmark and Recently searches show only their respective results and hit counts.
- Open Recently through its history icon in the popup, dashboard or side panel and filter closed tabs and windows by title or URL.
- The combined search also hides non-matching recently closed entries, so the displayed results agree with the hit count.
- The full bookmark result count is shown even when only the first 100 matches are displayed. A recently closed window counts as one restorable entry.
- Localized one-second tooltips in all ten language variants. Counters adapt to the selected font size and toolbar foreground color.
- No new browser permissions or extra browser API requests for calculating search hit counts.

## 1.0.8 – December 27, 2026 (Chromium and Firefox)

- Expanded the interface palette from 9 to 24 preset colors, plus a custom color picker and HEX entry.
- Optional independent upper toolbar color, shared across the popup, dashboard and side panel.
- Automatic contrasting toolbar text and icons; local settings and all existing tab-group and badge colors are preserved.
- Restored saved browser windows are maximized and focused after all tabs and groups have been created.
- Bookmarks and recently closed tabs or windows opened through TabTakt maximize and focus the destination window while keeping the browser toolbar visible.
- Local JSON export and import for all saved windows and tab groups, retaining tab order, pinned tabs, names, colors and save dates.
- Validated backup import with non-duplicating merge and explicitly confirmed replacement modes.
- Moved tab counter settings directly below the design colors.
- No new browser permissions are required.

## 1.0.7 – December 26, 2026

- Dedicated Bookmarks view accessible via its own toolbar icon in the dashboard, popup and side panel, including browsing without a search term.
- Unified tab and bookmark search remains available across all three views.
- Bookmark search also matches folder paths, including nested folders.
- More subdued, slightly darker headings for recently closed tabs.
- Reduced header height and slightly smaller toolbar icons in the popup and side panel.
- No new browser permissions are required.

## 1.0.6 – December 24, 2026

- Adjustable interface font size from 10 to 20 px in the popup, dashboard and side panel.
- Instant font size changes using Ctrl + mouse wheel; Ctrl + 0 restores the default size.
- Font size preferences are saved locally and synchronized across open TabTakt views. Icon sizes remain unchanged.
- Font size controls and shortcuts are described in German and English.
- No new browser permissions are required.

## 1.0.5 – December 24, 2026

- Search Chrome bookmarks by title and URL directly from the search field, including nested folders.
- Bookmark results have a dedicated icon and folder path. Opening a result activates an existing tab with the same URL or opens a new tab.
- Local, read-only bookmark search in the popup and side panel using the `bookmarks` permission.
- Localized tooltips for the five main toolbar icons appear after one second of hovering.

## 1.0.4 – December 24, 2026

- Updated the package title and localized short description for the Chrome Web Store.
- The short name and toolbar tooltip remain “TabTakt”.

## 1.0.3 – December 23, 2026

- View recently closed tabs and windows in search results or via the history icon and restore them with a click.
- Removed the previous recently used tabs list.
- Added a menu item linking directly to the TabTakt project page.
- Restoration uses the browser's native session list without storing additional browsing history.
- The extension tooltip displays only “TabTakt”; the live tab counter remains unchanged.
- When opening the popup, the active tab is automatically brought into view. Pinned tabs and tab groups are expanded when necessary.
