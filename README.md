<div align="center">

# TabTakt – Tab & Window Manager

![TabTakt](TabTakt-Banner.png)

**Less tab clutter. More overview. Stay in control.**

A convenient browser extension for finding, organizing and restoring your tabs and windows in one place.

![Chrome](https://img.shields.io/badge/Browser-Chrome-4285F4?logo=googlechrome&logoColor=white)
[![Release](https://img.shields.io/github/v/release/FreePDF64/TabTakt)](https://github.com/FreePDF64/TabTakt/releases)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)
[![Privacy](https://img.shields.io/badge/Privacy-Local%20storage-blue)](PRIVACY.md)

**[Download TabTakt](https://github.com/FreePDF64/TabTakt/releases/latest) · [What's new](https://github.com/FreePDF64/TabTakt/releases) · [Privacy](PRIVACY.md)**

</div>

---

## Why TabTakt?

Too many open tabs? Looking for a website you opened earlier? Accidentally closed an important tab?

TabTakt helps you keep track of your browsing, whether you have just a few tabs or several windows full of them. Find the page you need, organize related tabs and keep useful websites for later — without having to search through every browser window manually.

## ✨ Features at a glance

| Feature | What it does for you |
| :--- | :--- |
| 🔢 **Live tab counter** | See how many tabs are open across your browser windows directly on the toolbar icon. |
| 🔍 **Quick tab search** | Find the tab you need without clicking through dozens of open pages. |
| 🪟 **Window management** | Keep track of tabs across multiple browser windows. |
| 📂 **Tab organization** | Group and rearrange tabs to keep related websites together. |
| 💾 **Saved tabs and sessions** | Keep useful websites and tab collections for later. |
| 🕘 **Recently closed tabs** | Restore accidentally closed tabs and windows using the browser's own session list. |
| ➕ **Add websites manually** | Add URLs to your saved tabs without external metadata lookups. |
| 🎨 **Customizable appearance** | Choose the background and text colors of the toolbar counter. |
| 🌐 **Multiple languages** | Use TabTakt in your preferred supported language. |

## 🚀 Get started

**Chrome Web Store:** Coming soon.

You can already install TabTakt manually from GitHub:

1. Download the ready-to-load extension ZIP from the [latest release](https://github.com/FreePDF64/TabTakt/releases/latest).
2. Extract the ZIP to a folder on your computer.
3. Open `chrome://extensions` in Chrome.
4. Enable **Developer mode** and click **Load unpacked**.
5. Select the extracted extension's `dist` folder.
6. Pin TabTakt to your browser toolbar using the Extensions menu.

Click the TabTakt icon to open the tab manager. Use the search, organization and session features to manage your browsing.

> Keep the extracted extension folder in place while using the manually installed version.

### Updating TabTakt

To keep your existing settings, replace the contents of your existing `dist` folder with the new version and click **Reload** on the Chrome extensions page. Do not remove the existing extension.

## 🔒 Your browsing stays yours

TabTakt is designed to work without a developer-operated data collection server or analytics service.

- Saved tabs and settings are stored locally in your browser.
- Recently closed tabs and windows are retrieved from the browser's own session list.
- TabTakt does not create an additional browsing history or read sessions from other devices.
- Manually added URLs do not trigger external metadata lookups.

Website favicons may be loaded by the browser from their respective hosts.

Read the full [Privacy Policy](PRIVACY.md) for details.

## 📦 Releases and updates

Visit the [Releases page](https://github.com/FreePDF64/TabTakt/releases) for downloads, release notes, previous versions and source code.

## 💬 Feedback and support

Found a problem or have an idea for improving TabTakt? Visit the [GitHub Issues page](https://github.com/FreePDF64/TabTakt/issues).

---

## Open source and credits

TabTakt is a modified version of [TabTabTab 2.38.6](https://github.com/okaryo/TabTabTab) by okaryo and is distributed under the MIT license.

The original copyright and the additional 2026 FreePDF64 copyright notice are retained in [LICENSE](LICENSE), which is also included in the distributable extension.

See [THIRD_PARTY_LICENSES.txt](THIRD_PARTY_LICENSES.txt) for bundled third-party license notices. Corresponding Public Suffix List data source files are provided in [third-party-sources](third-party-sources/).

<details>
<summary><strong>Build from source and run tests</strong></summary>

Download and extract the source ZIP from the [Releases page](https://github.com/FreePDF64/TabTakt/releases). Open a terminal in the project directory containing `package.json` and run:

```sh
npm ci
npm run typecheck
npm test
npm run locale-lint
npm run build
```

</details>

## Disclaimer

The author accepts no liability for any errors or damages arising directly or indirectly from the use of this software.

---

<div align="center">

**TabTakt · A project by FreePDF64**

[Project page](https://github.com/FreePDF64/TabTakt) · [Downloads](https://github.com/FreePDF64/TabTakt/releases) · [License](LICENSE)

</div>
