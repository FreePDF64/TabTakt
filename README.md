<<<<<<< HEAD
# TabTakt – Tab Manager & Live Tab Counter
=======
<p align="center">
  <img src="dist/tabtakt_128.png" alt="TabTakt" width="128" height="128">
</p>
<h1 align="center">TabTakt – Tab Manager &amp; Live Tab Counter</h1>
<p align="center">
  Find, organize and restore your tabs with a customizable live counter.<br>
  Free, open source and privacy friendly.
</p>
<p align="center">
  <strong>Chromium 1.1.1</strong> · Firefox 1.0.8 (separate release) · MIT License
</p>
<p align="center">
  <a href="https://chromewebstore.google.com/detail/fhgoppbcnjcefapdncaepnjhbmammggi"><strong>Install from the Chrome Web Store</strong></a> &nbsp;·&nbsp;
  <a href="https://addons.mozilla.org/de/firefox/addon/tabtakt-tab-window-manager/"><strong>Install from Firefox Add-ons</strong></a> &nbsp;·&nbsp;
  <a href="https://github.com/FreePDF64/TabTakt/releases">Downloads / Releases</a> &nbsp;·&nbsp;
  <a href="CHANGELOG.md">What's new</a>
</p>
>>>>>>> b9f5188b28899127f1c189cf096cbed0e1ae4ade

<img src="dist/tabtakt_128.png" alt="TabTakt icon" width="128" height="128">

Free, open-source tab manager for Chrome and Chromium: manage tabs and windows, count open tabs live, remove duplicates, search browsing history and bookmarks, and save and restore sessions with local JSON backups. No analytics or tracking.

[Install from the Chrome Web Store](https://chromewebstore.google.com/detail/fhgoppbcnjcefapdncaepnjhbmammggi)

**Current versions:** Chromium 1.2.0 · Firefox 1.0.8 (separate release)

## What's new in 1.2.0

- New **History** view directly after **Recently closed** in the popup, side panel and dashboard.
- Read-only access to the browser's retained browsing history after explicit opt-in; revoke access from the History view at any time.
- Search URL and title across history, browse by last-visit date with today, yesterday, last 7 days, last 30 days or all available dates.
- Global search now shows a fourth, separate history result count. History results open individually and are not included in bulk grouping.
- History queries return up to 10,000 URLs at a time (clearly marked if capped); results render in batches of 100. Refine the query to find older records.
- More compact toolbar spacing preserves the search field width. No changes to stored sessions, preferences or backup format.

See [CHANGELOG.md](CHANGELOG.md) for the release notes.

## Install / update

See [TAB_BADGE.md](TAB_BADGE.md) for installation, updating, and verification instructions. The ready-to-load Chromium extension is in the `dist` folder. To update an existing unpacked installation without losing its settings, copy the new contents of `dist` into the existing extension directory and reload it; do not remove the extension.

## Features

- Live total tab count across available browser windows.
- Localized toolbar tooltip with exact total and per-window tab counts.
- Configurable badge background and text colors.
- 24 theme colors, custom HEX colors and optional independent toolbar color.
- Restore saved windows maximized in the foreground.
- Adjustable interface font size with keyboard and mouse shortcuts.
- Tab, bookmark, recently closed and optional browsing history search, live result counts, grouping, rearranging and session management.
- Manual duplicate detection and removal across windows; pinned and audible tabs remain protected.
- Popup, side panel and dashboard.
- Recently closed tabs and windows, restored directly through the browser; available in search and via the clock icon.
- Browsing history (globe icon): optional read-only access, date groups, period filter and individual URL reopening.
- Multilingual interface and the existing TabTabTab management features.
- Manual addition of URLs to saved tabs without external metadata lookups.

## JSON backup and restore

<<<<<<< HEAD
1. Open **Save and restore** in the popup or side panel (or the JSON backup icon in the dashboard).
2. Select **Export JSON** to download a dated backup of all stored windows and groups, including tab order, pinned tabs, colors and save dates.
3. Select **Import JSON**, choose a previously exported TabTakt backup, and review the window and group counts.
4. Choose **Merge** (keep existing entries and skip matching saved IDs) or **Replace** (replace both saved lists after explicit confirmation). Select **Import backup**.
=======
- **Chrome / Chromium:** [Chrome Web Store](https://chromewebstore.google.com/detail/fhgoppbcnjcefapdncaepnjhbmammggi) or [manual installation and update guide](docs/TAB_BADGE.md) (German).
- **Firefox:** [Firefox Add-ons](https://addons.mozilla.org/de/firefox/addon/tabtakt-tab-window-manager/) (separate version 1.0.8). Chromium-specific features may differ.

<details>
<summary>Install or update an unpacked Chromium build</summary>

The ready-to-load extension is in the [dist](dist/) folder. Open `chrome://extensions`, enable Developer mode and select **Load unpacked**.

To update an existing unpacked installation, replace the contents of its existing extension directory with the new contents of `dist` and reload it without removing the extension. Keep the installation path to preserve its ID and settings. The Store and unpacked installations are separate.

</details>

<details>
<summary>JSON backup and restore</summary>

1. Open **Save and restore** in the popup or side panel, or the JSON backup icon in the dashboard.
2. Select **Export JSON** to save windows and groups, including tab order, pinned tabs, colors and save dates.
3. Select **Import JSON**, choose a TabTakt backup and review the window and group counts.
4. Choose **Merge** (keep existing entries and skip matching saved IDs) or **Replace** (replace both saved lists after explicit confirmation), then select **Import backup**.
>>>>>>> b9f5188b28899127f1c189cf096cbed0e1ae4ade

The imported entries become available for normal restoration. Importing does not open or close browser tabs and does not change settings or bookmarks. The backup file contains saved URLs and titles; keep it private.

## Privacy

TabTakt uses the browser's local session list to display and restore recently closed tabs and windows. It does not create an additional browsing history or read sessions from other devices. The `sessions` permission is required for this feature. The `bookmarks` permission is used only to display and search bookmark titles, URLs and folder paths locally while browsing bookmarks or using search. TabTakt does not modify bookmarks, create a persistent bookmark index or request external bookmark favicons. Saved tabs and settings, including the selected font size, stay in local browser storage. There is no developer-operated data collection server or analytics service. The browser may load website favicons from their respective hosts.

See [PRIVACY.md](PRIVACY.md) for the public English privacy policy, or [TabTakt-PRIVACY.md](TabTakt-PRIVACY.md) for German and English.

## Source and attribution

TabTakt is a modified version of [TabTabTab 2.38.6](https://github.com/okaryo/TabTabTab) by okaryo, distributed under the MIT license. The original copyright and the additional 2026 FreePDF64 copyright notice are retained in [LICENSE](LICENSE), also included in the distributable extension. The previous project's README, links and documentation are preserved in [README.upstream.md](README.upstream.md) for attribution and reference; its store listing and metrics refer to TabTabTab, not TabTakt. The new icon design source is [docs/TabTakt-icon.svg](docs/TabTakt-icon.svg).

The source repository includes a ready-to-load unpacked build in `dist`. The Chromium version is available in the Chrome Web Store. For project information, see the [TabTakt project page](https://github.com/FreePDF64/TabTakt).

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
