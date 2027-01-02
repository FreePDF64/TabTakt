# TabTakt – Datenschutzerklärung / Privacy Policy

**Stand / Last updated:** 2. Januar 2027 / January 2, 2027  
**Gilt ab / Applies from:** TabTakt 1.0.8 (Browserverlauf / History from Chromium 1.2.0)

## Deutsch

### 1. Verantwortlicher und Kontakt

Michael Tesch, FreePDF64@outlook.com

Datenschutzkontakt: FreePDF64@outlook.com

### 2. Zweck und verarbeitete Daten

TabTakt ist eine Browser-Erweiterung zur Verwaltung von Tabs, Fenstern und Tab-Gruppen. Sie zeigt die Anzahl geöffneter Tabs, ermöglicht deren Suche und Organisation sowie das Speichern und Wiederherstellen von Fenstern und Gruppen.

Zur Bereitstellung dieser Funktionen verarbeitet die Erweiterung:

- URLs, Seitentitel und Favicon-Adressen geöffneter oder gespeicherter Tabs;
- Tab-, Fenster- und Gruppeninformationen, etwa IDs, Gruppennamen, Farben und Status;
- Zeitpunkte der letzten Tab-Aktivität für die Anzeige und die optionale automatische Tab-Bereinigung;
- URLs, Seitentitel und Schließzeitpunkte kürzlich geschlossener Tabs und Fenster aus der lokalen Browser-Sitzungsliste zur Anzeige und Wiederherstellung;
- Namen, URLs und Ordnerpfade von Browser-Lesezeichen zur lokalen Anzeige und Suche;
- ab Chromium 1.2.0 bei optional erteiltem Zugriff: URLs, Seitentitel und Zeitpunkte des letzten Besuchs aus dem gespeicherten Browserverlauf zur lokalen Anzeige und Suche;
- vom Nutzer gewählte Einstellungen, beispielsweise Farben des Tab-Zählers, Design- und Symbolleistenfarben sowie die gewählte Schriftgröße der Benutzeroberfläche;
- auf ausdrückliche Anforderung einen Screenshot des sichtbaren Bereichs des aktiven Tabs. Dieser wird als PNG-Datei lokal heruntergeladen.

Die Erweiterung liest nicht gezielt Passwörter, Zahlungsdaten, Nachrichten oder Formulardaten aus. Solche Informationen können jedoch Bestandteil eines vom Nutzer angeforderten Screenshots oder einer URL sein.

### 3. Lokale Speicherung und Löschung

Einstellungen, gespeicherte Fenster, Tab-Gruppen und die dafür erforderlichen Tab-Daten werden im lokalen Erweiterungsspeicher des Browsers gespeichert (`chrome.storage.local`). Die Erweiterung nutzt keine eigene Cloud-Synchronisierung. Informationen zur letzten Aktivität werden zusätzlich im Sitzungsspeicher (`chrome.storage.session`) verarbeitet; lokal werden dafür auch aus Titel und URL berechnete Hashwerte mit Zeitstempeln gespeichert.

Die Liste kürzlich geschlossener Tabs und Fenster wird nur bei Anzeige aus der Browser-Sitzungsliste gelesen und im Arbeitsspeicher der Ansicht gehalten. TabTakt erstellt dafür keine eigene Verlaufskopie und greift nicht auf Sitzungen anderer Geräte zu. Die Aufbewahrung und Löschung dieser Daten richten sich nach dem Browser.

Lesezeichen werden nur bei geöffneter Lesezeichenansicht oder aktiver Suche gelesen und im Arbeitsspeicher der Ansicht verarbeitet. TabTakt erstellt keinen dauerhaften Lesezeichenindex, verändert oder löscht keine Lesezeichen und speichert keine Suchbegriffe.

Der Browserverlauf wird erst nach ausdrücklicher Erteilung der optionalen Berechtigung `history` gelesen und nur bei geöffneter Verlaufsansicht oder nichtleerer globaler Suche. Die Daten werden im Arbeitsspeicher der Ansicht verarbeitet. TabTakt erstellt keinen dauerhaften Verlaufsindex, verändert oder löscht den Browserverlauf nicht, übernimmt ihn nicht in JSON-Sicherungen und speichert keine Verlaufssuchbegriffe. Aufbewahrung und Löschung werden vom Browser bestimmt. Der Zugriff kann in der Verlaufsansicht jederzeit widerrufen werden, ohne den Browserverlauf zu löschen.

Gespeicherte Tabs, Gruppen und Fenster können in der Erweiterung gelöscht werden. Sitzungsdaten werden bei Beendigung der Browsersitzung verworfen; nicht mehr benötigte Aktivitätsdatensätze werden bei Tab-Schließungen bereinigt. Bei Deinstallation der Erweiterung wird ihr Browser-Speicher entfernt. Heruntergeladene PNG- und JSON-Dateien verbleiben im gewählten Download-Verzeichnis, bis der Nutzer sie löscht.

Auf ausdrückliche Anforderung exportiert TabTakt gespeicherte Fenster und Tab-Gruppen (einschließlich Titeln, URLs, Favicon-Adressen, Gruppenfarben und Speicherdaten) in eine lokale JSON-Datei. Beim Auswählen einer Sicherungsdatei werden deren Inhalte lokal geprüft und die gespeicherten Listen ergänzt oder nach Bestätigung ersetzt. Die Sicherungsdatei wird nicht an einen TabTakt-Server übertragen. Sie kann private Adressen und Titel enthalten und sollte sicher aufbewahrt werden.

### 4. Netzwerkzugriffe und Weitergabe

TabTakt betreibt keinen eigenen Server für Nutzerdaten und enthält keine Analyse-, Tracking- oder Werbedienste. Es werden keine Tab-Listen oder Nutzungsprofile an den Entwickler übermittelt oder verkauft.

Beim manuellen Hinzufügen einer URL zu einem gespeicherten Fenster oder einer Gruppe wird die URL lokal verarbeitet. Es erfolgt keine externe Abfrage des Seitentitels oder des Favicons; der Titel kann selbst eingegeben werden.

Für bereits vorhandene Tabs können die vom Browser bereitgestellten HTTP(S)-Favicon-Adressen zur Anzeige der Website-Symbole direkt aufgerufen werden. Der jeweilige Website- oder Icon-Host kann dabei die für einen gewöhnlichen Bildabruf erforderlichen Verbindungsdaten (z. B. IP-Adresse und angeforderte Icon-Adresse) erhalten. TabTakt fordert die Bilder ohne Referrer an und sendet keine vollständigen Tab-Listen an diese Server. Die beteiligten Website- und Icon-Anbieter können sich je nach Tabs unterscheiden.

Bei der Lesezeichen- und Verlaufssuche werden keine Suchdaten übertragen und keine externen Favicons für diese Treffer geladen. Beim Anklicken eines Treffers öffnet der Browser die Webseite regulär oder aktiviert einen bestehenden Tab.

Wenn Nutzer Tabs öffnen oder wiederherstellen, lädt der Browser die betreffenden Websites regulär. Der Menüpunkt „Projektseite“ öffnet auf ausdrücklichen Klick die TabTakt-Projektseite bei GitHub in einem neuen Tab; dabei wird keine Tab-Liste an GitHub übermittelt. Für die Datenverarbeitung dieser Websites und für browserseitige Funktionen gelten die jeweiligen Datenschutzbestimmungen.

### 5. Browser-Berechtigungen

| Berechtigung | Zweck |
| --- | --- |
| `tabs` | Tab- und Fensterübersicht, Tab-Zähler, Suche und Tab-Verwaltung |
| `tabGroups` | Anzeigen, Organisieren und Wiederherstellen von Tab-Gruppen |
| `storage` | Lokale Speicherung von Einstellungen, gespeicherten Tabs und Aktivitätsdaten |
| `alarms` | Optionale zeitgesteuerte Bereinigung ungenutzter Tabs |
| `activeTab` | Screenshot des sichtbaren Bereichs auf Anforderung |
| `contextMenus` | Kontextmenübefehle zur Tab-Verwaltung |
| `sidePanel` | Tab-Verwaltung in der Browser-Seitenleiste |
| `sessions` | Anzeige und Wiederherstellung kürzlich geschlossener Tabs und Fenster |
| `bookmarks` | Lokale, rein lesende Anzeige und Suche nach Lesezeichen |
| `history` (optional, ab 1.2.0) | Rein lesende Anzeige und Suche im Browserverlauf nach ausdrücklicher Freigabe |

### 6. Rechtsgrundlagen und Rechte

Soweit die DSGVO anwendbar ist, dient die Verarbeitung der Bereitstellung der vom Nutzer angeforderten Funktionen (Art. 6 Abs. 1 lit. b DSGVO, soweit hierfür erforderlich) beziehungsweise dem berechtigten Interesse an einer funktionsfähigen, datensparsamen Browser-Erweiterung (Art. 6 Abs. 1 lit. f DSGVO). Es findet keine automatisierte Entscheidung mit rechtlicher oder vergleichbar erheblicher Wirkung im Sinne von Art. 22 DSGVO statt.

Betroffene können im Rahmen der gesetzlichen Voraussetzungen Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit sowie Widerspruch verlangen und sich bei einer zuständigen Datenschutzaufsichtsbehörde beschweren. Die lokale Datenverwaltung und Deinstallation ermöglichen es Nutzern zudem, ihre gespeicherten Erweiterungsdaten selbst zu entfernen. Bei Fragen kann die oben genannte Kontaktadresse genutzt werden.

### 7. Chrome Web Store – Limited Use

TabTakt verwendet Informationen aus Google-APIs ausschließlich für die beschriebenen Nutzerfunktionen und entsprechend der [Chrome Web Store User Data Policy](https://developer.chrome.com/docs/webstore/program-policies/policies), einschließlich der Limited-Use-Anforderungen. Nutzerdaten werden nicht für Werbung, zum Verkauf oder zur Ermittlung der Kreditwürdigkeit verwendet.

---

## English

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

**Freiwilliger Bewertungslink:** Der Menüpunkt „TabTakt bewerten“ öffnet nur auf ausdrücklichen Klick die öffentliche Bewertungsseite des Chrome Web Store. TabTakt überträgt dabei keine Tab-Liste oder Nutzungsdaten; der Browser lädt die Seite wie üblich. Es gilt Googles Datenschutzerklärung.
