# ozo-app – Projektplan

## Status

### Definition of Done – v1

- [x] `npm run dev` startet die App lokal ohne Fehler
- [x] Alle drei Tabs zeigen die echten Daten aus dem Google Sheet
- [x] Der Jahres-Filter im Bands-Tab funktioniert (inkl. "Alle")
- [x] Design entspricht der Flyer-Inspiration (Lime-Grün, Pixel-Look, Dashed-Dividers)
- [x] Mobile und Desktop sehen sauber aus
- [x] TypeScript-Build läuft ohne Fehler durch (`npm run build`)
- [x] Biome zeigt keine Warnings (`npx biome check`)
- [x] `vite.config` ist für GitHub Pages konfiguriert (base path stimmt)

---

## Backlog (Out of Scope für v1)

- **Kanal-Patchliste pro Band** – Kanal-Nr., Instrument, Mikrofon-Typ/DI für Tontechniker. Ermöglicht schnellen Umbau zwischen Acts. Erfordert eigene Datenstruktur im Sheet und einen neuen Tab.
- **Massenemailversand** – E-Mail an Bands gemäss aktuellem Filter (z.B. alle Bands ohne Rider, alle Bands 2026, etc.). Würde Schreibzugriff bzw. ein Backend erfordern.

---

## Architektur-Entscheidungen

- **Read-only via gviz API** – Google Sheets als Datenquelle ohne Backend. Kein Auth nötig, solange das Sheet öffentlich lesbar ist.
- **Tag-Vererbung im Zeitplan** – "Tag" (z.B. "Samstag") steht nur in der ersten Zeile pro Tag; Folgezeilen erben den Wert per Fill-Forward im Parser.
- **Zeitformat-Robustheit** – gviz liefert Uhrzeiten als `Date(1899,11,30,HH,MM,SS)`. `parseTime()` konvertiert diese zuverlässig zu `HH:MM`, unabhängig davon ob das Sheet ein explizites Zeitformat definiert.
- **SUISA/Rider als Read-only-Indikatoren** – manuell im Sheet gepflegt, werden als Status-Badges angezeigt.

---

## Letzte Session – 2026-05-17

Initialer Build abgeschlossen, alle drei Tabs (Bands, Zeitplan, Logistik) funktional. Design entspricht Flyer-Inspiration. Mehrere Iterationen:

- Bugs behoben: Zeitplan-Grouping (Tag-Vererbung), Zeitanzeige (gviz Date-Objekte), Render-Inkonsistenz (isPause-Logik)
- Visuelle Anpassungen: Zentrierung Logistik + Zeitplan, Trennlinien-Breite, Tab-Reihenfolge (Bands zuerst), Chevron im Dropdown
- DoD vollständig erfüllt, `npm run build` und `npx biome check` sauber

## Nächste Session

- [ ] Commit + erstes Deployment auf GitHub Pages (`npm run deploy`)
- [ ] Verifikation der Live-URL
