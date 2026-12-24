# TabTakt – Tab & Window Manager

![TabTakt – Tab & Window Manager](./TabTakt-Banner.png)

**Too many open tabs? Take control with TabTakt!**

TabTakt is a free, open-source extension for Google Chrome and compatible Chromium-based browsers. Find tabs and bookmarks quickly, organize your browser windows and keep track of your open tabs.

> **Coming soon to the Chrome Web Store!**
>
> The official store link will be added here as soon as TabTakt is available.

## ✨ Features

- **Live tab counter** — See the total number of open tabs directly on the extension icon and customize the counter colors.
- **Quick search and navigation** — Easily find open tabs and Chrome bookmarks by title or URL, including bookmark subfolders.
- **Tab and window management** — Organize tabs across multiple windows, rearrange them with drag and drop, group tabs and manage duplicates.
- **Save and restore** — Save tabs, groups and windows for later, or reopen recently closed tabs and windows.
- **Convenient interface** — Use TabTakt as a popup, in the side panel or through its dashboard. The active tab is automatically brought into view, and the five main toolbar buttons have helpful delayed tooltips.
- **Multilingual support** — Available in ten browser language variants: English (US/UK and default), German, French, Bulgarian, Persian, Japanese, Korean and Polish.

## 🔄 Releases & changelog

Discover the latest improvements and version history on the [GitHub Releases page](https://github.com/FreePDF64/TabTakt/releases).

## 🔒 Privacy & transparency

Your settings and saved tabs stay in your browser. TabTakt searches bookmarks locally, without modifying them or transmitting bookmark data. Recently closed tabs are restored using the browser's own session list.

TabTakt does not operate a user-data collection server or use analytics or tracking services. Website icons for existing tabs may be requested directly from their respective providers.

Read the full [Privacy Policy](./PRIVACY.md) for details.

## 📖 Open source & credits

TabTakt is based on [TabTabTab](https://github.com/okaryo/TabTabTab) version 2.38.6 and is distributed under the MIT License.

- Original copyright © 2023 okaryo.
- TabTakt modifications © 2026 FreePDF64.

The source code, original MIT license and third-party license notices are included in the release packages.

<details>
<summary>Build from source</summary>

Extract the source-code release package, open a terminal in the project directory containing `package.json`, and run:

```sh
npm ci
npm run typecheck
npm test
npm run locale-lint
npm run build
```

The ready-to-load Chromium extension is built into the `dist` folder.

</details>

## Disclaimer

TabTakt is provided “as is”, without warranty of any kind. The author accepts no liability for damages arising from its use, to the extent permitted by applicable law.

---

**Less clutter. More control. Better productivity.**
