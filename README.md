<p align="center">
  <img src="dist/tabtakt_128.png" alt="TabTakt" width="128" height="128">
</p>

<h1 align="center">TabTakt – Tab Manager &amp; Live Tab Counter</h1>

<p align="center">
  Find, organize and restore your tabs with a customizable live counter.<br>
  Free, open source and privacy friendly.
</p>

<p align="center">
  <strong>Chromium 1.2.0</strong> (GitHub release) · <strong>Firefox 1.0.8</strong> (separate release) · MIT License
</p>

<p align="center">
  <a href="https://chromewebstore.google.com/detail/fhgoppbcnjcefapdncaepnjhbmammggi"><strong>Install from the Chrome Web Store</strong></a> &nbsp;·&nbsp;
  <a href="https://addons.mozilla.org/de/firefox/addon/tabtakt-tab-window-manager/"><strong>Install from Firefox Add-ons</strong></a> &nbsp;·&nbsp;
  <a href="https://github.com/FreePDF64/TabTakt/releases">Downloads / Releases</a> &nbsp;·&nbsp;
  <a href="CHANGELOG.md">What's new</a>
</p>

TabTakt is a free, open-source tab manager for Chrome, Chromium-based browsers and Firefox. Organize tabs, windows and groups, find pages quickly, remove duplicate tabs and save or restore sessions locally.

The features described below refer to the current **Chromium 1.2.0** release. Firefox 1.0.8 is maintained separately and does not include the new Chromium 1.2.0 History feature. Store updates can become available later than GitHub releases.

## What's new in 1.2.0 (Chromium)

- **Browser history:** a dedicated globe icon directly beside Recently closed in the popup, side panel and dashboard.
- Search visited pages by title or URL. Group results by last-visit date with the visit time shown.
- Filter by today, yesterday, the last 7 or 30 days, or all available dates.
- Global search now shows separate live counts for open tabs, recently closed entries, browsing history and bookmarks.
- Read up to 10,000 URLs per query, with a visible limit indicator and incremental display in batches of 100. Refine the query to find older records.
- Optional, revocable history permission. Results are read from the browser on demand; no additional persistent history index is created.
- More compact toolbar spacing, designed to preserve search field width. Existing settings, saved sessions and JSON backups remain compatible.

See the [changelog](CHANGELOG.md) for all release notes.

## Key features

- **Live tab counter:** show the total directly on the browser toolbar, with customizable badge colors and a tooltip showing counts per window.
- **Tab and window management:** organize tabs, tab groups and windows, rearrange tabs and switch to open pages.
- **Duplicate detection:** find and resolve duplicates across windows; pinned and audible tabs remain protected.
- **Search:** find open tabs, bookmarks (including folder paths), recently closed entries and, in Chromium 1.2.0, browsing history.
- **Recently closed:** restore closed tabs or windows using the browser's native session list; independent of the browsing history view.
- **Save & restore:** store windows and tab groups locally, restore windows maximized, and import or export JSON backups.
- **Flexible views:** popup, side panel and full dashboard.
- **Customization:** 24 preset theme colors, custom HEX colors, independent toolbar color, light/dark mode and adjustable font size (10–20 px, Ctrl + mouse wheel, Ctrl + 0 to reset).
- **Multilingual:** ten language variants in the Chromium release.

## Installation and updates

- **Chrome / Chromium:** [Chrome Web Store](https://chromewebstore.google.com/detail/fhgoppbcnjcefapdncaepnjhbmammggi) or [GitHub Releases](https://github.com/FreePDF64/TabTakt/releases).
- **Firefox:** [Firefox Add-ons](https://addons.mozilla.org/de/firefox/addon/tabtakt-tab-window-manager/) (separate release 1.0.8).
- For detailed Chromium instructions, see the [manual installation and update guide](docs/TAB_BADGE.md) (German).

<details>
<summary>Install or update an unpacked Chromium build</summary>

The ready-to-load Chromium extension is in the [dist](dist/) folder. Open `chrome://extensions`, enable Developer mode, select **Load unpacked** and choose the dist folder containing manifest.json.

To update an existing unpacked installation, replace the contents of its existing extension directory with the new contents of dist and reload it without removing the extension. Keep the installation path to preserve its ID and settings. Store and unpacked installations are separate.

</details>

## JSON backup and restore

<details>
<summary>Export or import saved windows and tab groups</summary>

1. Open **Save and restore** in the popup or side panel, or the JSON backup icon in the dashboard.
2. Select **Export JSON** to back up saved windows and groups, including tab order, pinned tabs, colors and save dates.
3. Select **Import JSON**, choose a previously exported TabTakt backup and review the window and group counts.
4. Choose **Merge** (keep existing entries and skip matching saved IDs) or **Replace** (replace both saved lists after explicit confirmation), then select **Import backup**.

The imported entries become available for normal restoration. Importing does not open or close browser tabs and does not change settings or bookmarks. The backup file contains saved URLs and titles; keep it private.

</details>

## Privacy

TabTakt does not operate a user-data collection server or include analytics or tracking services. Preferences, saved windows and tab groups are stored locally in the browser.

- The `sessions` permission provides access to the browser's recently closed session list for display and restoration.
- The `bookmarks` permission enables local, read-only bookmark display and search.
- From Chromium 1.2.0, the optional `history` permission enables access to browser-held history only after explicit user consent. History results are processed locally in the view's memory and are not indexed persistently, transmitted to the developer, or included in JSON backups. Access can be revoked in the History view without deleting the browser's history.
- Existing website favicon images may be loaded from their original hosts.

Read the [privacy policy (English)](PRIVACY.md) or the [German and English privacy policy](docs/TabTakt-PRIVACY.md).

## Source and attribution

TabTakt is a modified version of [TabTabTab 2.38.6](https://github.com/okaryo/TabTabTab) by okaryo, licensed under the MIT License. The original copyright and the additional FreePDF64 copyright notice are retained in [LICENSE](LICENSE).

The original project documentation is preserved in [README.upstream.md](docs/README.upstream.md) for attribution and reference. Its store listing and metrics refer to TabTabTab, not TabTakt.

The TabTakt icon source is available in [docs/TabTakt-icon.svg](docs/TabTakt-icon.svg). See [third-party license notices](THIRD_PARTY_LICENSES.txt) and the [Public Suffix List data sources](third-party-sources/) for bundled third-party components.

## Build and tests

```sh
npm ci
npm run typecheck
npm test
npm run locale-lint
npm run build
```

See the [1.2.0 verification checklist](docs/PRUEFPROTOKOLL-1.2.0.md) for automated checks and remaining browser tests.
