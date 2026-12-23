# TabTakt – Tab & Window Manager

![TabTakt – Tab & Window Manager with live tab counter](TabTakt-Banner.png)

TabTakt is a free, open-source extension for Google Chrome and compatible Chromium-based browsers. It helps you keep track of open tabs, organize browser windows and tab groups, and save browsing sessions for later.

The toolbar icon displays a live counter of all open tabs across your browser windows, so you can see how many tabs are open without opening the extension.

## Features

- **Live tab counter:** Displays the total number of open tabs across accessible browser windows, including pinned and grouped tabs.
- **Per-window tooltip:** Hover over the toolbar icon to see the number of open tabs in each window.
- **Customizable badge:** Choose individual background and text colors, preview them and restore the default colors whenever needed.
- **Tab search and navigation:** Quickly find open tabs by title or URL and switch between them.
- **Tab and window management:** Move, duplicate, pin, close and rearrange tabs, or merge browser windows.
- **Tab groups:** Create, organize, save and restore tab groups. Optional automatic grouping and duplicate-tab management are also available.
- **Save and restore:** Save windows and groups locally and reopen them when needed.
- **Optional tab cleanup:** Automatically close tabs that have not been used for a configurable period.
- **Flexible interface:** Use the extension as a popup, in the browser's side panel or through its dashboard. Customize the appearance and popup size.
- **Screenshots:** Save the visible area of the active tab as a local PNG file on request.
- **Multilingual interface:** English (including US and UK variants), German, French, Bulgarian, Persian, Japanese, Korean and Polish.

## Installation

### Chrome Web Store

Once TabTakt is available in the Chrome Web Store, install it from its official listing and pin the extension to your browser toolbar.

### Manual installation

1. Download the extension package for TabTakt and extract the ZIP file.
2. Open `chrome://extensions` in your Chromium-based browser.
3. Enable **Developer mode**.
4. Click **Load unpacked**.
5. Select the extracted folder containing `manifest.json` (the `dist` folder for the source-code package).
6. Pin TabTakt to the toolbar for quick access to the live tab counter.

To update an existing unpacked installation, replace its extension files with the new files, keeping the installation folder unchanged, then reload the extension in the browser's extension manager. Do not uninstall it if you want to retain its local settings and saved tabs.

## What's new in version 1.0.2

- Added complete third-party license notices.
- Included corresponding Public Suffix List source data.
- No functional changes or additional browser permissions.

## What's new in version 1.0.1

- Removed the external metadata proxy used when manually adding a URL to saved tabs.
- Manually added URLs are now processed locally. The title can be edited directly.
- Existing website icons can still be displayed without sending the referring page address.
- No additional browser permissions are required.

## Privacy

TabTakt does not operate a user-data server and contains no analytics, advertising or tracking services. Preferences, saved tabs, windows and groups are stored locally in the browser.

Website icons may still be requested directly from their respective providers. For details about permissions, storage, network access and user data, see the [Privacy Policy](PRIVACY.md).

## Build from source

The project uses TypeScript, React, Vite and npm. From the project root, run:

```bash
npm ci
npm run typecheck
npm test
npm run locale-lint
npm run build
```

The packaged Chromium extension is located in the `dist` directory. Load it as an unpacked extension for local testing.

## Feedback and support

Bug reports, feature requests and suggestions are welcome through the [GitHub issue tracker](https://github.com/FreePDF64/TabTakt/issues).

## License and credits

TabTakt is distributed under the MIT License and is based on [TabTabTab](https://github.com/okaryo/TabTabTab) version 2.38.6, originally developed by okaryo.

- Original copyright: (c) 2023 okaryo.
- TabTakt modifications: (c) 2026 FreePDF64 (FreePDF64@outlook.com).

The original MIT copyright and license notices are preserved. See the [LICENSE](LICENSE) file for the full license text.

Third-party components are subject to their respective licenses.
See [Third-party licenses](THIRD_PARTY_LICENSES.txt) for details.
