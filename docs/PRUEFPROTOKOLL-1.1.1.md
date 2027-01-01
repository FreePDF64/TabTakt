# Prüfprotokoll TabTakt 1.1.1 (Chromium)

## Geprüft

- TypeScript: erfolgreich.
- Vitest: 192 Tests in 19 Testdateien erfolgreich.
- Produktionsbuild mit Vite: erfolgreich (Hinweis: großer bestehender UI-Chunk > 500 kB).
- Strenge Sprachdateiprüfung: erfolgreich; alle zehn Sprachvarianten vorhanden.
- Zähler: exakte Gesamtzahl einschließlich 10k+, Fensteranzahl, Tab-Verschiebung, Ereignisse und Farben mit nachgebildeter Chrome-API geprüft.
- Bewertungslink: exakte URL des bestehenden Eintrags, nur auf Auswahl; Repository-Test erfolgreich.
- UI: Produktionsbundle in isolierter Chromium-Rendering-Umgebung mit neutralen Fixtures/nachgebildeten Chrome-APIs gerendert. Bewertungsmenü in Popup, Dashboard und Seitenleiste sichtbar; Save & Restore, Suchtreffer, Duplikatmenü und Einstellungen dargestellt.
- Manifest und Paketversion 1.1.1, keine neuen Berechtigungen.
- MIT-Lizenz, Attribution, Drittanbieterhinweise, Datenschutzdateien und Public-Suffix-Datenquellen enthalten.

## Vor Veröffentlichung manuell prüfen

- [ ] Nativer Browser-Badge und Tooltip in Chrome mit mindestens zwei Fenstern, inklusive Tab-Verschiebung.
- [ ] Aktualisierung einer vorhandenen entpackten Testinstallation, Einstellungen und gespeicherte Fenster/Gruppen erhalten.
- [ ] Bewertungsmenü in Popup, Dashboard, Seitenleiste – Link öffnet die aktuelle Store-Bewertungsseite.
- [ ] Duplikatbereinigung, Suche, JSON-Sicherung und Wiederherstellung.
- [ ] Store-Vorschau und Datenschutzangaben.

Die lokale Installation im echten Chrome-Erweiterungskontext und die Freigabe durch den Chrome Web Store wurden nicht durchgeführt. Die Store-Grafiken sind Aufnahmen der ausgelieferten UI mit simulierten Browserdaten; der native Tooltip ist eine gekennzeichnete Illustration.
