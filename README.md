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

<p align="center">
  <a href="docs/screenshots/01-TabTakt-Tab-Manager.png"><img src="docs/screenshots/01-TabTakt-Tab-Manager.png" alt="TabTakt tab manager with tab and window overview" width="720"></a>
</p>

## Key features

| | |
| --- | --- |
| **Live tab counter** – exact total and per-window tooltip | **Global search** – tabs, bookmarks and recently closed tabs |
| **Tab &amp; window management** – groups, sorting and drag &amp; drop | **Duplicate detection** – manual cleanup across windows |
| **Save &amp; restore** – windows and tab groups | **JSON backup** – export, import, merge or replace saved sessions |
| **Three views** – popup, side panel and dashboard | **Personalization** – badge, theme and toolbar colors; adjustable font size |

- 24 preset theme colors, custom HEX colors and optional independent toolbar color.
- Saved windows restore maximized in the foreground on Chromium.
- Pinned and audible tabs remain protected during manual duplicate cleanup.
- Multilingual interface; saved URLs can be added manually without external metadata lookups.

<details>
<summary><strong>More screenshots</strong></summary>

| Save & restore | Global search |
| --- | --- |
| [<img src="docs/screenshots/02-TabTakt-Save-Restore.png" alt="Save and restore windows and groups" width="400">](docs/screenshots/02-TabTakt-Save-Restore.png) | [<img src="docs/screenshots/03-TabTakt-Search.png" alt="Global search" width="400">](docs/screenshots/03-TabTakt-Search.png) |
| **Duplicate detection** | **Live tab counter** |
| [<img src="docs/screenshots/04-TabTakt-Duplicate-Tabs.png" alt="Duplicate tab management" width="400">](docs/screenshots/04-TabTakt-Duplicate-Tabs.png) | [<img src="docs/screenshots/05-TabTakt-Live-Counter.png" alt="Configurable live tab counter" width="400">](docs/screenshots/05-TabTakt-Live-Counter.png) |

<sub>Chromium 1.1.1 UI shown with example browser data. The native toolbar tooltip in the counter graphic is an illustration.</sub>

</details>

## What's new in 1.1.1

- Restored toolbar tooltip with exact total and per-window tab counts in all ten language variants.
- New store title and localized summary.
- Optional **Rate TabTakt** menu item in all three views; no automatic review prompt.
- No new browser permissions; existing settings and saved sessions remain compatible.

[Full changelog](CHANGELOG.md)

## Installation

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

The imported entries become available for normal restoration. Importing does not open or close browser tabs and does not change settings or bookmarks. The backup file contains saved URLs and titles; keep it private.

</details>

## Privacy &amp; open source

TabTakt has no developer-operated analytics or data collection server. Settings and saved sessions stay in local browser storage. Bookmark search uses read-only local access; recently closed entries come from the browser's own session list. The browser may load website favicons from their respective hosts.

[Privacy policy (EN)](PRIVACY.md) · [Datenschutz / Privacy (DE/EN)](docs/TabTakt-PRIVACY.md) · [MIT License](LICENSE)

TabTakt is a modified version of [TabTabTab 2.38.6](https://github.com/okaryo/TabTabTab) by okaryo. The original copyright and the additional 2026 FreePDF64 copyright notice are retained in the license and distributed extension. The [original project README](docs/README.upstream.md) is archived for attribution; its store metrics and screenshots refer to TabTabTab, not TabTakt.

[Third-party license notices](THIRD_PARTY_LICENSES.txt) · [Corresponding Public Suffix List data sources](third-party-sources/) · [Icon design source](docs/TabTakt-icon.svg)

## Support &amp; development

[Report an issue](https://github.com/FreePDF64/TabTakt/issues) · [Project discussions](https://github.com/FreePDF64/TabTakt/discussions)

<details>
<summary>Build and automated tests (Chromium)</summary>

```sh
npm ci
npm run typecheck
npm test
npm run locale-lint
npm run build
```

The build produces the ready-to-load extension in `dist`.

See the [1.1.1 verification report](docs/PRUEFPROTOKOLL-1.1.1.md) (German) and [technical usage guide](docs/TAB_BADGE.md) (German).

</details>
