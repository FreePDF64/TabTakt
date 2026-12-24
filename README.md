# TabTakt – Tab & Window Manager

![TabTakt – Tab & Window Manager](./TabTakt-Banner.png)

Manage tabs and windows across your Chromium browser with a live tab counter, customizable badge colors and multilingual settings.

## Latest improvements

TabTakt 1.0.5 includes local bookmark search, restoration of recently closed tabs and windows, automatic scrolling to the active tab when opening the popup, and localized tooltips for the five main toolbar buttons with a one-second delay.

See the [GitHub Releases page](https://github.com/FreePDF64/TabTakt/releases) for the latest changelog and release history.

## Install / update

See [TAB_BADGE.md](TAB_BADGE.md) for installation, updating, and verification instructions. The ready-to-load Chromium extension is in the `dist` folder. To update an existing unpacked installation without losing its settings, copy the new contents of `dist` into the existing extension directory and reload it; do not remove the extension.

## Features

- Live total tab count across available browser windows.
- Compact toolbar tooltip showing only the extension name.
- Configurable badge background and text colors.
- Tab and bookmark search, grouping, rearranging and session management.
- Recently closed tabs and windows, restored directly through the browser; available in search and via the history icon.
- Multilingual interface and the existing TabTabTab management features.
- Manual addition of URLs to saved tabs without external metadata lookups.

## Privacy

TabTakt uses the browser's local session list to display and restore recently closed tabs and windows. It does not create an additional browsing history or read sessions from other devices. The `sessions` permission is required for this feature. The `bookmarks` permission is used only to search bookmark titles, URLs and folder paths locally. TabTakt does not modify bookmarks, create a persistent bookmark index or request external bookmark favicons. Saved tabs and settings stay in local browser storage. There is no developer-operated data collection server or analytics service. The browser may load website favicons from their respective hosts.

See [PRIVACY.md](PRIVACY.md) for the privacy policy.

## Source and attribution

TabTakt is a modified version of [TabTabTab 2.38.6](https://github.com/okaryo/TabTabTab) by okaryo, distributed under the MIT license. The original copyright and the additional 2026 FreePDF64 copyright notice are retained in [LICENSE](LICENSE), also included in the distributable extension. The previous project's README, links and documentation are preserved in [README.upstream.md](README.upstream.md) for attribution and reference; its store listing and metrics refer to TabTabTab, not TabTakt. The new icon design source is [docs/TabTakt-icon.svg](docs/TabTakt-icon.svg).

The source repository includes a ready-to-load unpacked build in `dist`. TabTakt will soon be available in the Chrome Web Store. For project information, see the [TabTakt project page](https://github.com/FreePDF64/TabTakt).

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
