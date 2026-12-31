<div align="center">

<img src="TabTakt-Banner.png" alt="TabTakt logo" width="640">

# TabTakt – Tab & Window Manager

**Less searching. More control over your browser tabs.**

Find tabs and bookmarks, organize your browser windows, restore closed tabs and always know how many tabs are open. TabTakt 1.1.0 is the latest release for Chromium-based browsers; the Firefox edition remains at version 1.0.8.

**Chromium 1.1.0** · **Firefox 1.0.8 (coming soon)** · [**Releases**](https://github.com/FreePDF64/TabTakt/releases) · [**MIT License**](LICENSE)

[Features](#features) · [What's new in 1.1.0](#whats-new-in-110-chromium) · [What's new in 1.0.9](#whats-new-in-109-chromium) · [What's new in 1.0.8](#whats-new-in-108) · [How to use](#getting-started) · [Privacy](#privacy)

</div>

---

## 🌐 Availability

| Browser | Current version | Availability |
| :--- | :---: | :--- |
| **Chrome / Chromium-based browsers** | **[1.1.0](https://github.com/FreePDF64/TabTakt/releases/tag/1.1.0)** | [**Chrome Web Store**](https://chromewebstore.google.com/detail/tabtakt-%E2%80%93-tab-window-mana/fhgoppbcnjcefapdncaepnjhbmammggi) |
| **Firefox (140+)** | **1.0.8** | **Coming soon – Mozilla Add-ons Store** |

**Version 1.1.0 is a Chromium-only update.** It is available on GitHub. The Chrome Web Store may still show the previous version until the update becomes available. Firefox remains at version 1.0.8 and does not yet include the Chromium 1.0.9 and 1.1.0 enhancements. The Firefox store link will be added once the edition is published by Mozilla.

## Features

| Feature | What it does for you |
| :--- | :--- |
| 🔢 **Live tab counter** | Shows how many tabs are open across your browser windows directly on the toolbar. |
| 🔍 **Find tabs & bookmarks** | Search tabs and bookmarks by title or URL, browse bookmarks in nested folders, and find bookmarks by folder path. Jump to an already open tab rather than opening it twice. |
| 🔎 **Live search hit counts (Chromium 1.0.9+)** | See separate match counts for open tabs, recently closed entries and bookmarks directly in the search field. |
| 🗂️ **Organize your tabs** | Manage, group and rearrange tabs and windows from one convenient interface. |
| 🕒 **Recently closed** | Quickly find and restore tabs or windows you closed, using the browser's own session history. Chromium 1.0.9 and later also offer a dedicated Recently search by title and URL. |
| 💾 **Save & restore** | Save tabs, groups and windows so you can return to them later. Restore saved windows maximized in the foreground, manually add URLs to saved tabs, and export or import saved windows and groups as JSON. In Chromium 1.1.0, saved windows and groups start collapsed and each saved group has a direct Open button. |
| 🔤 **Adjustable text size** | Choose a comfortable interface font size between 10 and 20 px. |
| 🎨 **Make it yours** | Choose from 24 design colors or any custom HEX color, customize the upper toolbar independently, and adjust the tab counter's background and text colors. |
| 🖥️ **Three ways to work** | Use the compact popup, full dashboard or convenient browser side panel. |

## What's new in 1.1.0 (Chromium)

**A more compact and convenient Save & Restore view.**

- All saved windows and tab groups start collapsed when opening their respective views.
- A permanently visible Open button for every saved tab group, including groups within saved windows. The popup closes after successful restoration; the side panel stays open.
- More compact Window, Group, Export JSON and Import JSON buttons, leaving more room for saved windows and groups.
- Text and icon sizes remain unchanged.
- No new browser permissions are required.

*Firefox remains at version 1.0.8.*

## What's new in 1.0.9 (Chromium)

**Find exactly what you are looking for.**

- Live search hit counts directly in the search field, with separate icons for open tabs, recently closed entries and bookmarks.
- Dedicated Recently search by title or URL, with its own live hit count, in the popup, dashboard and side panel.
- The combined search now displays only matching recently closed entries instead of also showing all unrelated closed tabs and windows.
- A recently closed window counts as one restorable entry. Bookmark counts include all matches, not just the first 100 displayed.
- Clear the dedicated Recently search to see all recently closed entries again, or navigate its results using the arrow keys and Enter.
- Localized tooltips in all ten supported language variants, with a one-second hover delay.
- Search counters respect the selected interface font size and toolbar colors.
- No additional browser permissions are required.

*Firefox remains at version 1.0.8.*

## What's new in 1.0.8

- Manage export/import sessions as JSON.
- Expanded the interface palette from 9 to 24 preset colors, plus a custom color picker and HEX entry.
- Optional independent upper toolbar color, shared across the popup, dashboard and side panel.
- Automatic contrasting toolbar text and icons; local settings and all existing tab-group and badge colors are preserved.
- Restored saved browser windows are maximized and focused after all tabs and groups have been created.
- Dedicated Bookmarks view accessible via its own toolbar icon in the dashboard, popup and side panel, including browsing without a search term.
- Unified tab and bookmark search remains available across all three views.
- More subdued, slightly darker headings for recently closed tabs.
- No new browser permissions are required.

## Getting started

1. **Open TabTakt** by clicking its icon in your browser toolbar. Pin the extension to keep it within easy reach.
2. **Find a tab or bookmark** by typing its title or URL into the search field.
3. **Organize your browser** by switching between windows, grouping tabs or saving a session for later.
4. **Restore closed tabs** with the history (clock) icon. In Chromium 1.0.9 and later, use its dedicated search field to filter closed tabs and windows.
5. **Personalize the interface** using the settings (gear) icon.

Not sure what a toolbar button does? Hover over it for a second to see its tooltip.

### Choose the view that suits you

| View | Best for |
| :--- | :--- |
| **Popup** | Quickly finding a tab, checking the tab count and managing your current window. |
| **Dashboard** | A larger overview of your browser windows and tabs. |
| **Side panel** | Keeping TabTakt accessible while browsing. |

### Customize the appearance

Open **Settings** and choose **Design colors**. Select one of 24 preset accent colors or use the color picker or HEX field to apply your own color. Enable **Custom toolbar color** to style the upper toolbar independently. These preferences are saved locally and shared across the popup, dashboard and side panel.

The **Tab counter (Badge)** settings are located directly below the design colors, where you can customize the badge's background and text colors.

### Customize the font size

Open the popup or side panel settings and select **Font size**, or use the settings button in the dashboard. Select any size from 10 to 20 px or choose the default. The original defaults are 12 px in the popup and side panel and 14 px in the dashboard.

| Shortcut | Action |
| :--- | :--- |
| `Ctrl` + mouse wheel up | Increase text size |
| `Ctrl` + mouse wheel down | Decrease text size |
| `Ctrl` + `0` | Restore the default text size |

## Privacy

TabTakt is designed to work locally in your browser.

- No developer-operated analytics or data collection server.
- Your saved tabs and preferences are stored locally in the browser.
- Bookmark search is read-only. TabTakt does not modify your bookmarks or create a persistent bookmark index.
- Recently closed tabs are retrieved from the browser's native session list; TabTakt does not create an additional browsing history or read sessions from other devices.

The browser may load website favicons from their respective hosts. The Firefox edition does not request external favicon images.

For details about the data processed and the permissions used, see the [English privacy policy](PRIVACY.md).

---

## 📜 License & credits

TabTakt is open-source software released under the [MIT License](LICENSE).

It is a modified version of [TabTabTab 2.38.6](https://github.com/okaryo/TabTabTab) by okaryo. The original copyright and the additional 2026 FreePDF64 copyright notice are preserved in the license and distributed with the extension.

- [Original upstream project and README](https://github.com/okaryo/TabTabTab) — the original project’s store links and statistics do not refer to TabTakt.
- [Third-party licenses](THIRD_PARTY_LICENSES.txt) — notices for bundled dependencies.
- [Public Suffix List source data](https://github.com/FreePDF64/TabTakt/tree/main/third-party-sources) — corresponding third-party data sources.

## ⚠️ Disclaimer

TabTakt is provided **“as is”**, without warranty of any kind, express or implied. To the extent permitted by applicable law, the authors and copyright holders are not liable for any claim, damages or other liability arising from the software or its use, as set out in the [MIT License](LICENSE).

Use the extension at your own discretion. Keep backups of important browser data and saved sessions.

---

<div align="center">

**TabTakt – Stay on top of your tabs.**

[Project page](https://github.com/FreePDF64/TabTakt) · [Privacy policy](PRIVACY.md) · [License](LICENSE)

</div>
