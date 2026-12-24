<div align="center">

<img src="dist/TabTakt-Banner.png" alt="TabTakt logo" width="112" height="112">

# TabTakt – Tab & Window Manager

**Less searching. More control over your browser tabs.**

Find tabs and bookmarks, organize your browser windows, restore closed tabs and always know how many tabs are open.

**Version 1.0.6** · **Chrome / Chromium** · [**MIT License**](LICENSE)

[Features](#features) · [What's new](#whats-new-in-106) · [How to use](#getting-started) · [Privacy](#privacy)

</div>

---

## 🌐 Availability

> TabTakt will soon be available in the **Chrome Web Store**.
>
> The store link will be added here when the extension is published.

## Features

| Feature | What it does for you |
| :--- | :--- |
| 🔢 **Live tab counter** | Shows how many tabs are open across your browser windows directly on the toolbar. |
| 🔍 **Find tabs & bookmarks** | Search by title or URL, including bookmarks in nested folders. Jump to an already open tab rather than opening it twice. |
| 🗂️ **Organize your tabs** | Manage, group and rearrange tabs and windows from one convenient interface. |
| 🕒 **Recently closed** | Quickly find and restore tabs or windows you closed, using the browser's own session history. |
| 💾 **Save & restore** | Save tabs, groups and windows so you can return to them later. Manually add URLs to saved tabs. |
| 🔤 **Adjustable text size** | Choose a comfortable interface font size between 10 and 20 px. |
| 🎨 **Make it yours** | Customize the tab counter's background and text colors, and choose your preferred appearance. |
| 🖥️ **Three ways to work** | Use the compact popup, full dashboard or convenient browser side panel. |

## What's new in 1.0.6

**Make TabTakt easier to read.**

- Adjust the interface font size from **10 to 20 px**.
- See text size changes immediately without restarting the extension.
- Your chosen size is saved locally and shared across the popup, dashboard and side panel.
- Existing icon sizes remain unchanged.
- Font size controls are available in English and German.
- No new browser permissions are required.

| Shortcut | Action |
| :--- | :--- |
| `Ctrl` + mouse wheel up | Increase text size |
| `Ctrl` + mouse wheel down | Decrease text size |
| `Ctrl` + `0` | Restore the default text size |

For earlier improvements, including bookmark search and recently closed tabs, see the [full release history](CHANGELOG.md).

## Getting started

1. **Open TabTakt** by clicking its icon in your browser toolbar. Pin the extension to keep it within easy reach.
2. **Find a tab or bookmark** by typing its title or URL into the search field.
3. **Organize your browser** by switching between windows, grouping tabs or saving a session for later.
4. **Restore closed tabs** with the history (clock) icon.
5. **Personalize the interface** using the settings (gear) icon.

Not sure what a toolbar button does? Hover over it for a second to see its tooltip.

### Choose the view that suits you

| View | Best for |
| :--- | :--- |
| **Popup** | Quickly finding a tab, checking the tab count and managing your current window. |
| **Dashboard** | A larger overview of your browser windows and tabs. |
| **Side panel** | Keeping TabTakt accessible while browsing. |

### Customize the font size

Open the popup settings and select **Font size**, or use the font size button in the dashboard. Select any size from 10 to 20 px or choose the default. The original defaults are 12 px in the popup and side panel and 14 px in the dashboard.

## Privacy

TabTakt is designed to work locally in your browser.

- No developer-operated analytics or data collection server.
- Your saved tabs and preferences are stored locally in the browser.
- Bookmark search is read-only. TabTakt does not modify your bookmarks or create a persistent bookmark index.
- Recently closed tabs are retrieved from the browser's native session list; TabTakt does not create an additional browsing history or read sessions from other devices.

The browser may load website favicons from their respective hosts.

For details about the data processed and the permissions used, see the [English privacy policy](PRIVACY.md) or the [German and English privacy policy](TabTakt-PRIVACY.md).

---

## 🛠️ For developers

<details>
<summary><strong>Local installation, updating and building from source</strong></summary>

The source repository contains the ready-to-load Chromium extension in the `dist` directory.

For development installations and updates, see [installation and verification instructions](TAB_BADGE.md). To preserve your existing unpacked extension's settings, keep its installation path unchanged, replace its files and reload it without removing the extension.

```sh
npm ci
npm run typecheck
npm test
npm run locale-lint
npm run build
```

</details>

## 📜 License & credits

TabTakt is open-source software released under the [MIT License](LICENSE).

It is a modified version of [TabTabTab 2.38.6](https://github.com/okaryo/TabTabTab) by okaryo. The original copyright and the additional 2026 FreePDF64 copyright notice are preserved in the license and distributed with the extension.

- [Original upstream README](README.upstream.md) — retained for attribution; the original project's store links and statistics do not refer to TabTakt.
- [Third-party licenses](THIRD_PARTY_LICENSES.txt) — notices for bundled dependencies.
- [Public Suffix List source data](third-party-sources/) — corresponding third-party data sources.
- [TabTakt icon source](docs/TabTakt-icon.svg).

## ⚠️ Disclaimer

TabTakt is provided **“as is”**, without warranty of any kind, express or implied. To the extent permitted by applicable law, the authors and copyright holders are not liable for any claim, damages or other liability arising from the software or its use, as set out in the [MIT License](LICENSE).

Use the extension at your own discretion. Keep backups of important browser data and saved sessions.

---

<div align="center">

**TabTakt – Stay on top of your tabs.**

[Project page](https://github.com/FreePDF64/TabTakt) · [Changelog](CHANGELOG.md) · [Privacy policy](PRIVACY.md) · [License](LICENSE)

</div>
