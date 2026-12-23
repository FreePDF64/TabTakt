# TabTakt – Tab & Window Manager

<img src="dist/tabtakt_128.png" alt="TabTakt icon" width="128" height="128">

Manage tabs and windows across your Chromium browser with a live tab counter, per-window tooltip, customizable badge colors and multilingual settings.

## What's new in 1.0.3

- View recently closed tabs and windows in tab search or via the history icon and restore them with a click.
- The previous recently used tabs list has been removed.
- Open the [TabTakt project page](https://github.com/FreePDF64/TabTakt) from the extension menu.

See [Release page](https://github.com/FreePDF64/TabTakt/releases) for the release notes.

## Install / update

See [TAB_BADGE.md](TAB_BADGE.md) for installation, updating, and verification instructions. The ready-to-load Chromium extension is in the `dist` folder. To update an existing unpacked installation without losing its settings, copy the new contents of `dist` into the existing extension directory and reload it; do not remove the extension.

## Features

- Live total tab count across available browser windows.
- Tooltip with individual counts per window.
- Configurable badge background and text colors.
- Tab search, grouping, rearranging and session management.
- Recently closed tabs and windows, restored directly through the browser; available in search and via the history icon.
- Multilingual interface and the existing TabTabTab management features.
- Manual addition of URLs to saved tabs without external metadata lookups.

## Privacy

TabTakt uses the browser's local session list to display and restore recently closed tabs and windows. It does not create an additional browsing history or read sessions from other devices. The `sessions` permission is required for this feature. Saved tabs and settings stay in local browser storage. There is no developer-operated data collection server or analytics service. The browser may load website favicons from their respective hosts.

See [TabTakt-PRIVACY.md](TabTakt-PRIVACY.md) for details.

## Source and attribution

TabTakt is a modified version of [TabTabTab 2.38.6](https://github.com/okaryo/TabTabTab) by okaryo, distributed under the MIT license. The original copyright and the additional 2026 FreePDF64 copyright notice are retained in [LICENSE](LICENSE), also included in the distributable extension. The previous project's README, links and documentation are preserved in [README.upstream.md](README.upstream.md) for attribution and reference; its store listing and metrics refer to TabTabTab, not TabTakt. The new icon design source is [docs/TabTakt-icon.svg](docs/TabTakt-icon.svg).

The source repository includes a ready-to-load unpacked build in `dist`. For release downloads and project information, see the [TabTakt project page](https://github.com/FreePDF64/TabTakt).

## Third-party licenses

See [THIRD_PARTY_LICENSES.txt](THIRD_PARTY_LICENSES.txt) for the full notices for all bundled third-party components. Corresponding Public Suffix List data source files are provided in [third-party-sources](third-party-sources/). The original MIT project license is unchanged.

## Build and tests

```sh
npm ci
npm run typecheck
npm test
npm run locale-lint
npm run build
```
