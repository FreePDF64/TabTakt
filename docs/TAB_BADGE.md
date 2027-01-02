# TabTakt – Tab Manager & Live Tab Counter

Basis: TabTabTab 2.38.6 (MIT). Die Erweiterung heißt TabTakt – Tab Manager & Live Tab Counter, der Kurzname bleibt TabTakt. Versionsnummer: 1.2.0 (Chromium).

## Aktualisierung einer bereits entpackten Version
Alle Dateien des neuen `dist`-Ordners in den Ordner der bereits geladenen Erweiterung kopieren und dort vorhandene Dateien ersetzen. In `chrome://extensions` auf „Neu laden“ klicken. Den bestehenden Installationspfad beibehalten, damit Erweiterungs-ID und gespeicherte Einstellungen gleich bleiben.

## Neuinstallation
1. ZIP vollständig entpacken.
2. In Chromium `chrome://extensions` aufrufen.
3. Entwicklermodus einschalten.
4. „Entpackte Erweiterung laden“ wählen und den Ordner `dist` auswählen.
5. TabTakt an die Symbolleiste anheften.

Bei vorhandener Store-Version handelt es sich um eine separate Installation. Bisherige Daten sichern und die bisherige Version nicht löschen, wenn ihre Daten noch gebraucht werden.

## Funktion
- Badge: Gesamtanzahl aller geöffneten Tabs in sämtlichen erreichbaren Browserfenstern desselben Profils (einschließlich angehefteter, gruppierter und inaktiver Tabs).
- Tooltip: TabTakt, exakte Gesamtzahl und Anzahl je Browserfenster (lokalisiert, auch wenn der Badge 10k+ anzeigt).
- Farben: Add-on öffnen → Zahnrad → Tab-Zähler (Badge). Hintergrund- und Schriftfarbe per Farbwähler oder Hex-Wert einstellen, Vorschau prüfen und „Übernehmen“ klicken. Die Farben werden gespeichert. „Standardfarben“ stellt Blau/Weiß wieder her.
- Größe und Schriftgröße des nativen Badges werden vom Chromium-Browser vorgegeben.
- Ab 10.000 Tabs: Badge zeigt „10k+“.
- Inkognito-Tabs nur bei erteilter Inkognito-Freigabe.
- Badge-Einstellungen sind in allen mitgelieferten Sprachen lokalisiert: Deutsch, Englisch (EN/GB/US), Bulgarisch, Persisch, Französisch, Japanisch, Koreanisch und Polnisch. Die Browser-Sprache bestimmt die Anzeige.
- Neu in 1.0.8: Tab-Zähler-Einstellungen direkt unter Designfarben; 24 Designfarben, freier Farbwähler/HEX und unabhängige obere Symbolleistenfarbe; gespeicherte Fenster werden nach Wiederherstellung maximiert im Vordergrund geöffnet.
- Neu in 1.0.6: Schriftgröße (10–20 px) in Popup, Dashboard und Seitenleiste einstellen; Strg+Mausrad ändert die Größe, Strg+0 stellt den ursprünglichen Standard wieder her. Die Einstellung wird lokal gespeichert.
- Neu in 1.0.5: Lesezeichen im bestehenden Suchfeld nach Titel und URL suchen; Treffer zeigen Symbol und Ordnerpfad. Bereits geöffnete URLs werden aktiviert, sonst wird ein neuer Tab geöffnet. Die Berechtigung `bookmarks` erlaubt den lokalen Lesezugriff.
- Neu in 1.0.3: „Kürzlich geschlossene Tabs“ in der Suche, zusätzlich über das Uhrsymbol erreichbar. Die Browser-Sitzungsliste (bis zu 25 Einträge einschließlich Fenster) wird unmittelbar gelesen. Klick auf einen Eintrag stellt diesen wieder her.
- Neu in 1.0.3: Projektseite im Menü unter „Dashboard öffnen“.
- Seit 1.0.3: Keine separate Liste kürzlich verwendeter Tabs mehr, auch nicht im Dashboard.
- Zusätzliche Browser-Berechtigung `sessions` für die Anzeige und Wiederherstellung geschlossener Tabs/Fenster; keine eigene Verlaufsspeicherung.
- Vollständiger Quellcode mit MIT-Lizenz und fertiger Build in `dist`.

## Kurzprüfung
- [ ] Schriftgröße in den Einstellungen und per Strg+Mausrad ändern, Strg+0 prüfen und Chrome neu starten. Dashboard und Seitenleiste mitprüfen.
- [ ] Lesezeichen in Unterordnern anlegen; nach Titel und URL suchen, Treffer öffnen und bei erneutem Öffnen den bestehenden Tab aktivieren. Auch die Seitenleiste prüfen.
- [x] Manifest und alle zehn Sprachdateien: neuer Paketname, lokalisierte Kurzbeschreibung (max. 132 Zeichen), Versionsnummer 1.0.6; Kurzname und Tooltip unverändert.
- [x] Gezielter Logiktest des Popup-Bundles: aktive Zeile im sichtbaren Bereich, Scrollen bei langen Listen, angeheftete und gruppierte Tabs, keine erneute automatische Verschiebung bei Aktualisierung und unveränderte Seitenleiste.
- [ ] In Chrome: Popup bei einem weit unten stehenden aktiven Tab öffnen; Suchleiste und Fensterwahl bleiben sichtbar.
- [ ] In Chrome: aktiven angehefteten und gruppierten Tab prüfen; anschließend manuell scrollen und Fenster wechseln.
- [x] Gezielter Test des Quellcodes und des aktualisierten Web-Store-Bundles mit nachgebildeter Chrome-API: fester Tooltip, Gesamtzahl über mehrere Fenster, Tab-Verschiebung, Öffnen/Schließen, 10k+ und Farben.
- [x] TypeScript-Typprüfung und vollständiger Produktionsbuild für Version 1.0.6 erfolgreich.
- [x] Vollständige Vitest-Suite für 1.0.6: 121 Tests erfolgreich (inkl. sechs Lesezeichen- und vier Schriftgrößentests).
- [x] Strikte Sprachdateiprüfung für alle zehn Lokalisierungen erfolgreich.
- [x] Manifest, alle vier Icon-Größen und ZIP geprüft
- [x] Drittanbieter-Lizenzen und zugehörige Public-Suffix-Datenquellen enthalten.
- [x] Externer Metadaten-Proxy aus Quellcode und Produktionsbuild entfernt.
- [ ] Zwei Tabs schließen, Suchfeld benutzen, prüfen, dass nur Suchtreffer und kürzlich geschlossene Tabs erscheinen und einen geschlossenen Tab wiederherstellen.
- [ ] Uhrsymbol öffnen; Reihenfolge, Wiederherstellung, Aktualisierung und leere Liste prüfen.
- [ ] Gespeicherter Gruppe und gespeichertem Fenster eine URL manuell hinzufügen, Titel ändern und anschließend wieder öffnen.
- [ ] Zwei Fenster mit mehreren Tabs öffnen: Badge-Gesamtzahl prüfen; Tooltip zeigt Gesamtzahl und Anzahl pro Fenster.
- [ ] Tab zwischen Fenstern verschieben: Gesamtzahl bleibt gleich, Tooltip aktualisiert die Fensterzahlen.
- [ ] Hintergrund- und Schriftfarbe ändern; nach Neustart bleiben sie erhalten.
- [ ] Standardfarben wiederherstellen.
- [ ] Browser-Sprache wechseln: Badge-Einstellungen werden übersetzt; der Tooltip wird lokalisiert.
- [ ] Neues TabTakt-Symbol in Symbolleiste und Erweiterungsverwaltung prüfen.
- [ ] Projektseite im Popup, in der Seitenleiste und im Kontextmenü der Erweiterung öffnen.
- [ ] Popup-Menü und Seitenleisten-Menü: keine Links zum Bewerten, Diskutieren oder Sponsoring des ursprünglichen Projekts.
- [ ] Erweiterungsverwaltung: Name TabTakt – Tab Manager & Live Tab Counter, Versionsnummer 1.1.1. Tooltip: Gesamtzahl und Fensterzahlen.

## Zusatzprüfung für Version 1.1.0

- [x] Manifest, package.json und package-lock.json auf 1.1.0 aktualisiert.
- [x] Die Änderung der vier Schaltflächen ist im Quellcode und im mitgelieferten JavaScript-Bundle enthalten.
- [ ] Popup und Seitenleiste: Fenster/Gruppen und JSON-Export/-Import auf kompakte Höhe prüfen.
- [ ] Bei 10–20 px Schriftgröße Darstellung, Lesbarkeit und Funktion überprüfen.
- [ ] JSON-Backup exportieren, importieren und gespeicherte Fenster und Gruppen wiederherstellen.
- [ ] Fenster- und Gruppenansicht öffnen: alle Fenster bzw. Gruppen zunächst eingeklappt; manuell auf- und zuklappen sowie erneut zur Ansicht wechseln.
- [ ] Öffnen-Symbol jeder gespeicherten Tab-Gruppe ohne Maus-Hover sichtbar; Gruppe vollständig öffnen, Popup schließt, Seitenleiste bleibt geöffnet.

Die oben genannten automatisierten Tests und Produktionsbuilds beziehen sich auf die dokumentierten früheren Versionen. Für 1.1.0 stehen der vollständige Neubuild, die Test-Suite und die manuelle Prüfung in Chromium noch aus.

## Neu in 1.1.1
- [ ] Tooltip mit mehreren Fenstern, Tab-Verschiebung und geänderter Browser-Sprache prüfen.
- [ ] „TabTakt bewerten“ in Popup, Seitenleiste und Dashboard öffnen; korrekter Store-Link, keine automatische Aufforderung.


## Neu in 1.2.0 – Browserverlauf

- Das Globus-Symbol rechts neben „Kürzlich geschlossen“ öffnet den Browserverlauf in Popup, Seitenleiste und Dashboard.
- „Verlaufszugriff erlauben“ fordert einmalig die optionale Browserberechtigung an. Bei Ablehnung bleiben die bisherigen Funktionen verfügbar. Falls sich das Popup bei der Browser-Abfrage schließt, erneut öffnen und das Globus-Symbol auswählen.
- Die Ansicht zeigt die zuletzt besuchten URLs nach Datum gruppiert, mit Uhrzeit und Titel/URL. Suche und Zeitraumfilter wirken direkt auf den Browser-Verlauf. Die globale Suche hat einen separaten Verlaufszähler.
- Pro Suchabfrage werden bis zu 10.000 URLs geladen; die Liste zeigt zunächst 100 Treffer und lädt mit „Weitere anzeigen“ weitere 100 nach. Bei einem gekappten Ergebnis die Suche oder den Zeitraum eingrenzen.
- Der Verlauf wird nicht als eigene Chronik gespeichert. „Verlaufszugriff entziehen“ widerruft den Zugriff, ohne den Browser-Verlauf zu löschen.
- Chronik-Einträge öffnen oder aktivieren die URL, während „Kürzlich geschlossen“ weiterhin Browser-Sitzungen wiederherstellt. Die Sammelgruppierung umfasst keine Chronik-Einträge.
- Für die Veröffentlichung im bestehenden Chrome-Web-Store-Eintrag siehe [Chrome-Web-Store-Angaben.md](Chrome-Web-Store-Angaben.md). Die neue optionale Berechtigung und die Datennutzung müssen dort korrekt angegeben werden.
