# TabTakt – Datenschutzerklärung / Privacy Policy

**Stand / Last updated:** 23. Dezember 2026 / December 23, 2026  
**Gilt ab / Applies from:** TabTakt 1.0.1

## Deutsch

### 1. Verantwortlicher und Kontakt

[Name und Kontaktanschrift des Verantwortlichen ergänzen]

Datenschutzkontakt: FreePDF64@outlook.com

### 2. Zweck und verarbeitete Daten

TabTakt ist eine Browser-Erweiterung zur Verwaltung von Tabs, Fenstern und Tab-Gruppen. Sie zeigt die Anzahl geöffneter Tabs, ermöglicht deren Suche und Organisation sowie das Speichern und Wiederherstellen von Fenstern und Gruppen.

Zur Bereitstellung dieser Funktionen verarbeitet die Erweiterung:

- URLs, Seitentitel und Favicon-Adressen geöffneter oder gespeicherter Tabs;
- Tab-, Fenster- und Gruppeninformationen, etwa IDs, Gruppennamen, Farben und Status;
- Zeitpunkte der letzten Tab-Aktivität und eine Liste zuletzt verwendeter Tabs für die Anzeige und die optionale automatische Tab-Bereinigung;
- vom Nutzer gewählte Einstellungen, beispielsweise Farben des Tab-Zählers;
- auf ausdrückliche Anforderung einen Screenshot des sichtbaren Bereichs des aktiven Tabs. Dieser wird als PNG-Datei lokal heruntergeladen.

Die Erweiterung liest nicht gezielt Passwörter, Zahlungsdaten, Nachrichten oder Formulardaten aus. Solche Informationen können jedoch Bestandteil eines vom Nutzer angeforderten Screenshots oder einer URL sein.

### 3. Lokale Speicherung und Löschung

Einstellungen, gespeicherte Fenster, Tab-Gruppen und die dafür erforderlichen Tab-Daten werden im lokalen Erweiterungsspeicher des Browsers gespeichert (`chrome.storage.local`). Die Erweiterung nutzt keine eigene Cloud-Synchronisierung. Informationen zur letzten Aktivität werden zusätzlich im Sitzungsspeicher (`chrome.storage.session`) verarbeitet; lokal werden dafür auch aus Titel und URL berechnete Hashwerte mit Zeitstempeln gespeichert.

Gespeicherte Tabs, Gruppen und Fenster können in der Erweiterung gelöscht werden. Sitzungsdaten werden bei Beendigung der Browsersitzung verworfen; nicht mehr benötigte Aktivitätsdatensätze werden bei Tab-Schließungen bereinigt. Bei Deinstallation der Erweiterung wird ihr Browser-Speicher entfernt. Heruntergeladene PNG-Dateien verbleiben im gewählten Download-Verzeichnis, bis der Nutzer sie löscht.

### 4. Netzwerkzugriffe und Weitergabe

TabTakt betreibt keinen eigenen Server für Nutzerdaten und enthält keine Analyse-, Tracking- oder Werbedienste. Es werden keine Tab-Listen oder Nutzungsprofile an den Entwickler übermittelt oder verkauft.

Beim manuellen Hinzufügen einer URL zu einem gespeicherten Fenster oder einer Gruppe wird die URL lokal verarbeitet. Es erfolgt keine externe Abfrage des Seitentitels oder des Favicons; der Titel kann selbst eingegeben werden.

Für bereits vorhandene Tabs können die vom Browser bereitgestellten HTTP(S)-Favicon-Adressen zur Anzeige der Website-Symbole direkt aufgerufen werden. Der jeweilige Website- oder Icon-Host kann dabei die für einen gewöhnlichen Bildabruf erforderlichen Verbindungsdaten (z. B. IP-Adresse und angeforderte Icon-Adresse) erhalten. TabTakt fordert die Bilder ohne Referrer an und sendet keine vollständigen Tab-Listen an diese Server. Die beteiligten Website- und Icon-Anbieter können sich je nach Tabs unterscheiden.

Wenn Nutzer Tabs öffnen oder wiederherstellen, lädt der Browser die betreffenden Websites regulär. Für die Datenverarbeitung dieser Websites und für browserseitige Funktionen gelten die jeweiligen Datenschutzbestimmungen.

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

### 6. Rechtsgrundlagen und Rechte

Soweit die DSGVO anwendbar ist, dient die Verarbeitung der Bereitstellung der vom Nutzer angeforderten Funktionen (Art. 6 Abs. 1 lit. b DSGVO, soweit hierfür erforderlich) beziehungsweise dem berechtigten Interesse an einer funktionsfähigen, datensparsamen Browser-Erweiterung (Art. 6 Abs. 1 lit. f DSGVO). Es findet keine automatisierte Entscheidung mit rechtlicher oder vergleichbar erheblicher Wirkung im Sinne von Art. 22 DSGVO statt.

Betroffene können im Rahmen der gesetzlichen Voraussetzungen Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit sowie Widerspruch verlangen und sich bei einer zuständigen Datenschutzaufsichtsbehörde beschweren. Die lokale Datenverwaltung und Deinstallation ermöglichen es Nutzern zudem, ihre gespeicherten Erweiterungsdaten selbst zu entfernen. Bei Fragen kann die oben genannte Kontaktadresse genutzt werden.

### 7. Chrome Web Store – Limited Use

TabTakt verwendet Informationen aus Google-APIs ausschließlich für die beschriebenen Nutzerfunktionen und entsprechend der [Chrome Web Store User Data Policy](https://developer.chrome.com/docs/webstore/program-policies/policies), einschließlich der Limited-Use-Anforderungen. Nutzerdaten werden nicht für Werbung, zum Verkauf oder zur Ermittlung der Kreditwürdigkeit verwendet.

---

## English

### 1. Controller and contact

[Insert the name and contact address of the controller]

Privacy contact: FreePDF64@outlook.com

### 2. Purpose and data processed

TabTakt is a browser extension for managing tabs, windows and tab groups. It displays the number of open tabs and allows users to search, organize, save and restore tabs, windows and groups.

To provide these features, the extension processes:

- URLs, page titles and favicon URLs of open or saved tabs;
- tab, window and group information, such as identifiers, group names, colors and status;
- last tab activity timestamps and a list of recently used tabs for display and optional automatic tab cleanup;
- preferences selected by the user, such as tab counter colors;
- a screenshot of the visible area of the active tab only when requested by the user. It is downloaded locally as a PNG file.

The extension does not specifically extract passwords, payment information, messages or form data. Such information may nevertheless be present in a user-requested screenshot or URL.

### 3. Local storage and deletion

Preferences, saved windows, tab groups and the associated tab data are kept in the browser's local extension storage (`chrome.storage.local`). The extension does not provide its own cloud synchronization. Last activity information is also processed in session storage (`chrome.storage.session`); locally stored activity records may use hashes calculated from page titles and URLs, together with timestamps.

Users can delete saved tabs, groups and windows in the extension. Session data is cleared when the browser session ends, and obsolete activity records are cleaned up when tabs close. Uninstalling the extension removes its browser storage. Downloaded PNG files remain in the selected download directory until deleted by the user.

### 4. Network access and sharing

TabTakt does not operate a server for user data and includes no analytics, tracking or advertising services. Tab lists and usage profiles are neither transmitted to the developer nor sold.

When a URL is manually added to a saved window or group, it is processed locally. No external service is contacted to retrieve page titles or favicons; the user can enter the title directly.

For existing tabs, the HTTP(S) favicon URLs provided by the browser may be requested directly to display website icons. The respective website or icon host may receive ordinary image-request connection information, such as the IP address and requested icon URL. TabTakt requests these images without a referrer and does not send complete tab lists to those servers. The website and icon providers involved depend on the user's tabs.

When users open or restore tabs, their browser loads those websites normally. The privacy policies of those websites and the browser apply to their respective processing.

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

### 6. Legal bases and rights

Where the GDPR applies, processing supports the features requested by the user (Article 6(1)(b) GDPR, where necessary for that purpose) or the legitimate interest in providing a functional, privacy-conscious browser extension (Article 6(1)(f) GDPR). No automated decision-making with legal or similarly significant effects within the meaning of Article 22 GDPR takes place.

Subject to the applicable legal requirements, users may request access, rectification, erasure, restriction, portability or object to processing, and may lodge a complaint with a competent data protection authority. Local data management and uninstallation also allow users to remove their stored extension data directly. For privacy questions, use the contact address above.

### 7. Chrome Web Store – Limited Use

TabTakt uses information received from Google APIs solely for the described user-facing features and in accordance with the [Chrome Web Store User Data Policy](https://developer.chrome.com/docs/webstore/program-policies/policies), including the Limited Use requirements. User data is not used for advertising, sale or creditworthiness assessment.
