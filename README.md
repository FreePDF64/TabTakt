# TabTakt – Tab & Window Manager

<img src="dist/tabtakt_128.png" alt="TabTakt icon" width="128" height="128">

Manage tabs and windows across your Chromium browser with a live tab counter, customizable badge colors and multilingual settings.

## What's new in 1.0.6

- Choose a font size from **10 to 20 px** in the popup settings or via the font size button in the dashboard.
- Use **Ctrl + mouse wheel** to resize text immediately and **Ctrl + 0** to restore the default size.
- Changes are saved locally and shared across the popup, dashboard and side panel. Icon sizes remain unchanged.
- The font size controls are available in German and English. No additional browser permissions are required.

## What's new in 1.0.5

- Search Chrome bookmarks by title or URL, including nested folders, directly from the existing search field in the popup and side panel.
- Bookmark results have their own section, icon and folder path. Opening a result activates an already open tab with the same URL or creates a new tab.
- Bookmark search is local and read-only; results are loaded only when searching.
- Localized tooltips explain the five main toolbar buttons in the popup and side panel after a one-second hover delay.

## What's new in 1.0.4

- The Chrome Web Store package title is now TabTakt – Tab & Window Manager, with an updated localized summary.
- The short name and toolbar tooltip remain TabTakt.

## What's new in 1.0.3

- View recently closed tabs and windows in tab search or via the history icon and restore them with a click.
- The previous recently used tabs list has been removed.
- The toolbar tooltip now shows only TabTakt; the live tab counter remains unchanged.
- The popup automatically reveals the currently active tab when opened.
- Open the [TabTakt project page](https://github.com/FreePDF64/TabTakt) from the extension menu.

See [CHANGELOG.md](CHANGELOG.md) for the release notes.

## Install / update

See [TAB_BADGE.md](TAB_BADGE.md) for installation, updating, and verification instructions. The ready-to-load Chromium extension is in the `dist` folder. To update an existing unpacked installation without losing its settings, copy the new contents of `dist` into the existing extension directory and reload it; do not remove the extension.

## Features

- Live total tab count across available browser windows.
- Compact toolbar tooltip showing only the extension name.
- Configurable badge background and text colors.
- Adjustable interface font size with keyboard and mouse shortcuts.
- Tab and bookmark search, grouping, rearranging and session management.
- Recently closed tabs and windows, restored directly through the browser; available in search and via the history icon.
- Multilingual interface and the existing TabTabTab management features.
- Manual addition of URLs to saved tabs without external metadata lookups.

## Privacy

TabTakt uses the browser's local session list to display and restore recently closed tabs and windows. It does not create an additional browsing history or read sessions from other devices. The `sessions` permission is required for this feature. The `bookmarks` permission is used only to search bookmark titles, URLs and folder paths locally. TabTakt does not modify bookmarks, create a persistent bookmark index or request external bookmark favicons. Saved tabs and settings, including the selected font size, stay in local browser storage. There is no developer-operated data collection server or analytics service. The browser may load website favicons from their respective hosts.

See [PRIVACY.md](PRIVACY.md) for the public English privacy policy, or [TabTakt-PRIVACY.md](TabTakt-PRIVACY.md) for German and English.

## Source and attribution

TabTakt is a modified version of [TabTabTab 2.38.6](https://github.com/okaryo/TabTabTab) by okaryo, distributed under the MIT license. The original copyright and the additional 2026 FreePDF64 copyright notice are retained in [LICENSE](LICENSE), also included in the distributable extension. The previous project's README, links and documentation are preserved in [README.upstream.md](README.upstream.md) for attribution and reference; its store listing and metrics refer to TabTabTab, not TabTakt. The new icon design source is [docs/TabTakt-icon.svg](docs/TabTakt-icon.svg).

The source repository includes a ready-to-load unpacked build in `dist`. TabTakt will soon be available in the Chrome Web Store. For project information, see the [TabTakt project page](https://github.com/FreePDF64/TabTakt).

## Third-party licenses

See [THIRD_PARTY_LICENSES.txt](THIRD_PARTY_LICENSES.txt) for the full notices for all bundled third-party components. Corresponding Public Suffix List data source files are provided in [third-party-sources](third-party-sources/). The original MIT project license is unchanged. The software is provided as is, without warranty, subject to the terms and limitations in [LICENSE](LICENSE).

## Build and tests

```sh
npm ci
npm run typecheck
npm test
npm run locale-lint
npm run build
```
