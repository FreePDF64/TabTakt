# TabTakt – Tab & Window Manager

![TabTakt](TabTakt-Banner.png)

Manage tabs and windows across your Chromium browser with a live tab counter, per-window tooltip, customizable badge colors and multilingual settings.

## Download

**Current version: 1.0.3**

- [Download TabTakt 1.0.3 (ZIP, including source code and ready-to-load extension)](https://github.com/FreePDF64/TabTakt/releases/download/1.0.3/TabTakt-1.0.3-Quellcode.zip)
- [Release notes and previous versions](https://github.com/FreePDF64/TabTakt/releases)

## What's new in 1.0.3

- View recently closed tabs and windows in tab search or via the history icon and restore them with a click.
- The previous list of recently used tabs has been removed.
- Open the TabTakt project page from the extension menu.
- Restoration uses the browser's native session list without additional history storage.

## Install / update

1. Download the TabTakt release ZIP above and extract it.
2. Open `chrome://extensions` in Chrome.
3. Enable **Developer mode**.
4. Choose **Load unpacked** and select the `dist` folder inside the extracted TabTakt directory.
5. Pin TabTakt to the browser toolbar.

To update an existing unpacked installation without losing its settings, copy the new contents of `dist` into the existing extension directory and reload the extension. Do not remove the extension.

## Features

- Live total tab count across available browser windows.
- Tooltip with individual counts per window.
- Configurable badge background and text colors.
- Tab search, grouping, rearranging and session management.
- Recently closed tabs and windows, restored directly through the browser.
- Multilingual interface and the existing TabTabTab management features.
- Manual addition of URLs to saved tabs without external metadata lookups.

## Privacy

TabTakt uses the browser's local session list to display and restore recently closed tabs and windows. It does not create an additional browsing history or read sessions from other devices. Saved tabs and settings stay in local browser storage. There is no developer-operated data collection server or analytics service. The browser may load website favicons from their respective hosts.

See [PRIVACY.md](PRIVACY.md) for details.

## Source and attribution

TabTakt is a modified version of [TabTabTab 2.38.6](https://github.com/okaryo/TabTabTab) by okaryo, distributed under the MIT license. The original copyright and the additional 2026 FreePDF64 copyright notice are retained in [LICENSE](LICENSE), also included in the distributable extension.

The complete TabTakt source code and ready-to-load extension are included in the ZIP files on the [Releases page](https://github.com/FreePDF64/TabTakt/releases).

## Third-party licenses

See [THIRD_PARTY_LICENSES.txt](THIRD_PARTY_LICENSES.txt) for the full notices for all bundled third-party components. Corresponding Public Suffix List data source files are provided in [third-party-sources](third-party-sources/).

## Build and tests

Extract the TabTakt release ZIP, open a terminal in the extracted TabTakt project directory (where `package.json` is located), and run:

```sh
npm ci
npm run typecheck
npm test
npm run locale-lint
npm run build
```

## Disclaimer

The author accepts no liability for any errors or damages arising directly or indirectly from the use of this software.
