# TabTakt 1.2.0 – Prüfprotokoll (Chromium)

Stand: 02.01.2027, Basis: TabTakt-1.1.1-Quellcode.zip

## Automatisch geprüft

- [x] TypeScript-Typprüfung und Produktionsbuild.
- [x] 201 Vitest-Tests in 21 Testdateien erfolgreich, einschließlich neuer Verlaufs- und Oberflächentests.
- [x] Strikte Sprachdateiprüfung: alle zehn Sprachvarianten vorhanden und konsistent.
- [x] Reihenfolge „Geschlossen → Verlauf → Lesezeichen“ per UI-Rendering-Test bestätigt (Popup, Side Panel, Dashboard).
- [x] Abfragezeitraum, Zeitgrenzen, Ergebnisreihenfolge, URL-Schutz und gekappte 10.000-Treffer-Anzeige getestet.
- [x] Opt-in-Hinweis und Widerrufs-Schaltfläche per UI-Rendering-Test bestätigt.
- [x] Manifest auf 1.2.0, ausschließlich neue **optionale** Berechtigung `history`; bisherige Pflichtberechtigungen unverändert.
- [x] Produktionsbundle inklusive Lizenz und Drittanbieterquellen; ZIP-Struktur, Manifest- und JS-Referenzen geprüft.

## In Chrome manuell abhaken

- [ ] Popup, Side Panel und Dashboard: Globus unmittelbar rechts neben der Uhr („Geschlossen“). Suchfeld bei 400/800 px sowie schmalem Side Panel prüfen.
- [ ] Verlauf öffnen; Zugriff erst verweigern, dann erlauben. Bei geschlossenem Popup erneut öffnen. Andere Funktionen müssen jederzeit verfügbar bleiben.
- [ ] Mehr als 25 URLs bei vorhandenem Browserverlauf anzeigen; Heute/Gestern/7 Tage/30 Tage/Alle überprüfen.
- [ ] Nach Titel/URL suchen; Trefferzahl in der globalen Suche und „Weitere anzeigen“ bei über 100 Treffern prüfen.
- [ ] URL mit Maus sowie Pfeiltasten/Enter öffnen. Bereits geöffnete URL aktivieren; Popup schließt, Side Panel bleibt offen.
- [ ] Im Browser einen Verlaufseintrag löschen und einen neuen Besuch erzeugen; TabTakt aktualisiert die Ansicht.
- [ ] Verlaufszugriff entziehen; historische Treffer verschwinden, Browser-Verlauf bleibt unverändert. Berechtigung erneut erteilen.
- [ ] Popup und Side Panel bei 10–20 px Schriftgröße, 4K/250 % und WQHD/125 % überprüfen. Symbolabstand und unveränderte Suchfeldbreite kontrollieren.
- [ ] Bestehende Sitzungen, Einstellungen und JSON-Sicherungen nach Aktualisierung prüfen; „Geschlossen“ bleibt unabhängig nutzbar.

## Einschränkungen der Prüfung

Kein funktionsfähiges lokales Chromium vorhanden. Berechtigungsdialog, tatsächliches Rendering/Pixelbreite, Browser-API-Laufzeit und Performance sind daher noch nicht real im Chrome-Browser verifiziert. Die automatisierten UI-Tests rendern Komponenten und prüfen deren Struktur. Der Vite-Build meldet wie bei der früheren Größe zu erwarten einen nicht blockierenden Hinweis auf einen minifizierten Chunk über 500 kB (aktuell ca. 595 kB). Firefox 1.0.8 wurde nicht verändert.
