# TabTakt – Privacy Policy

**Last updated:** January 2, 2027  
**Applies from:** TabTakt 1.0.8 (History feature from Chromium 1.2.0)

### 1. Controller and contact

Michael Tesch, FreePDF64@outlook.com
Privacy contact: FreePDF64@outlook.com

### 2. Purpose and data processed

TabTakt is a browser extension for managing tabs, windows and tab groups. It displays the number of open tabs and allows users to search, organize, save and restore tabs, windows and groups.

To provide these features, the extension processes:

- URLs, page titles and favicon URLs of open or saved tabs;
- tab, window and group information, such as identifiers, group names, colors and status;
- last tab activity timestamps for display and optional automatic tab cleanup;
- URLs, page titles and closing timestamps of recently closed tabs and windows from the local browser session list, for display and restoration;
- names, URLs and folder paths of browser bookmarks for local display and search;
- from Chromium 1.2.0, with optional history permission: URLs, page titles and last-visit timestamps from the browser’s retained browsing history for local browsing and search;
- preferences selected by the user, such as tab counter colors, interface accent and toolbar colors and the selected interface font size;
- a screenshot of the visible area of the active tab only when requested by the user. It is downloaded locally as a PNG file.

The extension does not specifically extract passwords, payment information, messages or form data. Such information may nevertheless be present in a user-requested screenshot or URL.

### 3. Local storage and deletion

Preferences, saved windows, tab groups and the associated tab data are kept in the browser's local extension storage (`chrome.storage.local`). The extension does not provide its own cloud synchronization. Last activity information is also processed in session storage (`chrome.storage.session`); locally stored activity records may use hashes calculated from page titles and URLs, together with timestamps.

The recently closed list is read from the browser session list only while displayed and held in the view’s memory. TabTakt does not create its own history copy or access sessions from other devices. Retention and deletion of these records are controlled by the browser.

Bookmarks are read only while the bookmark view is open or a search is active and processed in the view’s memory. TabTakt does not create a persistent bookmark index, modify or delete bookmarks, or store search terms.

Browsing history is read only after the user explicitly grants the optional `history` permission, and only while the History view is open or a nonempty global search is active. The returned data is processed in the view’s memory. TabTakt does not create a persistent history index, modify or delete browser history, include it in JSON backups, or save history search terms. The browser controls retention and deletion. The user can revoke access at any time in the History view; doing so does not delete the browser’s history.

Users can delete saved tabs, groups and windows in the extension. Session data is cleared when the browser session ends, and obsolete activity records are cleaned up when tabs close. Uninstalling the extension removes its browser storage. Downloaded PNG and JSON files remain in the selected download directory until deleted by the user.

On explicit request, TabTakt exports saved windows and tab groups (including titles, URLs, favicon addresses, group colors and save dates) to a local JSON file. When the user selects a backup file, its contents are validated locally and the saved collections are merged or replaced after confirmation. No backup file is uploaded to a TabTakt server. The file may contain private addresses and titles and should be stored securely.

### 4. Network access and sharing

TabTakt does not operate a server for user data and includes no analytics, tracking or advertising services. Tab lists and usage profiles are neither transmitted to the developer nor sold.

When a URL is manually added to a saved window or group, it is processed locally. No external service is contacted to retrieve page titles or favicons; the user can enter the title directly.

For existing tabs, the HTTP(S) favicon URLs provided by the browser may be requested directly to display website icons. The respective website or icon host may receive ordinary image-request connection information, such as the IP address and requested icon URL. TabTakt requests these images without a referrer and does not send complete tab lists to those servers. The website and icon providers involved depend on the user's tabs.

Bookmark and browsing history searches do not transmit the search data or request external favicons for these results. Clicking a result opens the website normally or activates an existing tab.

When users open or restore tabs, their browser loads those websites normally. The Project page menu item opens the TabTakt project page on GitHub in a new tab only when clicked; no tab list is transmitted to GitHub. The privacy policies of those websites and the browser apply to their respective processing.

### 5. Browser permissions

| Permission | Purpose |
| --- | --- |
| `tabs` | Tab and window overview, tab counter, search and tab management |
| `tabGroups` | Display, organize and restore tab groups |
| `storage` | Store preferences, saved tabs and activity information locally |
| `alarms` | Optional scheduled cleanup of unused tabs |
| `activeTab` | Capture the visible area on user request |
| `contextMenus` | Provide tab management context menu commands |
| `sidePanel` | Display the tab manager in the browser side panel |
| `sessions` | Display and restore recently closed tabs and windows |
| `bookmarks` | Read-only local display and search of bookmarks |
| `history` (optional, since 1.2.0) | Read-only display and search of browser history after explicit user permission; no access unless granted |

### 6. Legal bases and rights

Where the GDPR applies, processing supports the features requested by the user (Article 6(1)(b) GDPR, where necessary for that purpose) or the legitimate interest in providing a functional, privacy-conscious browser extension (Article 6(1)(f) GDPR). No automated decision-making with legal or similarly significant effects within the meaning of Article 22 GDPR takes place.

Subject to the applicable legal requirements, users may request access, rectification, erasure, restriction, portability or object to processing, and may lodge a complaint with a competent data protection authority. Local data management and uninstallation also allow users to remove their stored extension data directly. For privacy questions, use the contact address above.

### 7. Chrome Web Store – Limited Use

TabTakt uses information received from Google APIs solely for the described user-facing features and in accordance with the [Chrome Web Store User Data Policy](https://developer.chrome.com/docs/webstore/program-policies/policies), including the Limited Use requirements. User data is not used for advertising, sale or creditworthiness assessment.


### Voluntary review link (1.1.1)
The Rate TabTakt menu item opens the public Chrome Web Store review page only on user request. No tab list or usage data is sent by TabTakt; the browser loads the page normally. Google’s privacy policy applies.
