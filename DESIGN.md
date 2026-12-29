# Lohndruckerei Admin-Designsystem

Gemeinsame Gestaltungsregeln für die **Administration (Backend)** aller Shopware-6.7-Plugins der
Lohndruckerei: LieferLotse, Mensura, Auftragsverteilung, Druckdaten-Freigabe, Connectoren und alle
weiteren.

Zweck: Mitarbeiter finden in jedem Plugin dasselbe Aussehen und dieselbe Bedienung vor.

- **Mockup (frühere drei Richtungen, B gilt):** https://claude.ai/artifact/6j95Mxyy6QteW1cdHAixT9
- **Referenz-Umsetzungen:** `sw6-lieferlotse` (eigene Klassen `ld-`), `sw6-mensura` (eigene Klassen `lm-`)

> **Designrichtung: B · Druckbogen** (Petrol, Akzent Magenta, Kategorie-Farben = Druckfarben CMYK),
> entschieden vom Benutzer am 02.12.2026. Die Richtungen A · Hafen und C · Kompass und der Schalter
> „Design A | B | C“ entfallen.
>
> **Seit Vorlage 2.0.0 (Entscheidung des Benutzers, 11.12.2026):** Alle Design-Bausteine tragen ein **gemeinsames
> Präfix `ldd-`** (`ldd-chip`, `ldd-filter`, `--ldd-ok`, `lddDesignClass`, Snippets `ldd-design.*`). In diesem
> Dokument steht `p-` für dieses Präfix. Das erste geladene Plugin richtet Stile, Snippets, Mixins und Bausteine einmal für
> alle ein (`window.ldAdminDesign`, mit Versionsprüfung); jedes Plugin bringt trotzdem seine Kopie mit und läuft allein.
> **Eigene Klassen des Plugins** behalten ihr Plugin-Präfix (`lm-overview`, `ld-supplier-list__content`). Entfallen sind:
> Store `<präfix>Design`, Klasse `--b`, Konfigfeld `adminDesign` sowie die C-Bausteine `p-toolbar`, `p-tiles`, `p-tile`.
> Umstellung eines Plugins: Abschnitt 9b.

> **Seit Vorlage 3.0.0 (Auftrag des Benutzers, 12.12.2026):** Der Arbeitsplatz-Rahmen ist neu (Abschnitt **7.18**): die linke Leiste ist die
> einzige Navigation (Reiter entfallen, Plugins melden `entries`, `counts`, `notices`), die Kopfleiste ist schlank (Ort als Pfad, Suche,
> Glocke), Hinweise stehen im ausblendbaren Streifen, Erklärkarten klappen nach dem ersten Besuch ein, das Benutzermenü sitzt unten in der
> Leiste. Dazu der **Dunkelmodus** (Abschnitt **7.19**): alle Bausteine folgen Shopwares Theme (`data-theme`), kein eigener Schalter.
> Umstellung eines Plugins: Abschnitt 9c.
>
> **Seit 3.0.1:** Bei gemischten Ständen gewinnt die **höchste** Version (`index.js` ersetzt Stile, Snippets und Bausteine der niedrigeren; `workspace.js` ersetzt ein älteres Register).

> **Seit Vorlage 4.2.0 (Stationen-Konzept Fassung 2.1, Stufe 5, §11.4 „Die eine Akte“, E17):** Shopware-Seiten im Arbeitsplatz-Rahmen
> (Abschnitt **7.22**, `registerFramedPage`, zuerst die Bestellansicht als Akte, mit Akten-Fenster für den zweiten Bildschirm), Kacheln der
> Plugins auf den Startseiten mit persönlicher Auswahl und Reihenfolge (**7.23**, `registerHomeTile`) und die Knöpfe Mail (Outlook) und Anrufen
> (Starface) (**7.24**, `ldd-contact`). Rein ergänzend; Umstellung 9e.
> **4.13.1:** Korrektur einer fehlenden Klammer in `design.scss` (Merge-Rest aus 4.11/4.12, brach den Sass-Build). Sonst wie 4.13.0.
> **4.14.0:** Hauptpunkt „Lohndruckerei“ im Shopware-Menü (`mainmenu.js`, `mainMenuEntry`, Abschnitt 7.44) und `ldd-work-list` mit `selection-keys` (Auswahl und Zähler je Position bei gruppierten Karten, 7.41). Nichts fällt weg.
> **4.14.1:** Korrektur: Modul `ld-main` mit `type: 'core'`, sonst verwirft Shopware den Elternpunkt (erste Ebene) und rechnet 1000 auf die Position.
> **4.14.2:** Korrektur A-16: Stationen eines angemeldeten Typs (`registerStationType`) gelten als „bearbeiten“, wenn der Benutzer das `editPrivilege` **des Typs** hat, unabhängig vom Recht des Arbeitsplatzes, in dem die Liste hängt. Fehlt es, steht die Station auf „Nur ansehen“, auch mit `ld_ordo_position:update`. Listen-Stationen unverändert. Nur Anzeige; Schreibrechte prüft weiter der Server.
> **4.20.0 (Benutzer 25.12. „Alles bauen“):** „Verschieben“ (`ldd-move`, `ldd-move-note`, **7.51**) und Weg in Schritten (`ldd-route`, `ldd-choice-list`, **7.52**). Neu; bestehende Aufrufe verhalten sich ohne die neue Prop `move` wie bisher.
> **4.15.0 (Volltest 2 und Begriffe, Entscheidungen des Benutzers 22.12.):** `ldd-empty-state` (7.47), `ldd-view-note` (7.46), Hinweis „Neue Version“ nach Neubau (7.49), Regeln Zählung (7.45), Einrichtung im Rahmen (7.48), neue Wörter (7.40), Menünamen nach Aufgabe (7.44), Startseite „Mein Tag“, Einrichtung ohne Recht mit Hinweiszeile (7.46), Anrede in Kundenmails (7.50). Rein ergänzend.
> **4.16.0 (Benutzer 22.12., alles vor dem Test):** eine Startseite je Person („Mein Tag“), Arbeitsplatz-Startseiten werden Stationen-Übersicht (7.20); `ldd-view-note` mit `subject` („Ein Satz statt leerer Karte“) und Muster „Einrichtung ansehen“ (7.46).
> **4.17.0 (Bitte Ordo):** Gruppenüberschriften in `ldd-widget-grid` (Prop `groups`, 7.34). Ohne `groups` wie bisher.
> **4.18.0 (Zählvertrag E-2, Bitte Ordo):** `registerStationNav({ countsEndpoint })`, Anzeige „zu tun“/Info/unbekannt (7.45). Ohne Endpunkt wie bisher, außer: beim Ansehen sind alle Zahlen grau.
> **Seit Vorlage 4.13.0 (Plan Bedienung/Ablauf, 20.12.):** Regeln für Dialoge **7.42** (A2 Folge nennen, A3 sicher nach außen, A4 nichts doppelt eintippen); `ldd-next-step` mit `outbound`/`consequence`; Station „Verpacken und Versenden“, „Mein Tag“ und „Rückgängig“ in 7.41/7.43. Rein ergänzend.
> **Seit Vorlage 4.12.0 (Koordination Bedienung 5):** `ldd-work-card`, `ldd-work-list` (Karten und Kartenliste, **7.41**) und die Slots `meta`/`notice`/`chips` in `ldd-station-head`. Rein ergänzend.
> **Seit Vorlage 4.11.0 (Testtag 20.12., Datumswähler):** `ldd-date-field` ersetzt `mt-datepicker`/`sw-datepicker` in Plugin-Formularen (deutscher Kalender, **7.39**). Rein ergänzend.
> **Seit Vorlage 4.10.0 (Testtag 20.12., Weiter-Knopf):** `ldd-next-step`, ein Hauptknopf „Weiter an <Station>“ an jeder Station und Akte (**7.38**), auch als Hauptaktion von `ldd-station-actions` (`next`). Rein ergänzend.
> **Seit Vorlage 4.9.0 (Testtag A3, Leiste aufräumen):** Zähler `info` (grau, zählt nicht als Arbeit), rohe Zähler `counts` auch für ausgeblendete Einträge, ruhige Stationen eingeklappt, „Startseite“ nur bei mehreren Arbeitsplätzen, `ldd-station-head` (**7.37**). Rein ergänzend.
> **Seit Vorlage 4.8.0 (Testtag A5, mit Ordo):** `orderTarget`/`registerOrderOpener` (Bestellung immer als Akte) und Knopf `ldd-shopware-order-button` (**7.36**). Rein ergänzend.
> **Seit Vorlage 4.7.0 (Testtag 15.12., A7):** Dringlichkeit je Position `ldd-urgency-chip` und `urgency.js` sowie Ampel im Kopf (**7.35**). Rein ergänzend.
> **Seit Vorlage 4.6.0 (Konzept §11.11, §11.12, Benutzer 14./15.12.2026):** fester **Kopf des Arbeitsplatzes** im Rahmen mit Datum, KW, Uhrzeit,
> Countdown bis Datenschluss (Mensura) und Monatskalender (Ordo) (**7.33**); **Widget-Bausteine** für die Startseite `ldd-widget-grid`, `ldd-widget`,
> `ldd-widget-catalog`, `ldd-widget-settings` (**7.34**, Daten und Speichern in Ordo). Dazu: `ldd-entity-list` blendet Anlegen/Kopieren ohne Recht aus
> (7.29), im Stationen-Modus ist die Überschrift der Stationsname (7.30). Rein ergänzend; Umstellung **9g**.
> **Seit Vorlage 4.5.0 (Welle 5):** gemeinsames Sandbox-Band `registerSandboxBand` (**7.32**), ein gelbes Band je Seite; der Rahmentitel (z. B. „Versand-Arbeitsplatz“) steht nicht mehr vor dem Eintrag in der Kopfleiste. Rein ergänzend.
> **Seit Vorlage 4.4.0 (Korrekturen vor dem Neuaufbau, AD1–AD3, Konzept §11.10, Benutzer 14.12.2026):** gemeinsame Helfer `format.js` und `api.js`
> (**7.26**, eine Erfolgsmeldung je Aktion), Bausteine `ldd-reason-modal` (**7.27**), `ldd-timeline` (**7.28**), `ldd-page`/`ldd-detail-page`/`ldd-entity-list`
> (**7.29**) und das Muster **„Station“**: Stationsleiste `ldd-station-bar`, Aktionsleiste in fester Reihenfolge, Zusatzinfos eingeklappt `ldd-section`
> (**7.30**, **7.31**). Dazu: Leiste ohne Einrichtung für Nicht-Einrichter (7.18), „Öffnen in …“ als ein Menü (7.15). Rein ergänzend; Umstellung **9f**.
> **Seit Vorlage 4.3.0:** Textbausteine im Mail-Knopf, Zwischenablage statt Kürzen, `ldd-token-editor`, Kacheltitel zweizeilig (Abschnitt **7.25**); rein ergänzend.
> **Seit Vorlage 4.1.0:** Hilfemodus (Abschnitt **7.21**, `ldd-help-hint`, `helpMixin`, `user_config` `ld.design.help`); rein ergänzend.
> **Seit Vorlage 4.0.0 (Stationen-Konzept Fassung 2, freigegeben 13.12.2026, Stufe 1):** Die Leiste kann aus den **Ordo-Arbeitsplätzen** gebaut
> werden (Stationen aus allen Plugins in einem Arbeitsplatz), es gibt **Stationstypen** im Browser (`registerStationType`), **Startseiten**
> (Gesamt und je Arbeitsplatz) und den Platz für die **Aktionsleiste**. Ohne Ordo oder ohne eingerichtete Arbeitsplätze bleibt alles wie 3.0.
> Abschnitt **7.20**, Umstellung 9d. 4.0 kommt an einem **Stichtag** in alle Plugins gleichzeitig (A4 b).

---

## 1. Bereitstellung: zentrale Vorlage, Kopie je Plugin

Entschieden am 07.11.2026: **Kein Basis-Plugin.** Dieses Projekt ist die zentrale Quelle für das
„Lohndruckerei“-Backend-Design: Regeln (diese Datei) und gemeinsame Admin-Bausteine (`vorlage/`).
Jedes Plugin bekommt eine **generierte Kopie** und läuft ohne die anderen Plugins.

```
ld-admin-design/
├── DESIGN.md        Regeln (diese Datei)
├── VERSION          Version der Vorlage
├── plugins.conf     Plugins, Präfix, Plugin-Name, angebunden ja/nein
├── sync.sh          überträgt die Vorlage in die Plugins
└── vorlage/         index.js (Store, Mixins, Registrierung), marker.js (+ marker-ui.js, marker.scss,
                     nachgeladen), workspace.js, constants.js, design.scss, component/{design-switch,
                     status,chip,transport-chip,tabs,info-card,tile-board,picker,workplace-jump,workspace-frame,
                     workspace-home,station-actions,order-path,help-hint,page-frame,contact,token-editor,
                     reason-modal,timeline,page,detail-page,entity-list,station-bar,section,sections,
                     workspace-clock,widget,widget-grid,widget-catalog,widget-settings},
                     help.js, contact.js, format.js, api.js, sandbox-band.js, clock.js, widget.js, snippet/
```

- **Ziel im Plugin:** `src/Resources/app/administration/src/ld-admin-design/` – generiert, jede
  Datei trägt den Kopf „GENERIERT … nicht hier ändern“. Einbinden in `main.js`:
  `import './ld-admin-design';` (bringt auch die eigenen Snippets mit).
- **Änderungen nur hier:** in `vorlage/` ändern, `VERSION` erhöhen, committen, dann
  `./sync.sh all --build` (alle angebundenen Plugins + Admin-Build), in jedem Plugin im Shop prüfen
  und dort committen. `./sync.sh all --check` zeigt, welches Plugin veraltet ist.
- **Jedes Update geht an alle angebundenen Plugins**, auch an die ohne Vollbild-Arbeitsplatz
  (z. B. LieferLotse, Mensura, Vectura), selbst wenn sie die neuen Bausteine nicht nutzen. So bleiben alle
  Plugins auf einem Stand (Entscheidung des Benutzers, 02.12.2026).
- **Vor einem Sync die Hauptsitzung des Plugins fragen:** Hauptordner laufen oft auf losgelösten
  Test-Ständen anderer Sitzungen. `sync.sh` überspringt deshalb jedes Plugin, dessen Repo nicht auf
  `main` steht oder Änderungen außerhalb des generierten Ordners und `src/Resources/public` hat (Exit 1).
  Nur nach Freigabe durch die Hauptsitzung mit `--force`. Der Admin-Build läuft nur, wenn mindestens ein
  Plugin übertragen wurde.
- **Platzhalter in der Vorlage:** `__P__` = Plugin-Präfix (`ld`, `lm` …, nur noch für Marker und Arbeitsplatz-Anmeldung),
  `__PLUGIN__` = technischer Plugin-Name, `__KEY__` = Schlüssel für `user_config` und Merkwerte, `__VERSION__` = Vorlagenversion.
  Das Design-Präfix ist fest `ldd`.
- **Fachliches bleibt im Plugin:** Lieferantenstatus, Seitenlayouts (`ld-supplier-list__content`,
  `lm-areas` …) und plugin-eigene Bausteine gehören in das Plugin, nicht in die Vorlage. Was zwei
  Plugins brauchen, wandert in die Vorlage.
- **Anbinden eines Plugins (einmalig, je Plugin abstimmen):** eigenen `design/`-Ordner entfernen,
  `import './ld-admin-design'` statt `import './design'`, Komponenten auf die Vorlage umstellen
  (z. B. `ld-transport-chip` jetzt über Kategorie-Farben), plugin-spezifische Styles ins Plugin
  verschieben, in `plugins.conf` auf `ja` setzen, `./sync.sh <name> --build`, testen. `sync.sh`
  bricht ab, solange der alte Store noch registriert ist.
- In der `CLAUDE.md` jedes angebundenen Plugins steht: „Admin-Design kommt aus
  ~/projekte/sw6-entwicklung-lohndruckerei/ld-admin-design – dort ändern, nicht lokal.“

Damit sich Plugins im Admin nicht gegenseitig überschreiben (Komponenten, Stores, Mixins und Styles
sind in Shopware global), gilt:

| Was | Regel | LieferLotse | Mensura |
|---|---|---|---|
| Plugin-Präfix (eigene Komponenten und Klassen des Plugins) | eigenes Kürzel je Plugin, 2 Buchstaben | `ld-` | `lm-` |
| Design-Präfix (Bausteine, Klassen, CSS-Variablen, Snippets `ldd-design.*`) | gemeinsam, fest | `ldd-` | `ldd-` |
| Mixin | `<präfix>-design` → `<präfix>Design`, `<präfix>DesignClass` | `ld-design` | `lm-design` |
| Snippets | `<präfix>-design.*` | `ld-design.*` | `lm-design.*` |

- **Neue Plugins wählen ein freies Kürzel** und tragen es hier ein. Das Kürzel `ld-` gehört
  LieferLotse und bleibt so (Entscheidung des Benutzers, 02.12.2026: keine Umbenennung auf `ll-`).
- Belegte Kürzel (siehe `plugins.conf`): `ld-` LieferLotse, `lm-` Mensura, `lv-` Vectura, `lo-` Ordo
  (Auftragsworkflow), `lp-` Proba (Druckdaten-Prüfung), `lu-` Opus (Produktion), `lz-` Pecunia (Zahlarten, Zuschläge;
  angebunden 05.12.2026). Vorschlag für weitere:
  `lc-` Connectoren. Das Storefront-Theme (LdTheme) und das Partnerportal brauchen kein Kürzel, solange sie
  keine Administration haben.
- Alle Regeln hängen an `.<präfix>-design` am Wurzelelement der eigenen Seite oder Karte. **Shopware-Klassen (`sw-*`, `mt-*`) werden nicht global überschrieben**,
  sondern nur innerhalb des eigenen Wurzelelements (z. B. leere Zustände in Design B).
- **Modale (`sw-modal`) und andere Teleports** hängen am `body`, also außerhalb der eigenen Seite und des
  Vollbild-Rahmens. Dort fehlen die Tokens, und Chips und Status bleiben ungefärbt. Deshalb an jedes eigene
  Modal `:class="<präfix>DesignClass"` setzen (Mixin `<präfix>-design` in der Komponente, die das Modal öffnet).
- Neues Plugin: Zeile in `plugins.conf` ergänzen und `./sync.sh <name>` ausführen – nicht von
  Hand kopieren.

## 2. Grundsätze

1. **Shopware zuerst.** Buttons, Links, Formularfelder, Fokus, Modals, Smart-Bar und Datenraster
   bleiben Meteor-Standard (`mt-*`, `sw-*`), Primäraktionen blau
   (`--color-interaction-primary-default`). Eigene Farben zeigen nur Zugehörigkeit und Bedeutung.
2. **Markenfarbe = Lohndruckerei.** Modulfarbe, Kopfkarte, aktiver Reiter, Icon-Kacheln.
3. **Kategorie-Farben sind fest.** Eine Kategorie (z. B. Übertragungsweg) hat in allen Plugins
   dieselbe Farbe.
4. **Status nie nur über Farbe.** Immer Wort + Icon.
5. **Jeder leere Bereich erklärt sich selbst.** Icon, ein Satz, ein Button.
6. **Jedes Feld hat Hilfe.** Hilfetext mit Praxisbeispiel; Erklärkarten bei komplexen Bereichen.
7. **Rechte sichtbar machen.** Was der Benutzer nicht darf, wird ausgeblendet oder deaktiviert mit
   Tooltip „Keine Berechtigung …“ – nie eine Fehlermeldung nach dem Klick.

## 3. Farb-Tokens

Alle Tokens als CSS-Variablen am Wurzelelement, Namen mit dem gemeinsamen Präfix (hier `--p-`
geschrieben, tatsächlich `--ldd-`).

### Marke und Akzent

| Token | Wert | Verwendung |
|---|---|---|
| `--p-brand` | `#0B6E79` Petrol | Flächen, Balken, aktiver Reiter (Linie), Schalter |
| `--p-brand-ink` | `#0B6E79` | Text und Icons in Markenfarbe (lesbar auf Weiß) |
| `--p-accent` | `#E5007E` Magenta | sparsam: aktive Kennzahl, Hervorhebung |
| Modulfarbe (`color` in `Module.register`) | `#0B6E79` | fest |

Getönte Flächen werden aus der Markenfarbe gemischt, nicht als eigener Wert gepflegt:
`color-mix(in srgb, var(--p-brand) 14%, transparent)`.

### Kategorie-Farben (c1–c4)

Vier Farben für Kategorien wie Übertragungswege, Bereiche oder Produktgruppen: die Druckfarben (CMYK).

| Token | Wert |
|---|---|
| `--p-c1` | `#009FE3` Cyan |
| `--p-c2` | `#E5007E` Magenta |
| `--p-c3` | `#E0A800` Gelb |
| `--p-c4` | `#2B2B33` Key |

Feste Zuordnung **Übertragungswege** (in allen Plugins gleich):

| Übertragungsweg | Farbe | Icon |
|---|---|---|
| E-Mail | c1 (Cyan) | `regular-envelope` |
| FTP, SFTP | c2 (Magenta) | `regular-server`, `regular-lock` |
| B2B-Portal / manuell | c3 (Gelb) | `regular-globe` |
| REST-API, SOAP, Webhook | c4 (Key) | `regular-code`, `regular-code`, `regular-plug` |

Feste Zuordnung **Versanddienstleister (Carrier)** (in allen Plugins gleich, laut Vectura-KONZEPT 8):

| Carrier | Farbe |
|---|---|
| GLS | c1 (Cyan) |
| DPD | c2 (Magenta) |
| DHL | c3 (Gelb) |
| UPS | c4 (Key) |
| Deutsche Post (`post`) | c3 (Gelb), wie DHL |

Icon für Carrier und Versand allgemein: `regular-truck`. Weitere Carrier bekommen zuerst hier eine Farbe.
Es bleibt bei den vier Druckfarben, eine fünfte Kategorie-Farbe gibt es nicht. Deutsche Post und DHL gehören zu einem
Konzern und sind beide gelb; der Chip unterscheidet sie über die Bezeichnung („Post“ bzw. „DHL“). Ein unbekannter
Carrier fällt nicht stillschweigend auf c4 zurück, sondern bekommt den neutralen Chip (`color="neutral"`, 7.3), bis er
hier eingetragen ist.

Gelb (`#E0A800`) nie als Textfarbe auf Weiß: Text in getönten Chips wird mit Dunkel gemischt
(`color-mix(in srgb, var(--p-c3) 72%, #1c1c1c)`).

### Status

| Status | Schlüssel | Text | Hintergrund | Punkt | Icon |
|---|---|---|---|---|---|
| Aktiv / OK / Verbunden | `ok` | `#14802E` | `#E1FFE0` | `#36D046` | `regular-checkmark-s` |
| Warnung / Prüfen / Unvollständig | `warn` | `#975A00` | `#FFF3E3` | `#FBAF18` | `regular-exclamation-triangle` |
| Fehler | `err` | `#C20017` | `#FFF2F0` | `#E2262A` | `regular-times-circle` |
| Inaktiv / Aus | `off` | `#696A6E` | `#EEF0F4` | Grau (`text-tertiary`) | `regular-ban` |

Als Tokens `--p-ok`, `--p-ok-bg`, `--p-warn`, … am Wurzelelement `.p-design`. Sie entsprechen den
Meteor-Statusfarben; wer Meteor-Tokens direkt nutzen möchte, nimmt
`--color-text-positive-default` / `--color-background-positive-default` usw. (`attention`,
`critical`).

### Neutrale Farben: nur Meteor-Tokens

| Zweck | Meteor-Token | Rückfallwert |
|---|---|---|
| Text | `--color-text-primary-default` | `#1C1C1C` |
| Text schwächer | `--color-text-secondary-default` | `#52667A` |
| Text Hinweis | `--color-text-tertiary-default` | `#8A97A6` |
| Rahmen | `--color-border-primary-default` | `#D1D9E0` |
| Fläche (Karte) | `--color-elevation-surface-raised` | `#FFFFFF` |
| Fläche vertieft | `--color-background-tertiary-default` | `#F0F2F5` |

`--color-elevation-surface-sunken` gibt es in Shopware 6.7.2 **nicht**; LieferLotse nutzt es mit
Rückfallwert. Neue Plugins nehmen `--color-background-tertiary-default`.

## 4. Typografie

Schrift ist die Admin-Schrift (Inter, über Meteor). Keine eigenen Schriften.

| Element | Größe | Gewicht | Hinweis |
|---|---|---|---|
| Titel der Kopfkarte | 18 px | 600 | |
| Kartentitel | Meteor-Standard (`mt-card` `title`) | | |
| Fließtext, Reiter | 14 px | 400 / 500, aktiv 600 | |
| Meta-Zeile (Nummer, Ort …) | 13 px | 400 | `text-secondary` |
| Chips, Status, Hinweise | 12 px | 600 | |
| Gruppenüberschrift (vertikale Navigation) | 11 px | 600 | Großbuchstaben, Sperrung `.08em`, `text-tertiary` |
| Kennzahl | 22 px (Kachel) / 16 px (Kopfkarte) | 700 / 600 | `font-variant-numeric: tabular-nums` |

Zahlen in Tabellen und Kennzahlen immer mit `tabular-nums`. Beträge netto, mit Währung, rechtsbündig.

## 5. Abstände, Radien, Rahmen

- **Raster 4 px.** Übliche Werte: 4, 8, 12, 16, 20, 24.
- Seiteninhalt: 24 px Rand links/rechts für eigene Elemente (Filter, Kennzahlen, Kacheln) über
  randlosen Listen.
- Karten- und Kachel-Innenabstand 16 px (Kopfkarte 16 × 20 px); Abstand zwischen Karten 24 px,
  zwischen Kacheln 12–14 px.
- Radien: Karten/Kacheln 8 px, Icon-Kachel 8 px (groß 10 px), Schalter 6 px, Chips 3–5 px,
  Status-Pill und Filter 99 px.
- Rahmen 1 px `border-primary`; Hervorhebung über Markenfarbe, nicht über Schatten
  (Ausnahme: aktive Kennzahl, 2 px Akzent-Schein).

## 6. Icons (Meteor Icon Kit)

Nur Icons aus dem Meteor Icon Kit: `<mt-icon name="regular-…" size="16px" />`. Alle unten
genannten Namen sind in Shopware 6.7.2 vorhanden (geprüft am 07.11.2026).

**Größen:** 16 px in Reitern und Kartentiteln · 12 px in Chips · 11 px in Status · 18–24 px in
Icon-Kacheln · 32 px in leeren Zuständen.

| Begriff | Icon | Begriff | Icon |
|---|---|---|---|
| Lieferant | `regular-truck` | Schnittstellen | `regular-plug` |
| Stammdaten | `regular-file-text` | E-Mail | `regular-envelope` |
| Adresse | `regular-map-marker` | FTP | `regular-server` |
| Abholadresse / Lager | `regular-warehouse` | SFTP | `regular-lock` |
| Ansprechpartner | `regular-user` / `regular-users` | REST-API / SOAP | `regular-code` |
| Website | `regular-globe` | Webhook | `regular-plug` |
| B2B-Portal / Shop | `regular-storefront` | Austausch (REST) | `regular-exchange-s` |
| Produkte | `regular-products` | Bestellung senden | `regular-paper-plane` |
| Sendungsverfolgung | `regular-history` | Versandbestätigung empfangen | `regular-cloud-download` |
| Ordner / Austausch | `regular-folder-open` | Druckdaten senden | `regular-file-export` |
| Eingang / Ausgang | `regular-inbox` / `regular-upload` | Archiv | `regular-archive` |
| Zugangsdaten | `regular-key` | Verschlüsselt | `regular-shield` |
| Verbindung testen | `regular-play` | Läuft / Abrufen | `regular-sync` |
| Übersicht / Dashboard | `regular-dashboard` | Kennzahlen | `regular-chart-line` |
| Kalkulation / Preise | `regular-euro` | Druck | `regular-printer` |
| Bereiche, Ebenen | `regular-layer-group` | Format / Zuschnitt | `regular-crop` |
| Kacheln / Liste | `regular-view-grid` / `regular-list` | Filter / Suche | `regular-filter` / `regular-search` |
| Hilfe | `regular-question-circle` | Tipp | `regular-lightbulb` |
| Info | `regular-info-circle` | Einstellungen | `regular-cog` |
| Aktionsmenü | `regular-ellipsis-h-s` | Hinzufügen | `regular-plus-circle` |
| Optionen / Regler | `regular-sliders-v` | Shop / Verkauf | `regular-shopping-bag` |
| Kopieren / Übernehmen | `regular-copy` | Löschen / Entfernen | `regular-trash` |
| Bevorzugt / Bestseller | `regular-star` | Im Shop ansehen (extern) | `regular-external-link` |
| Auf- / Zuklappen | `regular-chevron-up-s` / `regular-chevron-down-s` | Auftrag / Leitstand / Arbeitsplatz | `regular-clipboard` |

Nicht vorhanden (nicht verwenden): `regular-calculator`, `regular-euro-sign`, `regular-print`,
`regular-palette`, `regular-grid`, `regular-tasks`. `regular-flow` ist für den Shopware Flow Builder
belegt und nicht für eigene Module gedacht. Vor neuen Icons im Container prüfen:
`ls vendor/shopware/administration/Resources/app/administration/node_modules/@shopware-ag/meteor-icon-kit/icons/regular`.

## 7. Bausteine

Jeder Baustein: Zweck, Aufbau, Aussehen. Komponentennamen mit dem Design-Präfix (`p-` = `ldd-`).

### 7.1 Schalter „Markieren“ `p-design-switch`
In der Smart-Bar (`#smart-bar-actions`, vor „Speichern“) ein Knopf „Markieren“ für die
Plugin-Markierung (7.11). Früher Schalter „Design A | B | C“; der Name bleibt, damit vorhandene Seiten
ihn behalten. Kein Laden oder Speichern in `system_config` oder `user_config` mehr.

### 7.2 Status `p-status`
Props `state` (`ok`/`warn`/`err`/`off`) und `label` (Snippet, nie fest verdrahtet).
Pill mit Icon und Wort, Farben aus Abschnitt 3 (Status).

### 7.3 Chip `p-chip` (Kategorie) und `p-transport-chip` (Übertragungsweg)
`<p-chip label="…" color="c1|c2|c3|c4" icon="regular-…" />` setzt `--p-t` auf die
Kategorie-Farbe; Icon 12 px + Bezeichnung. Mehrere Chips mit 4 px Abstand.
`<p-transport-chip transport="email" />` nimmt Farbe, Icon und Bezeichnung fest aus der Vorlage.
Getönt (13 %), 3 px Farbbalken links, Text dunkel gemischt.
**Merkmal ohne Kategorie** (z. B. Ersatzsendung „Ersatz für 4711“, Kopie, Nachdruck): `color="neutral"`
(Grau `#52667A`, Token `--p-neutral`), immer mit Icon und `title` als Erklärung. Keine Kategorie-Farbe
zweckentfremden und keinen Status nehmen: ein Merkmal ist weder Kategorie noch Zustand.

### 7.4 Reiter / Navigation `p-tabs`
`items: [{ name, label, icon, count?, urgent?, urgentLabel?, warn?, warnText?, group? }]`, Event `select`.
`urgent` zeigt eine zweite Zahl hinter dem Zähler („12 · 3 dringend“, Wort aus `urgentLabel` oder
Standard „dringend“), `warn` + `warnText` das Warn-Icon mit Tooltip (z. B. „Kundenservice-Fall offen“).
Horizontale Reiter mit Icon, Zähler-Pill und Warn-Icon; brechen um statt zu scrollen;
aktiv = Linie in `--p-brand`, Text `--p-brand-ink`. Die vertikale Variante (früher Richtung C) ist seit
Vorlage 1.5.0 entfernt (Props `vertical`, `groups`).

Mehr als etwa 6 gleichartige Einträge (z. B. Stationen): Wechsler `p-picker` (7.14) statt Reiter.

Reiter mit eigenen Routen (`ld.supplier.detail.base`, `.addresses`, …), damit Links direkt auf
einen Reiter zeigen. Zähler zeigen die Anzahl der Einträge; Warnung, wenn etwas Pflichtiges fehlt
(z. B. „Kein Bestellweg“).

**Admin-Menü:** Große Plugins erhalten einen eigenen Hauptmenüpunkt (`type: 'core'`, siehe
Mensura) mit Unterpunkten je Bereich; kleine Plugins hängen sich unter den passenden
Shopware-Bereich (LieferLotse unter Kataloge). Modulfarbe immer `#0B6E79`.

### 7.5 Kopfkarte `p-header` (Detailseiten)
Oben auf jeder Detailseite, unter der Smart-Bar:
Icon-Kachel 48 px · Titel (18 px) + Status · Meta-Zeile (Nummer, Ort, Kundennummer …) ·
rechts Chips oder Kennzahlen (`__stats`, Warnwert in `--p-warn`).
Mit 4 px Markenbalken oben.

### 7.6 Icon-Kachel `p-sicon`
34 × 34 px (groß 48 px), Radius 8 px, getönte Markenfarbe, Icon in `--p-brand-ink`.
Inaktiv: `--p-off-bg`, Icon grau. Am Namen in Listen (`p-namecell`: Kachel + fetter Link + kleine
zweite Zeile), in Kacheln und in der Kopfkarte.

### 7.7 Listen, Filter, Kennzahlen, Kacheln
Die Liste selbst ist `sw-entity-listing` (randlos, Shopware-Standard). Darüber Filterchips
(`p-filters` / `p-filter`): Pill mit Zahl, aktiv getönt in Markenfarbe.
Typisch: „Alle 24 · Aktiv 20 · Ohne Bestellweg 3 · Inaktiv 1“.

Aus der früheren Richtung C stehen Werkzeugleiste (`p-toolbar`) und Kachelansicht (`p-tiles`) noch in der
Vorlage, weil Plugins sie nutzen. Seit 2.0.0 entfernt. Kennzahl-Kacheln
(`p-kpis`), Umschalter (`p-seg`) und Seitennavigation (`p-split`) nutzte kein Plugin mehr; Vorlage 1.5.0
hat sie entfernt. Für eine Übersicht als Kacheln gilt `p-tile-board` (7.13).

Spalten: Name (mit Icon-Kachel) zuerst, Status als Baustein, Kategorien als Chips, Zahlen rechts.
Inaktive Einträge bleiben sichtbar.

### 7.8 Leere Zustände
`sw-empty-state` (bzw. `mt-empty-state`) mit Icon 32 px, Titel „Noch keine …“, **ein** Satz, was
hierher gehört, und **ein** Button für die erste Aktion. Das Icon ist in Markenfarbe
(nur innerhalb des eigenen Wurzelelements überschrieben). Optional Schrittfolge (gestrichelte
Kästchen 1 → 2 → 3, `p-empty-steps` / `p-empty-step`) für Bereiche, die eine Einrichtung brauchen.

Beispiel: „Noch keine Schnittstelle · Lege fest, wie Bestellungen zu diesem Lieferanten kommen,
z. B. per E-Mail oder SFTP. · [Schnittstelle hinzufügen]“.

### 7.9 Hilfetexte und Erklärungen
- **Jedes Feld:** `help-text` (Fragezeichen) mit einem Satz Erklärung **und Praxisbeispiel**
  („z. B. bestellung@lieferant.de“). Pflichtangaben über `required`, nicht im Text.
- **Prüfen:** `./hilfetexte.py` (in diesem Projekt) listet alle Felder mit Beschriftung ohne
  `help-text` in allen angebundenen Plugins (`--summe` nur Anzahl, `--streng` Exit 1 für CI). Felder,
  die kein `help-text` kennen (z. B. `sw-media-field`), bekommen `<sw-help-text>` im `#label`-Slot.
  Bewusste Ausnahme: Kommentar `hilfetext: nein` direkt vor dem Feld.
- **Unter dem Feld (`hint`):** Format- oder Folgehinweise („Wird an jede Bestellung angehängt“).
- **Ganze Bereiche:** `mt-banner variant="info"` oben im Reiter, schließbar, mit Icon
  `regular-lightbulb` oder `regular-info-circle`.
- **Warnung beim Speichern:** `mt-banner variant="attention"` bzw. Benachrichtigung, die sagt,
  was fehlt und wo („Kein aktiver Bestellweg – Reiter Schnittstellen“).
- **Fehlertexte** sagen, was los ist und was zu tun ist:
  „HTTP 401: API-Schlüssel abgelaufen. Neuen Schlüssel im Portal erzeugen und hier eintragen.“
- **Anrede: du, wie Shopware selbst** (Entscheidung des Benutzers, 08.12.2026). „du“, „dein“, „dir“ werden
  kleingeschrieben; kein „Sie“, kein „Ihr“, auch nicht gemischt auf einer Seite. Wo es ohne Anrede geht, ohne:
  Buttons und Hinweise im Infinitiv („Neuen Schlüssel erzeugen“).
  - Richtig: „Du hast noch keine Lieferanten angelegt. Lege den ersten an, damit Bestellungen weitergeleitet werden.“
  - Falsch: „Sie haben noch keine Lieferanten angelegt.“ bzw. „Bitte wählen Sie eine Station.“
  - en-GB bleibt neutral „you“. Bestehende Plugins stellen ihre de-DE-Snippets nach und nach um, mit der nächsten
    ohnehin anstehenden Änderung, ohne eigenen Build nur dafür.
- Buttons sagen, was passiert: „Verbindung testen“, „Schnittstelle hinzufügen“ – nicht „OK“.
- Assistenten (Wizard) für mehrstufige Einrichtungen in `sw-modal` mit Schrittanzeige.

### 7.10 Aktionsmenü
`sw-context-button` mit `sw-context-menu-item`: Bearbeiten zuerst, dann typische Aktionen,
Trennlinie, „Löschen“ (`variant="danger"`) zuletzt; Löschen fragt per `sw-modal` nach und nennt,
was mitgelöscht wird.

### 7.11 Plugin-Markierung (Testmodus)
Zeigt beim Testen, wo die Lohndruckerei-Plugins im Admin stecken und wo Hilfetexte fehlen.
Eingeführt am 18.11.2026 (Vorlage 1.1.0), `vorlage/marker.js`. Seit Vorlage 1.5.0 trägt jede Admin-Seite nur
den kleinen Anmeldeteil (Tastenkürzel, gespeicherte Wahl); Scan, Legende und Stile (`marker-ui.js`,
`marker.scss`) lädt erst das Einschalten nach, einmal für alle Plugins.

- **Einschalten:** `Alt+Umschalt+M` überall im Admin oder „Markieren“ in der Smart-Bar (7.1).
  **Nur Administratoren** sehen den Schalter „Markieren“ und die Legende („Testmodus“); für Arbeitsplatz-Benutzer gibt es sie nicht,
  auch nicht per Tastenkürzel oder gespeicherter Wahl. Gilt für **alle** Plugins zugleich, gespeichert je Browser (`localStorage` `ld-admin-marker`),
  Standard aus. Kein Recht nötig, ändert keine Daten.
- **Plugin-Bereiche:** Jedes oberste Element mit Präfix-Klasse (eigene Seiten, Karten, Erweiterungen in
  Shopware-Seiten wie der Produkt-Reiter „Mensura“) bekommt einen Rahmen und ein Namensschild oben
  rechts. Menüpunkte und Reiter, deren Link den Modulnamen enthält (`ld-mensura` → „mensura“), bekommen
  einen Farbbalken links. Voraussetzung: Erweiterungen in Shopware-Seiten haben ein Wurzelelement mit
  Klasse im **Plugin-Präfix** (z. B. `lm-product-tab`); `ldd-design` allein genügt nicht, es gehört allen Plugins.
- **Hilfetext fehlt:** Felder (`mt-*`/`sw-*`-Feld mit Beschriftung) innerhalb eines Plugin-Bereichs ohne
  `help-text` werden rot gestrichelt umrandet, die Beschriftung bekommt „⚠ Hilfetext fehlt“. Felder ohne
  Beschriftung (z. B. in Tabellenzeilen) zählen nicht. Die Legende unten rechts zählt sie; „Nächstes“
  springt zum nächsten Feld.
- **Farben je Plugin** (nur Markierung, nicht für die Oberfläche verwenden; Rot bleibt „Hilfetext fehlt“):

  | Präfix | Plugin | Farbe |
  |---|---|---|
  | `ld-` | LieferLotse | `#0F9D8F` |
  | `lm-` | Mensura | `#0870FF` |
  | `lv-` | Vectura | `#D97706` |
  | `lo-` | Ordo | `#633BC6` |
  | `lp-` | Proba | `#E5007E` |
  | `lu-` | Opus | `#2B2B33` |
  | `lz-` | Pecunia | `#65A30D` |
  | – | Hilfetext fehlt | `#E2262A` gestrichelt |

  Neues Plugin: Farbe in `vorlage/constants.js` (`MARKER_COLORS`) und hier ergänzen.
- Technik: Der erste geladene Plugin-Stand richtet `window.ldAdminMarker` ein, alle anderen melden sich
  an. Markiert wird über `data-ld-marker-*`-Attribute (einmal je Sekunde neu ermittelt, nur wenn
  eingeschaltet); Shopware-Klassen werden nicht verändert.

### 7.12 Vollbild-Arbeitsplatz (eigene Route ohne Shopware-Menü)
> **Ab 3.0 gilt für Rahmen, Leiste, Kopfleiste und Hinweise Abschnitt 7.18**; die Beschreibung der Kopfleiste mit Reitern und die der linken Leiste „Arbeitsplätze“ unten sind der Stand 2.x. Guard, Startziel, „Nur ansehen“ und Props `route`, `title`, `heading`, `info`, `file-title` gelten unverändert.

Für Arbeitsplätze, die ohne Admin-Menü laufen, auch in einem eigenen Fenster (Ordo `/ordo/:area`,
Proba `/proba/:area`, Opus). Seit Vorlage 1.2.0 ein gemeinsamer Baustein (Entscheidung Proba Q13,
01.12.2026): Rahmen `p-workspace-frame`, Erklärkarte `p-info-card` und `ld-admin-design/workspace.js`
(Routen, Workspace-Guard, eigenes Fenster). Fachliches wie Warteschlange, Filter, Aktionen und Akte
bleibt im Plugin.

**Rahmen `p-workspace-frame`:** Kopfleiste (sticky, 4 px Markenbalken `--p-brand` oben) mit Icon und
Titel, Reitern der Bereiche (`p-tabs`, Zähler und Warnung je Bereich nach 7.4), Benutzername und den Knöpfen „In eigenem Fenster öffnen“,
„Zurück zur Administration“ (nur wer mehr als Arbeitsplätze darf) und „Abmelden“. Darunter ein
eigener Scroll-Bereich mit Überschrift und Erklärkarte des Bereichs, dann der Inhalt (Slot).
Ist eine Akte offen (`file-title`), zeigt er „Zurück“ und deren Überschrift.

**Linke Leiste „Arbeitsplätze“ (seit 2.2.0, Wunsch des Benutzers 12.12.):** Jeder Mitarbeiter kann jeden Arbeitsplatz
bedienen, für den er das Recht hat, und eine Urlaubsvertretung übernimmt den Arbeitsplatz eines anderen einfach über die
Rolle. Dafür zeigt der Rahmen ab zwei erlaubten Arbeitsplätzen links eine Leiste mit **allen** Arbeitsplätzen des Benutzers
(Reihenfolge `order`): Icon, Name, optional Zähler (Pille, bei Warnung getönt). Der aktive ist hervorgehoben; oben bleiben
nur die Bereiche des aktiven Arbeitsplatzes als Reiter. Sie ersetzt den früheren Umschalter in der Kopfleiste. Unter 1000 px
ist sie auf Icons eingeklappt (Knopf unten schaltet um), unter 700 px ein Menü hinter dem Knopf links in der Kopfleiste.
Mit einem einzigen erlaubten Arbeitsplatz gibt es keine Leiste.
- **Zähler:** `registerWorkspace({ count: () => Promise<{ count, warn? }> })`, z. B. Anzahl offener Einträge dieses Arbeitsplatzes.
  Eine leichte Abfrage (nur Gesamtzahl, `limit: 1`); sie läuft beim Öffnen und danach alle 60 s. Ohne `count` kein Zähler.
- **Startziel:** der **zuletzt benutzte Arbeitsplatz** des Benutzers (je Benutzer im Browser gemerkt), sonst die Regel unten
  (Fach-Arbeitsplatz vor Ordo). So landet eine Urlaubsvertretung im übernommenen Arbeitsplatz.
- **Nur ansehen (seit 2.3.0, Wunsch des Benutzers 12.12.):** Jeder Mitarbeiter bearbeitet seinen Arbeitsplatz und darf die anderen
  ansehen (Recht `<plugin>.viewer`), z. B. die Produktion den Zahlungsstand, ohne etwas freizugeben. `registerWorkspace` nimmt
  dafür `editPrivilege` (z. B. `ld_opus.editor`). Hat der Benutzer nur `privilege`, zeigt der Rahmen den Chip „Nur ansehen“ (Auge),
  die Leiste ein Auge am Eintrag; das Startziel ist nie ein reiner Ansehen-Arbeitsplatz, solange es einen zum Bearbeiten gibt. Der
  Guard zählt reine Ansehen-Rechte weiter als Arbeitsplatz-Benutzer. **Das Plugin blendet dann alle Aktionen aus** (Knöpfe, Scan-Aktionen,
  Dialoge, Menüeinträge), nicht nur deaktiviert und nicht erst vom Server mit 403 abgelehnt. Lesen, Suchen, Akte öffnen und
  eingeschobene Seitenleisten (7.17) bleiben. Abfrage in Komponenten im Rahmen: `inject: ['lddWorkspace']`, dann
  `v-if="lddWorkspace.canEdit"`; außerhalb des Rahmens `window.ldAdminWorkspaces.canEdit('<route>')`.
  Der Server prüft die Rechte unabhängig davon weiter.
- Wer welchen Arbeitsplatz darf, regeln allein die Rollen (Rechte `<plugin>.viewer` usw.); die Leiste zeigt nur, was erlaubt ist.

| Prop | Bedeutung |
|---|---|
| `route` | Routenname des Arbeitsplatzes (wie bei `registerWorkspace`) |
| `title`, `icon` | Titel und Icon in der Kopfleiste (Icon Standard `regular-clipboard`) |
| `areas`, `active` | Reiter `[{ name, label, icon, count?, warn?, warnText? }]`, aktiver Bereich; Event `select` |
| `heading`, `info` | Überschrift und Erklärtext des aktiven Bereichs |
| `file-title`, `back-label` | offene Akte; Event `close-file` |
| `admin-route` | Ziel „Zurück zur Administration“ (Standard aus `registerWorkspace`) |
| `design-switch` | Knopf „Markieren“ in der Kopfleiste (Standard an) |

Slots: Standard (Inhalt), `brand` (ersetzt Icon + Titel), `tabs` (ersetzt die Reiter, z. B. Stationen),
`actions` (plugin-eigene Bedienelemente rechts, z. B. Suche oder ein `p-chip` als Hinweis
„Testmodus“ bzw. Kundenservice-Zähler), `heading-actions` (neben der Überschrift). Zähler mit zweiter
Zahl und Warnung je Bereich über `areas` (siehe `p-tabs`, 7.4).
Ein Klick auf Icon und Titel führt zur Startseite des Arbeitsplatzes. Beim Wechsel von Bereich oder Akte
springt der Scroll-Bereich nach oben. Unter 1000 px ist die Kopfleiste nicht
sticky; oben stehen Titel und Knöpfe, darunter die Reiter in einer Zeile, waagerecht scrollbar – bewusste
Ausnahme von 7.4 („umbrechen“), nur im Rahmen, entschieden am 01.12.2026. Unter 600 px (Handy) zusätzlich
kompakter; „In eigenem Fenster öffnen“, „Markieren“ und Benutzername entfallen dort. Meteor-Karten im Rahmen bekommen `min-width: 0`, damit sie in schmalen
Spalten nicht über den Rand laufen.

**Einbinden im Plugin** (Beispiel Proba):
```js
import { registerWorkspace, workspaceRoutes } from '../../ld-admin-design/workspace';

Shopware.Module.register('ld-proba', {
    // …
    routes: {
        index: { … },
        ...workspaceRoutes({ component: 'lp-workspace-page', path: '/proba', privilege: 'ld_proba.viewer' }),
    },
});

registerWorkspace({
    route: 'ld.proba.workspace',          // aus workspaceRoutes: <modul>.workspace
    fileRoute: 'ld.proba.workspaceFile',  // Akte: <pfad>/:area/akte/:id, Prop fileId
    privilege: 'ld_proba.viewer',
    privilegePrefix: 'ld_proba.',
    allowedForeign: [],                   // fremde Rechte, die Arbeitsplatz-Benutzer zusätzlich haben dürfen,
                                          // Schlüssel oder Präfix: ['ld_mensura.viewer'], ['ld_mensura.*']
    routes: [],                           // weitere eigene Vollbild-Routen (z. B. Einrichtung), bleiben offen
    title: 'ld-proba.workspace.title',    // Snippet-Schlüssel
    icon: 'regular-file-text',
    adminRoute: 'ld.proba.index',
    order: 20,                            // Reihenfolge in der linken Leiste und als Ziel des Guards
});
```
`workspaceRoutes` nimmt optional `name`, `fileName` und `fileProp` (Ordo: `fileName: 'workspaceOrder'`,
`fileProp: 'ordoOrderId'`). `openWorkspaceWindow(route, params)` öffnet das eigene Fenster (fester
Name je Arbeitsplatz, kein zweites Fenster); im eigenen Fenster entfällt der Knopf.

**Workspace-Guard (gemeinsam):** Der erste geladene Plugin-Stand richtet `window.ldAdminWorkspaces`
ein, alle angemeldeten Arbeitsplätze teilen einen Guard. Ein Benutzer gilt als Arbeitsplatz-Benutzer,
wenn er kein Admin ist und alle seine Rechte-Schlüssel (ohne `:`, also keine Entity-Rechte) zu den
Rechte-Präfixen der angemeldeten Arbeitsplätze oder deren `allowedForeign` gehören. Dann leitet jede
andere Admin-Route auf seinen ersten erlaubten Arbeitsplatz (`order`), auch Shopwares Seite „Keine
Berechtigung“. Die eigenen Routen, Anmeldung und Sperrbildschirm bleiben offen. Weil Shopware nach der
Anmeldung aufs Dashboard leitet, bevor Benutzer und Rechte geladen sind, prüft der Guard nach jedem
Seitenwechsel und jeder Änderung der Sitzung noch einige Male nach (bis 2,5 s). Das Startziel ist der zuletzt benutzte, sonst der erste erlaubte **Fach-Arbeitsplatz** (nach `order`); Übersichts-Arbeitsplätze (`overview: true`, Vorgabe
für Ordo) nur, wenn es keinen gibt, also für Leitstand und Kundenservice. Weitere erlaubte Arbeitsplätze erreicht er über die linke Leiste. Das ist nur Bedienführung; die Daten schützt der Server über die Rechte. Der Guard prüft
nach der Anmeldung erneut, weil die Rechte erst mit dem Benutzer kommen.

**Muster: Zugang zu einer fremden Ansicht (Vectura-Versand, Bestellansicht).** Soll ein Arbeitsplatz-Benutzer eine Seite
außerhalb seines Plugins sehen (z. B. `sw.order.detail`), ändert das Plugin nie `workspace.js`, sondern:
1. trägt das nötige fremde Recht in `allowedForeign` ein (`['order.viewer']`), sonst leitet der Guard weg;
2. nimmt die Route in `routes` auf, damit sie offen bleibt;
3. der Benutzer braucht in der Rolle Shopwares Recht `<entity>.viewer` (hier `order.viewer`), sonst lädt die Seite
   ohne Daten. Das Recht gehört in die Rollenbeschreibung des Plugins.
Der Guard ist nur Bedienführung; ohne das Rollenrecht liefert der Server nichts aus. Vorbild: Vectura (36a5cfa).


- **Eigener Scroll-Bereich ist Pflicht.** Shopware setzt `body, #app { height: 100%; overflow: hidden }`,
  denn im normalen Admin scrollt `sw-page`. Eine `coreRoute` hat das nicht. Mit nur `min-height: 100vh`
  wird der Inhalt abgeschnitten und lässt sich nicht scrollen. Das Wurzelelement deshalb so anlegen:
  ```scss
  .p-workspace-frame {
      height: 100vh;
      overflow-y: auto;
  }
  ```
- Kopfleiste `position: sticky; top: 0` innerhalb dieses Scroll-Bereichs, unter 1000 px `static`.
  `p-workspace-frame` bringt das alles mit.
- Prüfen: lange Warteschlange bis zum Ende scrollen, in jedem Bereich und bei schmalem Fenster
  (unter 1000 px) ohne waagerechte Scrollleiste. Guard mit echtem Login eines reinen
  Arbeitsplatz-Benutzers (Weiterleitung, „Zurück zur Administration“ ausgeblendet). Nach einem Build
  den Tab wirklich neu laden; ein Wechsel per Hash lädt das neue Bundle nicht.
- Shop-Name im Hauptmenü: `sw-admin-menu.loadShopName()` fragt `core.basicInformation` ab; ohne
  `system_config:read` antwortet die API mit 403 und Shopware zeigt „Fehlende Berechtigungen“ (z. B. für
  Arbeitsplatz-Benutzer auf dem Weg vom Dashboard zum Arbeitsplatz). Seit Vorlage 1.2.2 überschreibt
  `index.js` die Methode einmal für alle Plugins: ohne das Recht gleich Shopwares Rückfallwert „Shopware“,
  keine Abfrage. `system_config:read` dafür nicht vergeben, es macht die ganze Systemkonfiguration lesbar.
- Tab-Titel: Shopwares `metaInfo()` setzt nur `document.title` und stellt beim Verlassen nichts zurück; Seiten
  ohne eigenes `metaInfo` (z. B. Mensura-Übersicht) behielten sonst „Datenprüfung“ o. Ä. Seit Vorlage 1.4.2 merkt
  sich das Mixin `p-page-title` den Titel vor der Seite und setzt ihn beim Verlassen zurück, sofern er noch der
  eigene ist. `p-workspace-frame` nutzt es; **jede Modulseite mit `metaInfo`** bindet es ebenfalls ein:
  `mixins: [Shopware.Mixin.getByName('p-page-title')]`.

### 7.13 Kachelübersicht mit Durchlaufbalken `p-tile-board`
Startseite eines Bereichs mit vielen gleichartigen Arbeitsplätzen (z. B. Stationen in Opus), wenn die Frage
„Wo staut es sich, läuft alles?“ auf einen Blick beantwortet sein soll. Entscheidung des Benutzers vom
04.12.2026 (Variante „Kacheln je Prozess mit Prozess-Balken“), angelehnt an Leitstände und Andon-Tafeln.

```html
<p-tile-board :groups="groups" @select="openStation" />
```
`groups: [{ key, label, color?, state?, stateLabel?, items: [{ name, label, icon?, count, parts?: { active,
waiting, blocked }, meta?, state?, stateText?, inactive? }] }]`

- **Durchlaufbalken** oben: ein Abschnitt je Gruppe in der Reihenfolge des Ablaufs, Breite = offene
  Einträge, Farbe = Zustand (Petrol ok, Gelb warn, Rot err, grau ohne Arbeit). Klick springt zur Gruppe.
  Ohne `state` gilt der schlechteste Zustand der Kacheln; `stateLabel` (z. B. „Engpass“) steht am Abschnitt
  und an der Überschrift. Was ein Engpass ist, entscheidet das Plugin (z. B. Überfälliges, Angehaltenes oder
  mehr offen als die Kapazität).
- **Filter** „Mit Arbeit · Alle“ (Filterchips 7.7), Standard „Mit Arbeit“. Kacheln ohne Arbeit (`count` 0,
  kein warn/err) werden dann je Gruppe zu einer blassen Sammelkachel „Mimaki C, Mimaki D · frei“.
- **Kachel**: Icon + Name, große Zahl (offen), Teilbalken in Arbeit (Petrol) / wartet (Petrol hell) /
  angehalten (Rot), darunter eine Zeile `meta` (z. B. „1 in Arbeit · 9 fertig“). warn/err: farbiger
  Rahmen, `stateText` statt `meta` („2 überfällig · 1 angehalten“). Immer mit Wort, nie nur Farbe.
- Gruppenpunkt in der Kategorie-Farbe (`color` c1–c4), sonst Petrol. Legende der Teilbalken unten.
- Keine zweite Liste derselben Einträge daneben (Tabelle oder Reiter); Details gehören auf die Seite
  des Eintrags.

### 7.14 Wechsler statt vieler Reiter `p-picker`
Ab etwa 7 gleichartigen Einträgen (Stationen, Lager, Maschinen) keine Reiterreihe mehr in der Kopfleiste,
sondern ein Wechsler:

```html
<p-picker :items="items" :active="stationId" :recent="recent" :overview-label="$tc('…allStations')"
    @select="selectStation" />
```
`items: [{ name, label, icon?, count?, warn?, warnText?, group?, groupLabel? }]`, `select(name)`,
`name` null = Übersicht. `count` ist optional: fehlt er, zeigt der Eintrag keine Zahl (z. B. Zielliste
ohne Zähler); 0 bleibt als 0 sichtbar und wird blass.
`placeholder` (seit 1.7.0) ist der Text im Knopf, solange nichts gewählt ist, z. B. „Ziel wählen“ im
Umleiten-Dialog. Anders als `overview-label` legt er keinen wählbaren Eintrag an. Ist beides gesetzt, zeigt der Knopf
`overview-label`.

- Knopf mit aktivem Eintrag und Zähler (rot bei `warn`), aufgeklappt Suche + nach `group` gegliederte
  Liste mit Zähler und Warnzeichen; Enter nimmt den ersten Treffer, Escape oder Klick daneben schließt.
- Daneben bis zu drei zuletzt gewählte Einträge als Filterchips (`recent`, merkt sich das Plugin, z. B. in
  localStorage `<key>.recent`).
- Bis etwa 6 Einträge bleiben Reiter (`p-tabs`, 7.4) richtig.

### 7.15 Sprung in andere Arbeitsplätze `p-workplace-jump`
Seit Vorlage 1.8.0 (Ü1, Absprache in `fragenkatalog/KOORDINATION-BEDIENUNG.md`). In der Kopfkarte einer Akte rechts
(`p-header`, Bereich actions, bzw. Slot `heading-actions` des Rahmens) **ein Knopf „Öffnen in …“ mit Menü** (seit 4.4, Korrektur AD3; vorher
vier Knöpfe nebeneinander) mit „Ordo“, „Proba“, „Opus“, „Versand“ für denselben Auftrag. Gibt es nur ein Ziel, steht direkt der Link „In … öffnen“;
`inline` zeigt die alte Reihe (nur wo Platz und Anlass ist). Der Knopf steht immer an derselben Stelle: rechts neben der Überschrift der Akte.

```html
<p-workplace-jump :order-id="order.id" :order-number="order.orderNumber"
    :line-item-id="lineItem?.id" :position-number="lineItem?.position" />
```
- Es erscheinen nur Arbeitsplätze, deren Modul registriert ist (Plugin installiert und aktiv) und deren Einsprung
  in `WORKPLACES` (`constants.js`) eingetragen ist, nie der eigene (seit 4.4 erkannt am Modul der offenen Seite; `exclude="ordo"` erzwingt es,
  z. B. in einer gerahmten Shopware-Seite). Fehlen die Angaben für ein Ziel (z. B. Opus ohne
  Bestellnummer), entfällt dessen Knopf; ohne Ziel zeigt der Baustein nichts.
- Lose Kopplung: nur Admin-Adressen, je Arbeitsplatz ein eigenes Ziel (Tabelle). Ist der Treffer eindeutig, öffnet das
  Ziel die Akte, bei mehreren die gefilterte Liste, ohne Treffer einen leeren Zustand mit „Zur Liste“. Wertet ein Ziel
  die Angaben noch nicht aus, landet man in dessen Liste.
- Echte Links (`<a href>`), Strg/Mittelklick öffnet einen neuen Tab. Neue Einsprünge meldet die Sitzung an
  Admin-Design; sie kommen als kleine Vorlagen-Version in `WORKPLACES`.

| Arbeitsplatz | Modul | Einsprung |
|---|---|---|
| Ordo | `ld-ordo` | `#/ld/ordo/list?order=<orderId>&lineItem=<lineItemId>` |
| Proba | `ld-proba` | `#/ld-proba/proba?order=<orderId>&lineItem=<lineItemId>` |
| Opus | `ld-opus` | `#/opus?term=<orderNumber>` bzw. `term=<orderNumber>-<positionNumber>` |
| Versand (Vectura) | `ld-vectura` | Bestellung `sw.order.detail.general` (`id` = orderId) |

### 7.16 Begriffsverzeichnis (einheitliche Wörter)
Seit Vorlage 1.8.0 (Ü2): gleiche Sache, gleiches Wort in allen Plugins. Gilt für Texte (Snippets), nicht für technische
Schlüssel. Neue Paare melden die Sitzungen an Admin-Design; Admin-Design entscheidet mit Umgebung LD-DEV, bei Streit
der Benutzer. Das Wort allein „Freigegeben“ nicht mehr verwenden, weil unklar ist, wer freigegeben hat.

| Bedeutung | Begriff (de-DE) | en-GB | statt bisher |
|---|---|---|---|
| Kunde hat die Druckdaten freigegeben | „Vom Kunden freigegeben“ | “Approved by customer” | Proba „Kunde hat freigegeben“ |
| Auftrag darf in die Produktion | „Für Produktion frei“ | “Released for production” | Ordo „Freigegeben“ |
| Kunde muss neue Daten liefern | „Neue Daten nötig“ | “New files needed” | Ordo „Daten fehlerhaft“ |
| Akte desselben Auftrags in einem anderen Arbeitsplatz (4.4) | „Öffnen in …“ (Menü), Eintrag „Ordo“, „Proba“, „Opus“, „Versand“ | “Open in …” | vier Knöpfe „In … öffnen“ |
| Termin, an dem ein Eintrag wiederkommt (4.4) | „Wiedervorlage“ | “Follow-up” | – |
| Etwas stimmt nicht, melden und anhalten mit Grund (4.4) | „Problem melden“ | “Report problem” | Opus „Abweichung melden“ („Anhalten“ bleibt die Seltenaktion ohne Meldung) |
| An die Station zurück, von der die Position kam | „Zurückgeben“ | “Return” | „Zurück“, „Zurück an“, „Zurück an Absender“ |
| An eine andere Station oder Maschine geben | „Verschieben“ | “Move” | „Umleiten“, „Verlegen“, „Andere Maschine“, „Abgeben an“ |

### 7.17 Einschub eines anderen Plugins in die Akte (Slot `side`)
Ein Plugin kann in der Akte eines anderen Plugins eine Seitenleiste zeigen, ohne es zu kennen. Beispiel: Ordo liefert die
Seitenleiste „Auftrag“ (`lo-order-panel`, Props `order-id`, `line-item-id`), Proba, Opus und Vectura binden sie in ihre Akte ein.
- **Regel:** Der Einschub kommt als globaler Baustein des liefernden Plugins. Das einbindende Plugin zeigt ihn nur, wenn er
  registriert ist: `Shopware.Component.getComponentRegistry().has('lo-order-panel')`. Ohne das liefernde Plugin läuft die Akte
  unverändert, kein Platzhalter, keine Fehlermeldung.
- **Platz:** `p-workspace-frame` hat den Slot `side`: rechte Spalte (340 px) neben der Akte, bei schmalem Fenster (unter
  1100 px) eingeklappt unter dem Inhalt; `side-title` benennt sie (Vorgabe „Weitere Angaben“). Der Slot erscheint nur, wenn er
  Inhalt hat.
  ```
  <ldd-workspace-frame … :file-title="title" side-title="Auftrag">
      …Akte…
      <template v-if="hasOrderPanel" #side>
          <lo-order-panel :order-id="orderId" :line-item-id="lineItemId" />
      </template>
  </ldd-workspace-frame>
  ```
- Das liefernde Plugin kapselt Rechte und Daten selbst (Leserechte genügen); der Baustein trägt keine Seiten-Navigation und
  keine eigene Kopfleiste. Verweise zurück gehen über `p-workplace-jump` (7.15).

### 7.18 Arbeitsplatz-Rahmen 3.0 (Leiste, Kopfleiste, Hinweise, Benutzermenü)
Entwurf des Benutzers vom 12.12.2026. Der Rahmen `ldd-workspace-frame` teilt den Bildschirm in **linke Leiste** und **Bühne**.

**Linke Leiste (einzige Navigation).**
- Gruppe **„Mein Arbeitsplatz“** (aufgeklappt): die Arbeitsplätze, die der Benutzer bearbeiten darf (`editPrivilege`, 7.12).
  Gruppe **„Andere ansehen“** (eingeklappt, Auge): die, die er nur ansehen darf. Beide Gruppen und **jeder Arbeitsplatz einzeln** lassen sich
  auf- und zuklappen (Pfeil vor dem Namen; der Klick auf den Namen öffnet den Arbeitsplatz). **Vorgabe (3.0.2):** nur der aktive Arbeitsplatz ist offen, alle anderen
  zu; zugeklappt bleibt der Gesamtzähler mit Warnton sichtbar. Wer auf- oder zuklappt, behält das (je Benutzer im Browser). Beim Wechsel in einen anderen
  Arbeitsplatz klappt der neue auf; der alte bleibt, wie der Benutzer ihn hinterlassen hat. „Einrichtung“ ist eingeklappt, außer ein Eintrag darin ist aktiv.
- Jeder Arbeitsplatz zeigt seine **Einträge** mit Icon, Name und Zähler (Pille, bei Warnung getönt). Die früheren Reiter
  (Proba Eingang/Prüfung/Ausgang/Freigabe/Archiv, Ordo Chef/Kundenservice, Versand Zu versenden/Abholung/Heute versendet) und die
  Opus-Stationen sind solche Einträge. Hinter dem Arbeitsplatznamen steht die Summe (oder `count`).
- **Einrichtung und Kennzahlen** (`setup: true`) stehen als eingeklappter letzter Eintrag „Einrichtung“ des Arbeitsplatzes.
  **Seit 4.4 (Korrektur AD3) nur für Einrichter:** sichtbar mit `setupPrivilege` des Arbeitsplatzes (sonst `editPrivilege`; einzelne Einträge mit
  `privilege`). Wer einen Arbeitsplatz nur ansieht oder nur bearbeitet, aber nicht einrichtet, sieht keine Einrichtung mehr; die Arbeitsleiste zeigt
  dann nur Arbeitsplätze und Stationen. Unter „Einrichtung“ steht der Plugin-Name aus `setupTitle` („Opus“), nicht der Name des früheren
  Plugin-Arbeitsplatzes („Opus · Produktion“). Für Ordos Stationen-Einrichtung gilt `registerStationNav({ setupPrivilege })`. Administratoren sehen alles.
- **Schmales Fenster (Entscheidung B a):** unter 1000 px (oder per Knopf unten) klappt die Leiste auf Symbole mit Zahlen zusammen,
  die Zähler bleiben sichtbar; offen zeigt nur der aktive Arbeitsplatz seine Einträge. Unter 700 px ist sie ein Menü hinter dem Knopf links in der Kopfleiste.
- **Benutzermenü unten:** Avatar und Name öffnen: Darstellung (Hell/Dunkel/System, wirkt sofort in der ganzen Administration, 7.19), „In eigenem Fenster öffnen“, „Zurück zur
  Administration“ (nur wer mehr als Arbeitsplätze darf), für **Administratoren** zusätzlich „Markieren“ (Testmodus), „Abmelden“.

**Kopfleiste (schlank).** Links der **Ort als Pfad** („Opus › Mimaki A › Auftrag 123“; die vorderen Teile führen zurück), in der Mitte der
Slot `search` (ein Suchfeld, „Suchen oder scannen“, das Plugin liefert die Komponente), rechts der Chip „Nur ansehen“ und die **Glocke**
mit der Zahl der Hinweise. Reiter, Fenster-, Zurück- und Abmelden-Knöpfe fallen weg. Slot `actions` bleibt für Seltenes.

**Hinweis-Streifen (unter der Kopfleiste).** Zeigt die aktuellen Hinweise **des aktiven Arbeitsplatzes** (überfällig, Material knapp …), mit ✕ ausblendbar (seit 3.0.1; vorher alle). Danach
bleibt nur die Glocke: Sie zählt und zeigt **alle** Hinweise, nach Arbeitsplatz gruppiert und aufklappbar (der aktive offen), Klick springt zu `to`. Der Streifen erscheint erst wieder, wenn sich ein Hinweis ändert:
Der Rahmen merkt sich den Stand aus `key`, `level` und `text` der Hinweise des Streifens; neuer Schlüssel oder anderer Text (z. B. „3 überfällig“
→ „4 überfällig“) zeigt ihn wieder. Texte mit Zahlen sind also gewollt; wer den Streifen nicht ständig zurückholen will, nennt Zahlen nicht im Text.

**Erklärkarte (`ldd-info-card`).** Beim ersten Besuch offen, danach eingeklappt als „? Erklärung anzeigen“ (je Karte im Browser gemerkt).

**API für Plugins** (alles in `registerWorkspace`, `workspace.js`; die Plugins melden nur Einträge, Zähler und Hinweise):
```js
registerWorkspace({
    route: 'ld.proba.workspace', privilege: 'ld_proba.viewer', editPrivilege: 'ld_proba.editor', /* … wie bisher */
    // Einträge: Array oder (async) Funktion, z. B. die Opus-Stationen aus der Datenbank
    entries: [
        { name: 'eingang', label: 'ld-proba.area.eingang', icon: 'regular-inbox' },      // label = Snippet-Schlüssel (oder fertiger Text)
        { name: 'archiv',  label: 'ld-proba.area.archiv',  icon: 'regular-archive' },
        { name: 'zuschlaege', label: 'ld-pecunia.area.zuschlaege', icon: 'regular-cog', setup: true },   // unter „Einrichtung“
        { name: 'mimaki-a', label: 'Mimaki A', icon: 'regular-print', to: { name: 'ld.opus.workspace', params: { area: 'mimaki-a' } } },
    ],
    // Zähler und Warnton je Eintrag in EINER leichten Abfrage (alle 60 s, beim Öffnen und bei registry.refresh())
    counts: () => repository.search(/* nur Zahlen */).then(() => ({ eingang: { count: 12, warn: true }, archiv: { count: 340 } })),
    // Hinweise für Streifen und Glocke
    notices: () => Promise.resolve([{ key: 'proba.overdue', level: 'warn', text: 'Überfällige Prüfungen', to: { name: 'ld.proba.workspace', params: { area: 'pruefung' } } }]),
});
```
- Ohne `to` öffnet ein Eintrag die Route des Arbeitsplatzes mit `params.area = name` (so liefert `workspaceRoutes` sie bereits). Der Rahmen
  bekommt den aktiven Eintrag über `active` (gleicher Name) und zeigt `heading`, `info` (Erklärkarte) und den Inhalt.
- `level` ist `info`, `warn` oder `err`; `key` ist je Hinweis eindeutig und stabil (doppelte Schlüssel zählen einmal).
- Summe hinter dem Arbeitsplatz: `count` (2.2.0) hat Vorrang, sonst die Summe der `counts`. Warnung, wenn irgendein Eintrag warnt.
- `window.ldAdminWorkspaces.refresh()` lädt Leiste und Hinweise sofort neu (nach einer Aktion, die Zähler ändert).
- **Übergang:** Reicht ein Plugin noch `areas` und `@select` an den Rahmen, ohne `entries` angemeldet zu haben, zeigt die Leiste die `areas`
  unter dem aktiven Arbeitsplatz. Fremde Arbeitsplätze zeigen dann nur ihren Namen. Für 3.0 gilt `entries`.
- Entfallen: Prop `areas` als Reiter, Slots `brand` und `tabs`, Schalter „Design“ in der Kopfleiste (jetzt im Benutzermenü).

### 7.19 Dunkelmodus
Shopware 6.7.17 hat ihn eingebaut: Meteor-Theme `light`/`dark`/`system`, je Benutzer in `user_config` `core.userTheme`, als
`data-theme="dark"` an `<html>`. Ein eigener Schalter entfällt; die Bausteine folgen dem Theme.
- **Global (ganze Administration):** Shopwares eigener Schalter, im Profil unter **„Mein Profil → Allgemein → Theme“** (auch Tastenkürzel
  der Oberfläche). Wer in den Arbeitsplätzen umschaltet (Benutzermenü, „Darstellung“), setzt dasselbe Attribut und dieselbe Einstellung
  (`core.userTheme`): Die Wahl gilt dann überall, auch in der normalen Administration und umgekehrt.
- **Regel für Bausteine:** Farben nur über Meteor-Variablen (`--color-text-primary-default`, `--color-border-primary-default`,
  `--color-elevation-surface-raised`, `--color-background-…`) oder unsere Tokens (`--ldd-…`). Keine festen Hex-Werte für Text, Fläche,
  Rahmen und Schatten. Die Statusfarben (`--ldd-ok/warn/err/off` mit `-bg`, `-dot`) und die Marke (`--ldd-brand`, `--ldd-brand-ink`) bekommen im
  Dunkelmodus eigene Werte (`:root[data-theme='dark'] .ldd-design`, `design.scss`); Plugins überschreiben sie nicht.
- Eigene Styles eines Plugins: statt `#fff`/`#1c1c1c`/`#f0f2f5` etc. die Variablen oben; wo es keine passende gibt, ein eigenes Token in
  `.ldd-design` samt Dunkelwert ergänzen (nicht im Plugin). Textfarbe auf Markenfläche bleibt `#fff`.
- **Flächen-Tokens (4.19.5):** `--ldd-surface`, `--ldd-surface-selected`, `--ldd-border`, `--ldd-text-muted`, `--ldd-focus`, `--ldd-critical`, `--ldd-warning`
  sind an `:root` gesetzt (auch für Menüs und Dialoge außerhalb von `.ldd-design`). Ein `--ldd-…`-Name darf nur benutzt werden, wenn er in
  `design.scss` gesetzt ist: Fehlt er, greift still der helle Ersatzwert, und im Dunkelmodus entstehen weiße Zeilen (bis 4.19.4 so).
- Prüfen: im Profil auf „Dunkel“ stellen, jede Seite des Plugins ansehen (Listen, Karten, Chips, Dialoge, Leerzustände, Arbeitsplatz).

### 7.20 Stationen, Arbeitsplätze aus Ordo, Startseiten (ab 4.0)
Konzept: `fragenkatalog/KONZEPT-STATIONEN.md` (Fassung 2). **Station** = eingerichtete Instanz eines **Stationstyps** (z. B. „RIP“ vom Typ
Opus-Maschine); **Arbeitsplatz** = Zusammenstellung von Stationen aus beliebigen Plugins, in Ordo gepflegt und Rollen zum Bearbeiten oder
Ansehen zugewiesen. Admin-Design zeigt nur an; Daten, Rechte und Einrichtung liegen in Ordo und den Fach-Plugins.

**Zwei Betriebsarten der Leiste (jedes Plugin bleibt allein lauffähig).**
| Fall | Leiste |
|---|---|
| Ordo nicht aktiv, oder für den Benutzer keine Ordo-Arbeitsplätze | **genau wie 3.0** (7.18): je Plugin ein Arbeitsplatz aus `registerWorkspace` |
| Ordo liefert Arbeitsplätze für den Benutzer | **Stationen-Modus**: oben „Mein Tag“, dann „Mein Arbeitsplatz“ (Bearbeiten) und „Andere ansehen“ (Ansehen, Auge) mit den Ordo-Arbeitsplätzen und ihren Stationen in Ordo-Reihenfolge, zuletzt „Einrichtung“ (eingeklappt: „Stationen und Arbeitsplätze“ von Ordo und die `setup`-Einträge der Plugins) |

Im Stationen-Modus gilt sonst alles aus 7.18: Einklappen je Arbeitsplatz (Vorgabe nur der aktive offen, Wahl je Benutzer gemerkt), Zähler
als Pille mit Warnton, Summe hinter dem Arbeitsplatz, schmale Symbolleiste, Benutzermenü, Glocke und Streifen. Neu:
- **Leere Stationen ausblendbar:** In Ordo je Station („ausblenden, wenn leer“, z. B. Lieferanten ohne Positionen) und für sich selbst im
  Benutzermenü („Leere Stationen ausblenden“). Ausgeblendet wird nur bei Zähler 0; die gerade offene Station bleibt sichtbar.
- **Gleiche Station in mehreren Arbeitsplätzen:** Hervorgehoben wird sie nur in dem Arbeitsplatz, aus dem sie geöffnet wurde (`?ws=` in der
  Adresse, sonst zuletzt gewählter Arbeitsplatz im Tab, sonst der erste).
- **Nur ansehen:** Ist der aktive Ordo-Arbeitsplatz einer zum Ansehen, zeigt der Rahmen „Nur ansehen“ (`lddWorkspace.canEdit = false`), auch
  wenn das Fachrecht Bearbeiten erlaubt. Umgekehrt bleibt das Fachrecht maßgeblich: ohne `editPrivilege` nie bearbeiten.
- **Pfad:** „Datenprüfung › Eingang › Auftrag 123“ (Ordo-Arbeitsplatz › Station › Akte); der Arbeitsplatz führt zu seiner Stationen-Übersicht.
- **Eine Startseite je Person** (ab 4.16, Benutzer 21./22.12., Volltest 2 A-7/A-8): **„Mein Tag“** (`workspaceHomeRoutes` ohne `workspaceId`) zeigt die Kacheln aller eigenen Arbeitsplätze, **nach Arbeitsplatz gruppiert**, von jedem umstellbar; sie steht immer oben in der Leiste und ist das Startziel. Es gibt **keine Startseiten je Arbeitsplatz** mehr: Ein Klick auf den Arbeitsplatz (mit `workspaceId`) zeigt nur seine Stationen mit Zahlen (Überschrift = Name des Arbeitsplatzes, nicht umstellbar, keine „Meine Aufgaben“, beim Ansehen mit `ldd-view-note`). Ein Plugin mit eigener Startseite (Ordo, Widgets) baut „Mein Tag“ genauso und nimmt für `workspaceId` `<ldd-workspace-home :workspace-id>`.
- Stationen, deren Typ fehlt (Plugin nicht aktiv) oder für die der Benutzer kein Recht hat, erscheinen nicht.
  Eine Station „Liste“, deren Eintrag das Plugin gerade nicht in `entries` führt (z. B. im Ordo-Arbeitsplatz ausgeblendete Bereiche), bleibt
  sichtbar, ohne Zähler, mit Ziel `params.area`; ob sie gilt, entscheidet der Server.
- Eigene Typen: Ein späteres `registerStationType` mit demselben Schlüssel ersetzt das frühere (z. B. Opus übernimmt `opus.station` von
  Ordos Übergang). Die offene Station wird über Routenname und **alle** Parameter des Ziels erkannt (z. B. `params.stationId`), auch in der Akte.

**Stationstypen (Browser).** Jeder `entries`-Eintrag aus `registerWorkspace` (ohne `setup`) ist **automatisch ein Typ „Liste“** mit dem
Schlüssel `list:<route>/<eintrag>` (z. B. `list:ld.proba.workspace/eingang`); Ziel, Zähler und Warnton kommen aus `entries`/`counts` des
Plugins, es ist nichts zu tun. Eigene Typen (ab Stufe 2) meldet das Plugin an, gleicher Schlüssel wie am Server (`ordo.station_types.collect`):
```js
import { registerStationType } from '../../ld-admin-design/workspace';
registerStationType({
    key: 'opus.station', label: 'ld-opus.station.type', icon: 'regular-cog', kind: 'flow',
    privilege: 'ld_opus.viewer', editPrivilege: 'ld_opus.worker',
    list: (station) => ({ name: 'ld.opus.workspace', params: { area: station.config.code } }),
    counts: (stations) => api.counts(stations.map((s) => s.config.code))   // EINE Abfrage → { [stationId]: { count, warn? } }
        .then((rows) => Object.fromEntries(stations.map((s) => [s.id, rows[s.config.code]]))),
    tiles: (station) => Promise.resolve([{ key: 'late', label: 'überfällig', value: 2, state: 'warn' }]),     // Startseite, optional
    actions: (station, context) => Promise.resolve([]),                                                     // Aktionsleiste, ab Stufe 2
});
```
- **Zähler:** eine Abfrage je Stationstyp (bzw. je Plugin-Arbeitsplatz für die Typen „Liste“) für alle Stationen zugleich, alle 60 s, beim
  Öffnen und nach `window.ldAdminWorkspaces.refresh()`. Die Liste der Ordo-Arbeitsplätze selbst wird 5 min gemerkt.
- Für die Einrichtung (Ordo): `await window.ldAdminWorkspaces.stationTypes()` → alle Typen der gerade aktiven Plugins
  (`{ key, plugin, label, icon, kind, source: 'list'|'type', workspaceRoute?, entryName? }`). Fehlt ein Typ, ist sein Plugin nicht aktiv.
- Die geöffnete Station hängt `?station=<id>&ws=<arbeitsplatz>` an die Route; Fach-Plugins dürfen das ignorieren oder als Filter lesen
  (`inject: ['lddWorkspace']` → `lddWorkspace.station`, `lddWorkspace.stationWorkspace`).

**Quelle der Ordo-Arbeitsplätze (nur Ordo).**
```js
import { registerStationNav, workspaceHomeRoutes } from '../../ld-admin-design/workspace';
// Module.register({ routes: { ...workspaceRoutes(…), ...workspaceHomeRoutes({ path: '/ordo/start' }) } })  → 'ld.ordo.home'
registerStationNav({ endpoint: '/_action/ld-ordo/stations/mine', homeRoute: 'ld.ordo.home', setupRoute: 'ld.ordo.station.setup' });
```
Antwort von `GET /api/_action/ld-ordo/stations/mine` (für den angemeldeten Benutzer gefiltert, Admins alle):
`{ configured, workspaces: [{ id, name, icon, mode: 'edit'|'view', homeTiles: [stationId]|null, stations: [{ id, typeKey, plugin, name,
shortName, icon, color, kind, config, hideWhenEmpty }] }], types }` (Ordo-Vertrag 1.21, admin-api.md 5.12.4; `types` liest der Rahmen
nicht, die Browser-Typen kommen aus `registerStationType`). Leeres `homeTiles` gilt wie keins. Nach dem Speichern in der Einrichtung
`window.ldAdminWorkspaces.reloadStations()`. `setupRoute` ist optional: Steht die Einrichtung schon als `setup`-Eintrag im Ordo-Arbeitsplatz,
weglassen, sonst erscheint sie unter „Einrichtung“ doppelt.
Im Stationen-Modus führt der Guard (7.12) Arbeitsplatz-Benutzer auf die Gesamt-Startseite; Start- und Einrichtungsroute bleiben offen.

**Startseiten (A1 c) `ldd-workspace-home`.** Route aus `workspaceHomeRoutes` (`/ordo/start` = Gesamt-Startseite der Person,
`/ordo/start/<arbeitsplatz>` = Startseite des Arbeitsplatzes), im Rahmen mit Leiste. Stufe 1: **Zählerkacheln** je Station (Zahl, Warnton =
Rahmen in `--ldd-warn-dot`, 0 = blass, Klick öffnet die Station) und die `tiles` angemeldeter Typen. Gesamt-Startseite: ein Abschnitt je
Arbeitsplatz, Bearbeiten zuerst, jede Station nur einmal. „Kacheln anpassen“ wählt die Stationen, **nur für den Benutzer** in `user_config`
`ld.ordo.home` bzw. `ld.ordo.home.<arbeitsplatz>` (`{ tiles: [stationId] }`). Ohne eigene Wahl: `homeTiles` aus Ordo, sonst alle Stationen;
auf der Gesamt-Startseite nur die Arbeitsplätze zum Bearbeiten. Ohne Ordo-Arbeitsplätze: Leerzustand „Noch keine Arbeitsplätze“.

**Aktionsleiste `ldd-station-actions` (ab 4.0, Knöpfe ab Stufe 2).** Steht in der Akte unter der Überschrift (Slot `station-actions` des
Rahmens). Feste Schlüssel mit Beschriftung und Icon aus der Vorlage: Regelweg `forward` („Weiter“ = quittieren, primär), `back` (Zurückgeben),
`hold`/`resume` (Anhalten/Fortsetzen), `problem` (Problem melden); Ausnahmen `move` (Verschieben), `skip` (Überspringen), `reroute` (Lieferant wechseln);
dazu **eine** Fachaktion (`specific` oder eigener Schlüssel, Beschriftung und Icon vom Plugin). Zurückgeben, Verschieben, Überspringen, Lieferant wechseln
und Problem melden verlangen einen **Grund** (Pflicht, Textfeld in der Leiste; je Eintrag mit `reason` änderbar). Die Leiste zeigt nur, was der
Server erlaubt (Konzept 4.5: Datenprüfung und Kundenfreigabe nie überspringen); ohne Bearbeiten-Recht bleibt sie leer (7.12). Ereignis
`@action` mit `{ key, reason }`, oder `handler(context)` je Aktion; danach lädt die Leiste die Zähler neu. Aktionen als Array oder vom
Stationstyp (`actions(station, context)`).
```html
<ldd-workspace-frame …>
    <template #station-actions>
        <ldd-station-actions :actions="[{ key: 'forward' }, { key: 'back' }, { key: 'specific', label: 'Prüfen' }]" :busy="saving" @action="run" />
        <!-- oder: <ldd-station-actions :station="lddWorkspace.station" :context="{ positionId }" /> -->
    </template>
</ldd-workspace-frame>
```

**Ab 4.4 (Korrektur AD3, §11.10): feste Reihenfolge und gemeinsame Knöpfe.** Die Leiste ordnet selbst, die Reihenfolge im Array zählt nicht mehr:
**Hauptschritt** (primär; `main: true`, sonst `forward`, sonst `specific`) · **Zurück** · **Problem melden** · **Wiedervorlage** (`followup`, Dialog mit
tippbarem Datum und Text, Ereignis `{ key: 'followup', reason, date }`) · **Kontakt** (`contact`, Mail/Anrufen über `ldd-contact`, Props in
`action.contact`; bleibt auch bei „Nur ansehen“) · Fachaktionen · Seltenes (Anhalten/Fortsetzen, Lieferant wechseln, Verschieben, Überspringen). Nur der
Hauptschritt ist primär. `compact` ist die Form für **Listenzeilen und Karten**: Hauptschritt mit Text, die anderen als Icon mit Tooltip, Seltenes im
Menü „Mehr“ (⋯), Grund im Dialog (`ldd-reason-modal`). Fehlt ein Knopf (Server erlaubt ihn nicht), rücken die anderen auf; die Reihenfolge bleibt.
Jede Station und jede Akte nutzt **diese** Leiste: in der Akte im Slot `station-actions`, in Listen kompakt rechts in der Zeile. Eigene Knopfreihen für
„Weiter“, „Zurückgeben“, Problem melden, Wiedervorlage oder Mail/Anrufen baut kein Plugin mehr.
```html
<ldd-station-actions compact :actions="[
    { key: 'specific', label: 'Melden', main: true, icon: 'regular-truck' },
    { key: 'back' }, { key: 'problem' }, { key: 'followup' },
    { key: 'contact', contact: { email, phone, name, subject: 'Bestellung ' + number } },
]" @action="run" />
```

**Auftragsweg `ldd-order-path` (ab 4.0, Inhalt ab Stufe 2).** Leiste der Stationen einer Position: erledigt ✓ (`done`), aktuell ● (`current`,
Marke), geplant (`planned`), angehalten/Problem ⚠ (`blocked`), übersprungen (`skipped`, durchgestrichen). Reine Anzeige; den Weg stellt Ordo
zusammen (Konzept 4.4). `<ldd-order-path :steps="[{ key, label, state, hint?, to? }]" @select="…" />`; mit `to` führt ein Schritt zur Station.

### 7.21 Hilfemodus (ab 4.1)
„Mehr Erklärung“ für neue Mitarbeiter, kein Übungsmodus (keine Sandbox, keine Aktionen ohne Wirkung). Schalter **„Hilfemodus“** im Benutzermenü des
Arbeitsplatz-Rahmens (7.18); die Wahl gilt je Benutzer und liegt in `user_config` unter **`ld.design.help`** = `{ active: bool }` (zusätzlich im Browser,
damit die Seite sofort richtig aufgebaut wird).
- **Zustand:** `window.ldAdminHelp` (`active`, `set`, `toggle`, `subscribe`), Mixin **`helpMixin`** aus `vorlage/help.js` (`lddHelpMode`, `lddToggleHelp()`);
  Plugin-eigene Komponenten binden es ein: `import { helpMixin } from './ld-admin-design/help'; mixins: [helpMixin]`.
- **Wirkung:** Der Rahmen trägt die Klasse `ldd-help-mode` und zeigt oben den Streifen „Hilfemodus an – Ausschalten“. Alle Erklärkarten (`ldd-info-card`) sind offen
  (das gemerkte Einklappen bleibt, wird nicht gelöscht, schließen ist dann gesperrt). Hilfetext-Symbole (`sw-help-text`) im Rahmen sind hervorgehoben.
- **`ldd-help-hint`:** „So geht’s“-Hinweis mit Slot und optionalem `title`; erscheint nur im Hilfemodus. Beispiel: `<ldd-help-hint>1. Position öffnen · 2. prüfen · 3. Weiter</ldd-help-hint>`.

### 7.22 Shopware-Seiten im Arbeitsplatz-Rahmen (ab 4.2, „Die eine Akte“)
Entscheidung des Benutzers vom 13.12.2026 („Wie b mit c“, Konzept §11.4): Die Akte ist die **Shopware-Bestellansicht mit der Ordo-Seitenleiste**
und öffnet sich **im Arbeitsplatz-Rahmen**. Der Mitarbeiter sieht kein Shopware-Backend; Belege, Adressen und Änderungen bleiben Shopware-Kern.
Die volle Shopware-Ansicht haben nur Chef und Admin. Das Muster gilt für jede Shopware-Seite, die ein Plugin freigibt.

**Anmelden** (einmal, im Plugin, das die Seite freigibt; für die Bestellansicht Ordo):
```js
import { registerFramedPage } from '../../ld-admin-design/workspace';
registerFramedPage({
    route: 'sw.order.detail',                     // samt Kind-Routen (sw.order.detail.general …)
    workspace: 'ld.ordo.workspace',               // in dessen Rahmen (Leiste, Pfad, Nur ansehen)
    tabs: ['sw.order.detail.general', 'sw.order.detail.details', 'sw.order.detail.documents'],
    cards: null,                                  // nur diese Karten (CSS-Selektoren); null = alle Karten der Seite
    hide: [],                                     // weitere Teile ausblenden (CSS-Selektoren)
    allowedForeign: ['order.viewer', 'order.editor'],   // Rechte, die Arbeitsplatz-Benutzer dafür haben dürfen (Guard, 7.12)
    backendPrivilege: null,                       // Chef-Recht: wer es hat, ist kein reiner Arbeitsplatz-Benutzer
    title: (route) => loadOrderNumber(route.params.id).then((no) => `Bestellung ${no}`),
    icon: 'regular-shopping-bag',
    newWindow: true,                              // Knopf „Neues Fenster“ (Vorgabe)
});
```
Gleichbedeutend: `registerFramedRoute` mit `keepTabs` statt `tabs` (Name aus dem Ordo-Vorschlag vom 13.12.).

**Wirkung.** `index.js` überschreibt `sw-desktop` einmal für alle Plugins. Gilt für die Route der Rahmen, entfällt das Shopware-Hauptmenü,
und die Seite steht in `ldd-page-frame` (intern, Plugins binden ihn nicht selbst ein):
- links die **Arbeitsplatz-Leiste** (3.0 oder Stationen-Modus), oben der **Pfad** „Arbeitsplatz › Station › Bestellung 10023“, Glocke, Nur ansehen;
- **ausgeblendet:** Shopware-Suchleiste und obere Leiste (Hilfe, Benachrichtigungen), Zurück-Knopf der Smart-Bar, nicht freigegebene **Reiter**
  (`tabs`; ein Aufruf einer anderen Kind-Route leitet auf den ersten), **Karten** außerhalb von `cards` (nur oberste Karten der Seite; ein
  Selektor passt auf die Karte, ein Element darin oder ein Eltern-Element) und alles aus `hide`. Die Filter laufen nach jeder Änderung im DOM
  (Karten, die Shopware nachlädt, Reiter fremder Plugins);
- **bleibt:** die Smart-Bar mit Speichern/Bearbeiten, alle Shopware-Modale (Adresse ändern, Beleg erzeugen) und die Einschübe anderer Plugins in
  der Seite (z. B. `lo-order-panel`, 7.17);
- Kopfleiste: Knopf **„Neues Fenster“** und für Chef/Admin **„Volle Ansicht“** (dieselbe Seite ohne Rahmen, `?ldd=full`).

**Wann gerahmt.**
| Benutzer | gerahmt |
|---|---|
| Ordo eingerichtet und `fullBackend: false` (Ordo-Vertrag 1.25, `stations/mine`) | **immer**; jede andere Shopware-Seite leitet der Guard um, auch bei weiteren Shopware-Rechten |
| ohne Ordo-Angabe: Arbeitsplatz-Benutzer (nur Arbeitsplatz-Rechte und `allowedForeign`, 7.12) | **immer**, wie oben |
| `fullBackend: true` (Shop-Admin, `ld_ordo.chef`), sonst Admin, `backendPrivilege` oder weitere Shopware-Rechte | wenn **aus einem Arbeitsplatz geöffnet** (Merker im Browser-Tab), sonst die normale Shopware-Seite |
| im Akten-Fenster | immer, schlank |

Der Merker (sessionStorage `ld-admin-frame`) geht an beim Wechsel aus einer Arbeitsplatz-Route in eine gerahmte Seite oder mit `?ldd=frame` bzw.
`?station=`, und aus beim Wechsel in eine andere Shopware-Seite oder mit „Volle Ansicht“. Er merkt sich **Station und Arbeitsplatz** aus
`?station=&ws=`, damit Leiste und Pfad auch nach einem Reiterwechsel stimmen (Ordo hängt sie beim Öffnen aus der Stationsliste an).
Eigene Links aus einem Arbeitsplatz in die Akte brauchen sonst nichts.

Wer die volle Ansicht bekommt, entscheidet vorrangig der Server (`fullBackend`); ohne die Angabe gelten die Rechte wie in 7.12.

**Akten-Fenster (zweiter Bildschirm).** `openFileWindow(to)` (Adresse mit `?ldd=window`; `?ldWindow=1` gilt gleich) (und „Neues Fenster“ im Rahmen bzw. im Benutzermenü einer offenen Akte) öffnet
die Akte im Fenster **`ld-workspace-akte`**: schlank, **ohne Leiste** und Benutzermenü, nur Pfad, Glocke und Inhalt. Alle Akten nutzen dasselbe
Fenster (die nächste ersetzt die vorige). Auch eigene Akten der Plugins (coreRoute mit `file-title`) erscheinen dort schlank. Prop `slim` am
Rahmen erzwingt das; `isFileWindow()` fragt es ab.

**Rechte.** Der Guard ist Bedienführung; die Daten schützt der Server. Für die Bestellansicht braucht die Rolle Shopwares `order.viewer`
(Ansehen) bzw. `order.editor` (Adressen, Positionen) und für Belege die Dokument-Rechte; die Rollenbeschreibung des Plugins nennt sie.
`backendPrivilege` gehört nur dem Chef: Wer es hat, gilt nie als reiner Arbeitsplatz-Benutzer.

**Prüfen:** reiner Arbeitsplatz-Benutzer öffnet eine Bestellung aus der Station (Leiste, Pfad, Reiter, Speichern, Adresse ändern, Beleg erzeugen,
kein Shopware-Menü, `#/sw/dashboard` leitet um); Chef öffnet dieselbe aus dem Arbeitsplatz (gerahmt, „Volle Ansicht“) und aus Shopwares
Bestellliste (nicht gerahmt); „Neues Fenster“ (schlank, zweite Akte im selben Fenster); Dunkelmodus.

### 7.23 Startseiten-Kacheln (ab 4.2)
Baut auf den Startseiten aus 7.20 auf („Mein Tag“, eine je Person, 7.20; `stationTypes` wirkt auf die Kachelauswahl dort). Neben den Zählerkacheln der Stationen
melden Plugins eigene **Kacheln** an: eine Kennzahl, eine kurze Liste oder eine eigene Komponente (z. B. Chef-Statistik, Nachkalkulation).
```js
import { registerHomeTile } from '../../ld-admin-design/workspace';
registerHomeTile({
    key: 'ordo.late',                          // eindeutig; Kachel-ID beim Benutzer: 'tile:ordo.late'
    label: 'ld-ordo.tile.late', icon: 'regular-clock',
    privilege: 'ld_ordo.viewer',               // ohne Recht keine Kachel
    stationTypes: ['list:ld.ordo.workspace/chef'],   // auch auf der Startseite jedes Arbeitsplatzes mit so einer Station
    overall: true,                             // auf der Gesamt-Startseite (Abschnitt „Überblick“), Vorgabe true
    size: 'small',                             // 'small' oder 'wide' (doppelt breit, für Listen)
    order: 10,
    load: ({ workspaceId }) => api.late().then((r) => ({
        value: r.count, unit: 'Pos.', state: r.count ? 'warn' : 'ok', text: 'älter als 2 Tage',
        to: { name: 'ld.ordo.workspace', params: { area: 'late' } },
        items: r.top.map((p) => ({ label: p.number, value: p.days + ' T', to: p.to })),   // höchstens 5 sichtbar
    })),
    // component: 'lo-tile-revenue',          // statt load-Anzeige eine eigene Komponente (Props tile, data, workspaceId)
});
```
- **Darstellung:** Kopf mit Icon und Titel, Wert (mit Einheit), Kurztext, bis zu 5 Listenzeilen; `state` färbt wie die Zählerkacheln (`warn`, `err`
  mit Rahmen, `ok` mit grünem Rand links). Lädt nur sichtbare Kacheln, beim Öffnen und höchstens einmal je Minute; ein Fehler zeigt „!“ und
  „Gerade nicht verfügbar“ nur in dieser Kachel. Kachel ohne `to` ist nicht klickbar.
- **Persönlich („Kacheln anpassen“):** Häkchen an/ab, verschieben mit den Pfeilen (Tastatur) oder durch Ziehen, „Vorgabe wiederherstellen“. Die Wahl gilt
  nur für den Benutzer, je Startseite in `user_config` `ld.ordo.home` bzw. `ld.ordo.home.<arbeitsplatz>`: ab 4.2 `{ tiles: [id …], hidden: [id …] }`
  (`tiles` = Reihenfolge, `hidden` = abgewählt; neue Kacheln erscheinen dadurch von selbst). Der Stand 4.0 `{ tiles }` (nur diese sichtbar) wird weiter
  gelesen; Plugin-Kacheln kommen dort dazu. IDs: Stations-ID oder `tile:<key>`.
- **Vorgabe ohne eigene Wahl:** `homeTiles` des Ordo-Arbeitsplatzes, sonst alle Stationen, dazu alle erlaubten Plugin-Kacheln; Gesamt-Startseite ohne
  die Arbeitsplätze zum Ansehen.
- Kacheln je Stationstyp (`registerStationType({ tiles })`, 7.20) bleiben und hängen an der Zählerkachel ihrer Station.

**Kennzahlen vom Server (Ordo-Vertrag 1.25).** Ordo sammelt die Kennzahlen aller Plugins serverseitig (Ereignis `ordo.home_tiles.collect`) und
liefert **eine** Anfrage je Startseite: `registerStationNav({ …, homeEndpoint: '/_action/ld-ordo/home' })` → `GET …?workspaceId=` →
`{ sections: [{ key, label, tiles: [Kachel] }], stationTiles: { [stationId]: [Kachel] } }`. Die Abschnitte stehen oben (Kennzahlen der Rolle),
darunter „Überblick“ (Browser-Kacheln) und die Zählerkacheln; `stationTiles` hängen an der Stationskachel. Server-Kacheln sind persönlich
wählbar und verschiebbar wie alle (ID `tile:<key>`). Lädt beim Öffnen, höchstens einmal je Minute.

**Kachel** (Server und `registerHomeTile` gleich): `{ key, plugin, label, icon?, value, format?: number|currency|percent|duration|text, unit?,
state?: ok|warn|err|muted, hint? (oder text), compare?: { value, label, trend?: up|down|flat } (Pfeil vor dem Vergleich), rows? (oder items): [{ label, value?, to? }] bis 5, series?: [{ label,
value }] (kleines Balkendiagramm; Ordo liefert bis 31 Punkte, gezeigt werden die letzten 14), to?, size?: small|wide }`. Formate: `currency` = Euro, `percent` = Zahl in Prozent
(12.5 → „12,5 %“), `duration` = **Sekunden** („2 h 15 min“, „3 T 4 h“, unter 60 s „< 1 min“), `number` mit Tausenderpunkt; `unit` nur bei number/text. `label`, `hint`,
`compare.label` dürfen Snippet-Schlüssel sein.

### 7.24 Mail und Anrufen `ldd-contact` (ab 4.2, E17)
Persönliche Kommunikation läuft über **Outlook** und **Starface**, geöffnet aus der Akte (Benutzer 13.12., Konzept §11.1). Routine-Mails
(Status, Versand, Rechnungen, Freigaben …) verschickt Shopware über seine Mailvorlagen; einen Versand aus dem Backend gibt es dafür nicht.
```html
<ldd-contact
    :email="order.orderCustomer.email" :phone="order.billingAddress.phoneNumber"
    :name="customerName" :subject="'Bestellung ' + order.orderNumber"
    :body="textbaustein"          <!-- optional, Platzhalter {name} {subject}; Textbausteine pflegbar ab Stufe 6 -->
    @contact="logContact"         <!-- { kind: 'mail'|'call', to }, z. B. Eintrag im Protokoll der Akte -->
/>
```
- **„Mail“** öffnet das Standard-Mailprogramm (Outlook) über `mailto:` mit Empfänger, Betreff und optional Text; der Text wird gekürzt, damit die
  Adresse unter ~2000 Zeichen bleibt (Grenze von Outlook/Windows). **„Anrufen“** öffnet Starface über `tel:`; die Nummer wird normalisiert
  (`0711 / 123 45-6` → `+49711123456`, `00…` → `+…`, `(0)` entfällt, Landesvorwahl über `country`, Vorgabe 49).
- Fehlt Adresse oder Nummer, bleibt der Knopf sichtbar und gesperrt (gestrichelt, Tooltip „Keine Mail-Adresse hinterlegt“). So sieht jede Akte gleich aus.
- `compact` = nur Icons (Listenzeilen), `show` = `both` | `mail` | `call`, `cc` für Kopie.
- **Platz:** in der Akte in der Kopfkarte bzw. Seitenleiste beim Kunden (Ordo), in Listen kompakt in der Zeile. Immer dieser Baustein, keine eigenen
  `mailto:`/`tel:`-Links. Fachliche Hüllen sind erlaubt und bauen darauf auf, z. B. Ordos `lo-contact-buttons` (Props `order-id`/`customer-id`,
  `line-item-id`; lädt Kunde, Mail, Telefon und setzt den Betreff „Bestellung 10023 / Pos. 2“, zeigt dann `ldd-contact`). Ausnahme Listen:
  Kompakte Knöpfe dürfen die Daten erst beim Klick laden (nicht eine Anfrage je Zeile) und öffnen dann selbst `mailto:`/`tel:`, aber mit
  `mailtoHref`/`telHref` und demselben Aussehen (`ldd-contact__button`, Icons `regular-envelope`, `regular-phone`); für Sonderfälle die Hilfen `mailtoHref`, `telHref`, `normalizePhone`, `fillTemplate` aus `ld-admin-design/contact`.
- Voraussetzung am Arbeitsplatz: Outlook ist Standard-Mailprogramm, der Starface-Client ist für `tel:` registriert (Windows „Standard-Apps“).

### 7.25 Textbausteine (ab 4.3)
- **Versenden** (`ldd-contact`, 7.24): neuer Prop `templates` `[{ key, label, subject?, body }]` (vom Server fertig ersetzt). „Mail“ wird ein Knopf mit Menü
  („Ohne Text“ zuerst, dann die Bausteine); `subject` des Bausteins überschreibt den Betreff; das Event `contact` trägt zusätzlich `template` (key).
  Ist die mailto-Adresse mit Text länger als **1800 Zeichen**, öffnet Outlook ohne Text, der volle Text liegt in der Zwischenablage, dazu der Hinweis
  „Text in der Zwischenablage, mit Strg+V einfügen“. Das ersetzt das stille Kürzen (Hilfe `mailtoPlan` in `contact.js`).
- **Pflegen** (`ldd-token-editor`): Textfeld mit anklickbaren Platzhalter-Chips (`{salutation}`, `{orderNumber}` …), die an der Cursorposition einfügen, plus Vorschau
  mit Beispielwerten. `v-model` und `:tokens="[{ key, label, example }]"`; speichern tut die Seite. Unbekannte Platzhalter bleiben in der Vorschau stehen.
- **Kacheln** (7.22): Kacheltitel brechen auf bis zu zwei Zeilen um, der volle Titel steht zusätzlich als Tooltip.

### 7.26 Helfer `format.js` und `api.js`, Meldungen (ab 4.4, Korrektur AD1)
Geld-, Datums- und API-Helfer gab es 6–10-mal in den Plugins, teils mit festem `'de-DE'` und ohne Zeitzone (Code-Prüfung 14.12., 1.3/1.6). Jetzt gilt:
**nur die Helfer der Vorlage**, keine eigenen Kopien.
```js
import { formatMoney, formatNumber, formatPercent, formatSize, formatDuration, formatDate, formatTime, formatDateTime,
    formatSince, localDay, isToday, daysFromToday, timeZone } from '../../ld-admin-design/format';
import { apiClient, authHeaders, apiError, apiErrorText, notifyApiError, notifySuccess, notifyError } from '../../ld-admin-design/api';
```
| Helfer | Ergebnis | Regel |
|---|---|---|
| `formatMoney(1234.5)` | „1.234,50 €“ | Sprache des Benutzers, Systemwährung (`{ currency }` überschreibt) |
| `formatNumber(12345.6)`, `formatPercent(12.5)`, `formatSize(1536000)`, `formatDuration(8100)` | „12.345,6“, „12,5 %“, „1,5 MB“, „2 h 15 min“ | Dauer in **Sekunden** wie die Kacheln (7.23) |
| `formatDate(v)`, `formatDate(v, { weekday: true })`, `formatTime(v)`, `formatDateTime(v)`, `formatDateTime(v, { short: true })` | „15.12.2026“, „Di., 15.12.2026“, „14:05“, „15.12.2026, 14:05“, heute „14:05“ sonst „15.12. 14:05“ | Zeitzone des Benutzers |
| `localDay(v)`, `isToday(v)`, `daysFromToday(v)` | „2026-12-15“, true, -3 | Kalendertag in der Zeitzone des Benutzers |
| `formatSince(v, this.$tc)` | „vor 5 min“ | Snippets der Vorlage |

- **Zeitzone:** die des Benutzers (`currentUser.timeZone`); leer oder **UTC gilt als Europe/Berlin** (Testbenutzer standen auf UTC, Anzeige eine Stunde
  zu früh). Zeitpunkte vom Server sind UTC und werden umgerechnet. **Kalendertage** (`'2026-12-15'`: Liefertermin, Fälligkeit) werden nie umgerechnet.
  Am Server speichert jedes Plugin UTC und rechnet Fristen in Europe/Berlin (je Plugin ein Zeit-Helfer, Code-Prüfung 1.6/4.1).
- **Sprache:** immer `session.currentLocale`, nie fest `'de-DE'`. Leere Werte ergeben „–“.
- **API:** `apiClient('/_action/ld-proba').get|post|patch|put|delete(path, body?, options?)` liefert `data`; Header aus `authHeaders()` (Token, JSON,
  `sw-language-id` = **Sprache der Oberfläche**, damit Server-Texte in der Sprache des Benutzers kommen). Für Shopware-Repositories weiter
  `repositoryFactory`. `apiError(error)` → `{ status, code, detail, meta, timeout }` (auch Netzfehler: status 0; `timeout: true` = Zeitüberschreitung, Shopware bricht nach 30 s ab und der Server arbeitet weiter: „Der Server braucht länger als üblich …“, nach dem Neuladen nachsehen statt wiederholen; in diesen Fällen und bei `ERR_NETWORK` steht in `detail` schon der übersetzte Satz, nie der axios-Text; Tests: `tests/api.test.mjs`). `apiErrorText(error, fallback)` → Text für den
  Benutzer (403: „Keine Berechtigung …“, offline: „Keine Verbindung …“). `notifyApiError(error, fallback)` meldet ihn und gibt `apiError` zurück.
- **Meldungen (Korrektur AD3, „Erfolgsmeldung dreifach“):** **Eine Erfolgsmeldung je Aktion**, und zwar von der Komponente, die die Aktion auslöst
  (Knopf, Dialog-Aufrufer). Dienste (`*-api.js`), Dialoge (`ldd-reason-modal` schließt nicht selbst) und Listen nach dem Neuladen melden **keinen** Erfolg.
  Fehler meldet, wer den Fehler fängt, einmal. Zusätzlich verwirft die Vorlage (`installNotifyOnce`, einmal für alle Plugins) eine Einblendung, wenn
  dieselbe Art mit demselben Titel und Text innerhalb von 4 s schon erschien. Das ist ein Sicherheitsnetz, kein Ersatz für die Regel.

### 7.27 Dialog mit Grund `ldd-reason-modal` (ab 4.4, Korrektur AD2)
Für jede Aktion, die einen **Grund** braucht (Zurückgeben, Problem melden, Anhalten, Lieferant wechseln, Stornieren, Notiz; Konzept §11.4 „Weg verlassen mit Grund“).
Ersetzt die gleich gebauten Dialoge in Ordo, Opus und Proba.
```html
<ldd-reason-modal v-if="ask" :title="$tc('…backTitle')" :text="$tc('…backText')" :confirm-label="$tc('ldd-design.stationActions.back')"
    :presets="[{ value: 'bleed', label: 'Beschnitt fehlt' }]" :busy="saving" :error="error"
    @confirm="({ reason, preset }) => back(reason)" @close="ask = false">
    <mt-select v-model="target" … />   <!-- Zusatzfelder im Slot -->
</ldd-reason-modal>
```
- Feld „Grund (Pflicht)“ mit Hilfetext; ohne Text (Leerzeichen zählen nicht) bleibt der Knopf gesperrt. `required: false` für Notizen, `min-length`,
  `maxlength` (1000), `variant: 'critical'` für Stornieren. `presets` = Schnellauswahl als Filterchips, füllt das Feld (Text änderbar).
- Strg+Enter bestätigt. Der Dialog schließt **nicht** selbst: Das Plugin schließt ihn nach Erfolg (eine Meldung, 7.26) und zeigt Server-Fehler in
  `error` (bleibt im Dialog). `can-confirm` sperrt zusätzlich, z. B. solange im Slot kein Ziel gewählt ist.

### 7.28 Protokoll `ldd-timeline` (ab 4.4, Korrektur AD2)
Zeitleiste für Protokolle (Akte, Änderungen an Stationen und Regeln). Laden und Übersetzen bleiben im Plugin.
```html
<ldd-timeline :entries="[{ at, who, text, reason?, detail?, icon?, state?, to? }]" :loading="loading" :error="error" :limit="5" group-by-day />
```
- Neueste zuerst, Zeit in der Zeitzone des Benutzers (heute nur Uhrzeit). `text` = was geschah, `reason` als Zitat, `detail` klein (z. B. „Priorität: 0 → 10“),
  `state` färbt den Punkt (immer mit Text), `to` verlinkt. `limit` zeigt die ersten n und „Alle n Einträge anzeigen“.
- In der Akte steht das Protokoll im eingeklappten Abschnitt „Protokoll“ (7.31), nicht offen.

### 7.29 Seiten- und Listenrahmen `ldd-page`, `ldd-detail-page`, `ldd-entity-list` (ab 4.4, Korrektur AD2)
Für **Einrichtungs- und Verwaltungsseiten** in der Shopware-Administration (nicht für Arbeitsplätze, dort `ldd-workspace-frame`). Aus Mensuras
`lm-page`/`lm-detail-page`/`lm-entity-list`, die Vectura fast gleich nachgebaut hat.
- **`ldd-page`**: Smart-Bar mit Titel und Anzahl, „Markieren“, Slot `actions`, `search-bar`, Reiter aus `tabs` (`[{ name, label, icon, route?|to? }]`,
  mit Ziel springt der Reiter, sonst `@select`). Inhalt mit 24 px Rand für Kopfkarte und Reiter.
- **`ldd-detail-page`**: Smart-Bar mit Abbrechen/Speichern (`v-model:save-success`), Sprachwechsler (`language-switch` false für Entitäten ohne
  Übersetzung), Kopfkarte (7.5) mit Slots `header-meta`, `header-chips`, `header-stats`, `header-actions` (z. B. `ldd-workplace-jump`), Reiter, Slot mit
  `active`. Neue Datensätze in der Systemsprache. Tastenkürzel Strg+S legt die Seite selbst fest.
- **`ldd-entity-list`**: Erklärkarte, Filterchips mit Zahlen (`filters: [{ name, label, filters: () => [Criteria…] }]`, der erste ist „Alle“), Liste mit
  Namensspalte (Icon-Kachel, Link, `subline-of`), Status (`status-of`), Aktionsmenü (Bearbeiten bzw. „Ansehen“ ohne Recht, `item-actions`, Kopieren mit
  `cloneable`, Löschen mit Nachfrage), leere Zustände (Suche, Filter, noch keine; Slot `empty-actions` z. B. für Einrichtungsschritte). Rechte über
  `privilege-prefix` (`.creator`/`.editor`/`.deleter`) oder `privileges`. Seit 4.6 (§11.10) fehlen „Anlegen“ (Smart-Bar und Leerzustand) und
  „Kopieren“ ohne Recht ganz, statt grau gesperrt zu sein; „Löschen“ bleibt im Menü gesperrt sichtbar. Texte des Plugins unter `snippet` (placeholderSearch, buttonAdd, emptyTitle,
  emptySubline, confirmDelete, deleteError, info.title, info.text); fehlende kommen allgemein aus der Vorlage.

### 7.30 Aufbau einer Station: Kopf, Stationsleiste, Arbeitsfeld, Zusatzinfos (ab 4.4, Korrektur AD3, Konzept §11.10)
Benutzer 14.12.2026: Jeder Arbeitsplatz sieht **nur das Nötige**, der Rest ist eingeklappt; **dieselbe Linie und dieselben Begriffe** an jeder Station;
**stationsspezifische Funktionen immer an derselben Stelle**. Jede Station und jede Akte ist deshalb gleich aufgebaut:
```
┌ Kopf (Rahmen): Pfad Arbeitsplatz › Station · Datum/KW/Uhrzeit/Datenschluss (7.33) · Glocke ─────────────────────┐
│ Überschrift = Name der Station aus der Leiste (keine doppelte Überschrift)            [Öffnen in … ▾] (nur Akte) │
├ Stationsleiste ldd-station-bar (eine Zeile, direkt unter der Überschrift) ─────────────────────────────────────────┤
│  links: [Filter (2 aktiv) ▾] Zurücksetzen [Suchen oder scannen …]      rechts: [Sonderfunktion] [Sonderfunktion] [Werkzeuge ▾] │
├ „? Erklärung anzeigen“ (eingeklappt) ──────────────────────────────────────────────────────────────────────────────┤
├ Arbeitsfeld: Liste bzw. Akte, nur die Felder, die die Station braucht ────────────────────────────────────────────┤
│  Eintrag: Nummer · Kunde · Termin · Stand          Aktionsleiste ldd-station-actions (kompakt bzw. in der Akte):    │
│                                                    [Hauptschritt ●] [Zurück] [Problem] [Wiedervorlage] [Mail][Anrufen] [⋯] │
├ Weitere Angaben (ldd-sections, eingeklappt, feste Reihenfolge) ────────────────────────────────────────────────────┤
│  ▸ Auftrag & Positionen  ▸ Zahlung  ▸ Versand  ▸ Rechnung  ▸ Notizen  ▸ (eigene)  ▸ Protokoll  ▸ Hilfe              │
└────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┘
```
**Stationsleiste `ldd-station-bar`** im Slot `station-bar` des Rahmens (steht unter der Überschrift, vor der Erklärung):
```html
<template #station-bar>
    <ldd-station-bar name="proba-eingang" :active-filters="2" filter-summary="Datencheck: Fehler · Zahlung: offen"
        :tools="[{ key: 'check', label: 'Datencheck', icon: 'regular-search' }, { key: 'tools', label: 'Prüfwerkzeuge', icon: 'regular-tools' }]"
        @tool="onTool" @reset-filters="resetFilters">
        <template #search>…ein Suchfeld…</template>
        <template #filters>…Filterchips, Auswahlfelder (eingeklappt)…</template>
    </ldd-station-bar>
</template>
```
- **Links Filter und Suche.** Filter stehen **eingeklappt** hinter „Filter“; die Zahl zeigt, wie viele aktiv sind, „Zurücksetzen“ steht daneben, und
  `filter-summary` nennt sie zugeklappt. So wirkt kein Filter verdeckt (Befund 6). Offen/zu merkt sich der Browser je `name`. Vorfilter wie „Heute fällig“
  sind Filter wie alle anderen (zählen in `active-filters`), keine eigene Knopfzeile. Reiter mit Zahl (Pecunia) bleiben Leisteneinträge, nicht Filter.
- **Rechts die Sonderfunktionen der Station** (`tools`, erste zwei als Knöpfe, weitere im Menü „Werkzeuge“; Slot `tools` z. B. für die Maschinenwahl
  mit `ldd-picker`). `edit: true` blendet ein Werkzeug bei „Nur ansehen“ aus. Belegung (Vorschlag d, Bedienungsprüfung 14.12.):

  | Plugin | Sonderfunktionen rechts |
  |---|---|
  | Proba | Prüfwerkzeuge, Datencheck |
  | Opus | Maschine (ldd-picker im Slot), Sammelform/Charge |
  | Vectura | Paketdienst, Etikett drucken, Teillieferung |
  | Pecunia | DATEV-Export, OP-Liste, Mahnlauf |
  | Ordo | Lieferantenbestellung, Kacheln anpassen (Startseite) |
- Was nur für **einen** Eintrag gilt (Prüfliste, Teilmenge), steht nicht in der Stationsleiste, sondern im Dialog des Hauptschritts.
- **Gemeinsame Knöpfe** stehen getrennt davon an ihrem festen Platz am Eintrag (Aktionsleiste, 7.20): nie in der Stationsleiste.
- **Überschrift** = Name der Station aus der Leiste, einmal. Seit 4.6 setzt der Rahmen ihn selbst, wenn die Seite über eine Ordo-Station
  geöffnet ist (sonst gilt Prop `heading`); ein Plugin muss den Stationsnamen nicht mehr durchreichen. Kein eigener Kopf im Plugin (z. B. „Maschine wählen“ als
  Titel): die Maschine ist ein Werkzeug der Stationsleiste.
- **Erklärung:** der Rahmen zeigt `info` seit 4.4 eingeklappt („Erklärung anzeigen“), auch beim ersten Besuch; im Hilfemodus offen (7.21). Lange
  Erklärtexte in der Seite (z. B. „Sammelversand“, „Wie das Mahnwesen arbeitet“) gehören in `ldd-section kind="help"` oder `ldd-help-hint`.
- **Begriffe:** Knöpfe und Überschriften nach 7.16; die gemeinsamen Knöpfe heißen überall gleich (Texte aus der Vorlage).

### 7.31 Zusatzinfos eingeklappt `ldd-section` (ab 4.4, Korrektur AD3)
Was die Station nicht braucht, steht **unten**, **eingeklappt**, in **fester Reihenfolge**: Auftrag & Positionen · Zahlung · Versand · Rechnung · Notizen ·
eigene Abschnitte · Protokoll · Hilfe (`SECTION_KINDS` in `constants.js`; Titel und Icon kommen über `kind` aus der Vorlage).
```html
<ldd-sections>
    <ldd-section kind="order" name="vectura-korb" :summary="itemsShort">…</ldd-section>
    <ldd-section kind="payment" name="vectura-korb" summary="Bezahlt · 1 Nachberechnung">…</ldd-section>
    <ldd-section kind="shipping" name="vectura-korb" default-open>…</ldd-section>      <!-- die Station darf EINEN Abschnitt offen vorgeben -->
    <ldd-section kind="log" name="vectura-korb" :count="log.length"><ldd-timeline :entries="log" :limit="5" /></ldd-section>
</ldd-sections>
```
- Zugeklappt zeigt der Kopf Titel, Zahl (`count`) und eine Zeile `summary`, damit man ohne Öffnen sieht, ob sich ein Blick lohnt. `state` warn/err
  setzt einen farbigen Rand links (immer mit Wort in `summary`).
- **Offen vorgeben** darf die Station genau einen Abschnitt (`default-open`; Logistik: Versand, Buchhaltung: Zahlung). Danach gilt die Wahl des
  Benutzers (Browser, je `name` und `kind`). Inhalt wird erst beim ersten Öffnen gebaut (`lazy`): Ladeaufrufe laufen dann erst.
- Fremdbereiche (z. B. Ordo-Seitenpanel in Vectura/Opus, 7.17) folgen derselben Regel: Kopf mit Mail/Anrufen und Aktionsleiste offen, „Zahlung“,
  „Nachberechnungen“, „Rechnung“, „Notizen“, „Letzte Einträge“ als `ldd-section` eingeklappt; die Wegleiste (`ldd-order-path`) nur zur offenen Position.
- `ldd-sections` setzt die Überschrift „Weitere Angaben“ (`plain` ohne). Kein Abschnitt ohne Inhalt: leere Bereiche (keine Reklamationen, keine
  Lieferantenpositionen) entfallen ganz, statt offen „Keine …“ zu zeigen.

### 7.32 Sandbox-Band `registerSandboxBand` (ab 4.5)
Ein gelbes Band „SANDBOX – nur Test“ fest oben in der Mitte über jeder Seite der Administration (nicht klickbar). Es erscheint **je Seite nur einmal**, auch wenn mehrere Plugins es melden; die Plugins bauen kein eigenes Band mehr.
```js
import { registerSandboxBand } from './ld-admin-design/sandbox-band';
registerSandboxBand({ key: 'vectura', isActive: async () => (await api.get('/sandbox')).data?.data?.active === true, help: 'Text für den Tooltip' });
```
- Jedes Plugin meldet sich mit eigenem `key` und eigenem Schalter (`isActive`, Ja/Nein); das Band steht, sobald eine Quelle „ja“ meldet, der Tooltip zeigt die `help`-Texte aller aktiven Quellen.
- Seit 4.25.7 verdeckt das Band keine Knöpfe: Solange es steht (`html.ldd-has-sandbox`), beginnen die Kopfleiste des Arbeitsplatzes und die Kopfzeile der Shopware-Seiten darunter. Plugins setzen oben in der Mitte nichts Festes hin.
- Geprüft wird kurz nach dem Start, nach der Anmeldung und bei Seitenwechseln (höchstens einmal je Minute); ohne Antwort oder Anmeldung kein Band. Zustand teilen alle Plugin-Kopien über `window.ldAdminSandbox`.
- Umstellung: eigenes Band (`sandbox-band.js` des Plugins) löschen, `registerSandboxBand` mit dem bisherigen Abruf aufrufen.

### 7.33 Kopf des Arbeitsplatzes: Datum, Uhrzeit, Datenschluss, Kalender `ldd-workspace-clock` (ab 4.6, §11.12)
Benutzer 14.12.2026: „Datum und Uhrzeit, sowie ggf. der Countdown bis zum Datenschluss […] im Head des Arbeitsplatzes“, Datum zum Klicken mit
Kalender-Overlay. Fester Teil der Kopfleiste von `ldd-workspace-frame` (also auch in gerahmten Shopware-Seiten, 7.22), rechts vor „Nur ansehen“
und Glocke, auf jeder Seite gleich. **Plugins tun nichts**; der Baustein steht nicht in ihren Vorlagen.
```
… Pfad …   [Suche]   📅 Di., 15.12. KW 51   10:12   ⏳ Datenschluss in 1 h 18 min   🔔
```
- **Uhrzeit** immer Europe/Berlin, springt genau zur vollen Minute weiter; abgeglichen mit der Serverzeit aus Mensuras Antwort (`now`).
- **Datenschluss** aus Mensura `GET /api/_action/ld-mensura/data-cutoff` (Mensura INTEGRATION.md 10). Der Kopf rechnet nichts selbst:
  `day = today` → „Datenschluss in 2 h 05 min“ (unter 60 min „45 min“), in der **letzten Stunde Hinweisfarbe** (`--ldd-warn`, Rand `--ldd-warn-dot`);
  `tomorrow` → „Datenschluss morgen 11:30“; `later` → „Datenschluss Mo 11:30“ (Wochentag des `deadline`). Tooltip erklärt den Datenschluss.
  Zwischengespeichert bis `deadline` (für alle Plugin-Kopien in `window.ldAdminClock`), danach und beim Zurückkehren in den Tab neu gefragt; Fehler
  werden 10 min gemerkt. **Ohne Mensura** (Bundle `LdMensura` nicht aktiv: es wird gar nicht gefragt, also keine 404) oder bei Fehler entfällt der
  Countdown, Datum und Uhrzeit bleiben.
- **Kalender:** Klick aufs Datum öffnet einen Monatskalender (Klappfenster unter dem Datum): Wochen mit KW, Mo–So, **heute** mit Rahmen
  `--ldd-accent`, Blättern ‹ ›, „Heute“, Schließen mit **Esc** oder **Klick daneben**. Quelle Ordo `GET /api/_action/ld-ordo/calendar/days?from=&to=`
  (Ordo-Vertrag 1.29, 5.19.3; je Monat einmal gefragt). Unter dem Raster die besonderen Tage des Monats mit Wort (`label`) und eine Legende;
  darunter die Quelle („aus Ordo → Einrichtung → Kalender (Bayern)“). **Ohne Ordo** nur Wochenenden („Ohne Ordo: nur Wochenenden“).
- **Schmal:** unter 1200 px ohne KW, unter 700 px nur Uhrzeit und Datenschluss (das Datum entfällt, der Kalender damit auch).

**Muster „Kalender“** (gleich in der Ordo-Einrichtung, Reiter „Kalender“, und in Widgets):
| Tag | Darstellung |
|---|---|
| Feiertag (`holiday`) oder arbeitsfrei (`off.work`, kein Wochenende: Betriebsurlaub, Brückentag) | Markenfarbe getönt 28 %, fett |
| teilweise frei (eine andere Art in `off`, z. B. nur produktions- oder versandfrei) | Markenfarbe getönt 10 %, Rand gestrichelt |
| Wochenende | `--color-background-tertiary-default`, Text sekundär |
| heute | Rahmen 2 px `--ldd-accent` |
| Tage anderer Monate | blass |
Farbe nie allein: Titel am Tag (`label`), Liste der besonderen Tage und Legende nennen das Wort.

### 7.34 Startseite aus Widgets: `ldd-widget-grid`, `ldd-widget`, `ldd-widget-catalog`, `ldd-widget-settings` (ab 4.6, §11.11)
Benutzer 14.12.2026 (W1 b): Jeder baut seine Startseite aus Widgets einer Bibliothek selbst; nur **„Jetzt zu tun“ bleibt fest oben**. Aufgabenteilung:
**Ordo** liefert Bibliothek, Vorlagen je Arbeitsplatz, Daten und Speichern (`user_config`), die **Plugins** liefern Widgets (wie die Kacheln 7.23, ergänzt
um Größe und Einstellungen), **Admin-Design** nur diese Bausteine (reine Anzeige, speichern nichts).

**Datenformen** (abgestimmt mit Ordo `contract/widgets`, 15.12.2026)
- **Widget** (Ordo `GET /_action/ld-ordo/widgets?workspaceId=` → `{ workspaceId, custom, template, mayTemplate, generatedAt, items: [Widget] }`): `{ id, key, plugin, area,
  label, description?, icon?, size: 'S'|'M'|'L', sizes: [], required? (nur `ordo.now` „Jetzt zu tun“), kind? ('tile'|'clock'|'countdown'|'holidays'|
  'note'|'weather'|'station'), settings: { period?, stationId?, mine?, text? }, settingsSchema?: [{ name, type: 'period'|'station'|'mine'|'select'|
  'bool'|'text', label?, options?: [{ value, label }], default? }], to?, data: Kachel (7.23) oder null }`. Größen groß oder klein geschrieben.
- **Katalog** (Ordo `GET /widgets/catalog`): `{ areas: [{ key, label }], widgets: [Widget ohne id, settings, data] }`. Ordo liefert die Bereiche
  mit Namen und Reihenfolge (`general`, `service`, `artwork`, `production`, `logistics`, `accounting`, `chef`). Ohne `areas` nimmt die Vorlage
  dieselben Schlüssel (dazu `all` Für alle) mit eigenen Texten. Texte (auch `label` im `settingsSchema`) dürfen Snippet-Schlüssel sein.
- **Einstellung `station`:** Ordo gibt die `options` fertig mit (genau eine Station je Stations-Widget, kein „Alle Stationen“); nur ohne `options`
  baut der Baustein die Auswahl aus der Leiste, dann mit „Alle Stationen“.
- **Speichern** macht Ordo (`POST /widgets/layout` je Benutzer bzw. `POST /widgets/template` je Arbeitsplatz, Zurücksetzen mit `DELETE`; Vertrag
  Ordo admin-api.md 5.20); die Seite baut Ordo selbst
  (`lo-widget-home` über `workspaceHomeRoutes({ component })`) im `ldd-workspace-frame`.

**Größen**
| Größe | Raster | zeigt |
|---|---|---|
| **S** Zahl | 1 Spalte | Wert mit Einheit, Kurztext, Vergleich |
| **M** Liste | 2 Spalten | dazu bis 8 Zeilen `rows` (Zeile mit `to` klickbar, wenn das Widget selbst kein Ziel hat) |
| **L** Diagramm | 2 Spalten, doppelt hoch | dazu Balken aus `series` (bis 31 Punkte) und bis 5 Zeilen |
Spalten ab 200 px, so viele, wie passen; Lücken füllt das Raster (dichtes Packen). Unter 600 px eine Spalte.

```html
<div class="ldd-workspace-frame__head">
    <h1 class="ldd-workspace-frame__heading">Mein Tag</h1>
    <mt-button variant="secondary" size="small" @click="editing = !editing">{{ editing ? 'Fertig' : 'Startseite bearbeiten' }}</mt-button>
    <mt-button v-if="editing" variant="secondary" size="small" @click="catalogOpen = true">Widget hinzufügen</mt-button>
</div>
<ldd-widget-grid :items="items" :editing="editing" @update:items="items = $event; saveLayout()">
    <template #item="{ item }">
        <ldd-widget :widget="item" :loading="loading" :editing="editing"
            @open="go" @settings="settingsItem = $event" @remove="remove" @resize="(size, widget) => resize(widget, size)">
            <!-- eigene Inhalte je kind (clock, note, weather …) im Slot; ohne Slot zeigt der Rahmen die Kachel aus `data` -->
        </ldd-widget>
    </template>
</ldd-widget-grid>
<ldd-widget-catalog v-model:open="catalogOpen" :widgets="catalog.widgets" :areas="catalog.areas" :active="items.map((w) => w.key)" @add="add" />
<ldd-widget-settings v-if="settingsItem" :widget="settingsItem" @save="saveSettings" @close="settingsItem = null" />
```
- **`ldd-widget`**: nimmt das Ordo-Widget als Ganzes (`widget`, Daten aus `widget.data`) oder einzelne Props `title`, `size`, `sizes`, `required`, `state`,
  `to` (ganze Fläche klickbar außer im Bearbeiten-Modus), `data`/`tile`, `empty` (Text für den ruhigen leeren Zustand); einzelne Props gehen vor.
  Kopf mit Icon, Titel, Zahnrad (nur mit `settings`) und ✕ Entfernen (nur im Bearbeiten-Modus, nie bei `required`; dort ein
  Schloss mit Tooltip „Pflicht-Widget“; bei `movable` seit 4.25.4 ohne Schloss). Im Bearbeiten-Modus Größenwahl S/M/L (nur die `sizes` des Widgets), gestrichelter Rand, kein Sprung ins Ziel.
  `state` färbt wie die Kacheln (warn/err Rand und Wert, ok grüner Rand links). Fehler: „Gerade nicht verfügbar“ nur in diesem Widget; ohne Daten „Keine Daten“.
  Slot default für eigene Inhalte (Wetter, Notizzettel) mit `{ size, data, loading, error }`. Ereignisse `open(to)`, `settings(widget)`, `remove(widget)`, `resize(size, widget)`.
- **Gruppen** (ab 4.17, „Mein Tag“ nach Arbeitsplatz, 7.20): `:groups="[{ id, title, icon }]"` und je Widget `group`; Überschrift je Gruppe, Verschieben nur innerhalb der Gruppe, „Jetzt zu tun“ (Pflicht, ohne Gruppe) bleibt ganz oben.
- **Frei anordnen (ab 4.24, Benutzer 25.12.: „Boxen verschieben, damit jeder seine individuelle Startseite gestalten kann“):** `:arrangement="'grouped' | 'free'"` und `@update:arrangement`. Ohne die Eigenschaft alles wie bisher. Gesetzt:
  - Verschieben **ohne Bearbeiten-Modus**: Griff erscheint beim Überfahren und bei Tastaturfokus (ohne Maus immer, zurückhaltend). Ein normaler Klick öffnet weiter das Ziel; Größe und Entfernen nur im Bearbeiten-Modus.
  - Eine Box in eine **andere Gruppe** meldet `'free'` und behält die sichtbare Reihenfolge: ein gemeinsames Raster ohne Überschriften, die Gruppe steht klein an der Box. Zurück im Bearbeiten-Modus mit „Nach Arbeitsplatz ordnen“.
  - Einfügemarke zeigt, wohin die Box fällt; nach jeder Änderung 12 s lang „Rückgängig“.
  - Finger/Stift: **kurz am Griff halten**, dann ziehen; Wischen scrollt weiter. Tastatur: Pfeiltasten wie bisher.
  - `required` bleibt fest oben („Jetzt zu tun“, Entscheidung 14.12.). `movable: true` an einem Pflicht-Widget (z. B. „Meine Aufgaben“): verschiebbar, nicht entfernbar. Das speichernde Plugin darf Pflicht-Widgets dann nicht wieder nach vorn sortieren.
  - Speichern macht das Plugin: beide Ereignisse (`update:arrangement` kommt **vor** `update:items`). Schlägt es fehl, setzt das Plugin `items` und `arrangement` zurück und meldet den Fehler. `drag-start`/`drag-end` (mit Widget-ID) rahmen das Ziehen mit Zeiger ein: währenddessen nicht neu laden.
- **`ldd-widget-grid`**: Ziehen mit der Maus; Tastatur: Griff (links oben) fokussieren, Pfeiltasten verschieben (Ansage für Screenreader).
  **Pflicht-Widgets stehen immer vorn** (Reihenfolge erzwingt das Raster), lassen sich nicht ziehen, und nichts lässt sich davor schieben.
  `items`: `[{ id, size, required }]` (gern die Ordo-Widgets selbst). Meldet nur `update:items` (neue Liste) und `move({ id, from, to })`;
  Entfernen und Größe meldet `ldd-widget`; speichern tut Ordo. Slot `after` z. B. für eine Kachel „+ Widget hinzufügen“.
- **`ldd-widget-catalog`**: Dialog „Widget hinzufügen“ mit Suche (Name, Kurztext, Bereich), Bereich-Chips mit Zahl und Gruppen je Bereich; Größe wählbar,
  wenn das Widget mehrere kennt. Schon vorhandene sind markiert („Schon auf der Startseite“, außer `multiple`), Pflicht-Widgets erscheinen nicht.
  Props `widgets`, `areas`, `active` (Schlüssel auf der Seite; `added` geht auch). `@add(key, size)` lässt den Dialog offen, „Fertig“ schließt
  (`update:open` false und `close`). Die Rechte prüft der Server: die Bibliothek enthält nur Erlaubtes.
- **`ldd-widget-settings`**: Formular aus `settingsSchema` (Werte aus `settings`): `text` Textfeld (Notiz), `period` Heute/Diese Woche/Dieser Monat, `station` Auswahl aus den Ordo-Stationen der Leiste
  (oder `options`, „Alle Stationen“ = null), `mine`/`bool` Schalter („Nur meine“), `select` mit `options`. `@save({ id, settings })`.
- **Startseite bearbeiten** bleibt ein Knopf in der Kopfzeile der Startseite (wie „Kacheln anpassen“ 7.23); „Zurücksetzen“ holt die Vorlage des Arbeitsplatzes.
  Klick auf ein Widget führt immer in die passende, vorgefilterte Liste oder Station (`to`).

### 7.35 Dringlichkeit je Position: `ldd-urgency-chip`, Ampel im Kopf (ab 4.7, Testtag 15.12. Punkt 7)
Gemeinsames Muster für Ordo, Opus, Vectura, Proba: an **jeder Position** (Listen, Stationen, Akten) steht die gebuchte Produktionszeit sichtbar, die **Farbe** folgt der Restzeit.
```html
<ldd-urgency-chip :days="item.productionDays" :due="item.dueDate" />   <!-- „Express 0,5 AT“ rot · „1 AT“ gelb · „2 AT“ neutral -->
```
- **Stufe** (`urgencyLevel` in `urgency.js`): **rot** = heute fällig, überfällig oder höchstens 0,5 AT gebucht; **gelb** = morgen fällig oder höchstens 1 AT; sonst neutral. Maßgeblich ist die Restzeit bis Versandtermin bzw. Datenschluss (Kalendertage, Europe/Berlin): auch ein 5-AT-Auftrag wird rot, wenn er liegen geblieben ist. Farben nur aus den Warn-/Fehler-Tokens (`--ldd-warn*`, `--ldd-err*`), nie frei gewählt.
- Chip immer mit **Text** (nie nur Farbe); Tooltip nennt Stufe und Termin. **Pulsieren nur bei rot**, sehr dezent (Deckkraft 1 → .72), **aus bei „Bewegung reduzieren“** (`prefers-reduced-motion`). `quiet` zeigt nur dringende Positionen. Ohne `days` und `due` erscheint nichts.
- **Sortierung „dringend zuerst“** als Vorgabe in Stationslisten: `byUrgency` bzw. `urgencyRank` ({ days, due }) aus `urgency.js`.
- Die **Produktionszeit** (AT) kommt aus Mensura, der Termin aus dem Auftrag; die Vorlage bleibt datenfrei.
- **Ampel im Kopf** (`ldd-workspace-clock`, neben dem Datenschluss): „● 2 ● 5“ = dringende (rot) und bald fällige (gelb) Positionen des **eigenen Arbeitsplatzes**; ohne Treffer nicht sichtbar. Die Zahlen liefern Quellen, die Plugins anmelden:
```js
import { registerUrgencySource } from './ld-admin-design/urgency';
registerUrgencySource({ key: 'ordo', load: async () => ({ red: 2, yellow: 5 }), open: (level) => router.push({ name: 'ld.ordo.station', query: { urgency: level } }) });
```
  Ein Klick öffnet über `open(level)` die gefilterte Liste der dringendsten Stufe; `load` wird alle 2 Minuten, bei Seitenwechsel und bei neuen Quellen abgefragt. Mehrere Quellen werden addiert.

### 7.36 Bestellung immer als Akte: `orderTarget`, `registerOrderOpener`, `ldd-shopware-order-button` (ab 4.8, Testtag A5)
Im Arbeitsplatz wird eine Bestellung als **Akte** (Ordo) gezeigt, nicht als Shopware-Bestellansicht. Ein gemeinsames Link-Ziel sorgt dafür, dass alle Stellen dasselbe öffnen.
```js
import { registerOrderOpener, orderTarget } from './ld-admin-design/orders';
registerOrderOpener(({ orderId, lineItemId }) => ({ name: 'ld.ordo.file', params: { id: orderId } }));   // nur Ordo, einmal
this.$router.push(orderTarget({ orderId, lineItemId }));                                                  // Widgets, Suche, Plugins
```
- `orderTarget({ orderId, lineItemId })` liefert die Akte, wenn ein Öffner angemeldet ist (und eine Route zurückgibt), sonst wie bisher `sw.order.detail.general`; ohne `orderId` null. Das Vectura-Ziel in `constants.js` (Sprungmenü) nutzt es bereits.
- `<ldd-shopware-order-button :order-id>`: sichtbar **nur für Admin und Benutzer mit `ld_ordo.chef` oder `ld_pecunia.payment`** (`privileges` überschreibbar); öffnet `#/sw/order/detail/<id>/general` per `window.open(url, 'ld-shopware-backend')`. Ein fester Fenstername heißt: ein weiterer Klick wechselt nur die Bestellung im vorhandenen Backend-Tab und holt ihn nach vorn; der Arbeitsplatz bleibt offen.
- Das ersetzt nicht `registerFramedPage` (7.22): das zeigt eine Shopware-Seite im Rahmen ohne Shopware-Menü (Fallback/Chef-Vollansicht), `orderTarget` wählt dagegen das Ziel (Akte statt Shopware). Der Knopf ist kein Sicherheitsmerkmal; Mitarbeiter ohne Recht sperrt Ordo serverseitig (Umleitung sw.order.detail → Akte).

### 7.37 Leiste aufräumen und Stationskopf (ab 4.9, Testtag A3, L1–L5)
- **Zähler auch für ausgeblendete Einträge (L1):** `loadNav` gibt je Arbeitsplatz zusätzlich `counts` (die rohen Zähler je Eintrag aus `counts()`) mit. Eine Station vom Typ „Liste“, deren Eintrag der Arbeitsplatz in seiner eigenen Leiste ausblendet (ersetzt durch ein anderes Plugin, z. B. `shipping`), nimmt die Zahl daraus; Vorrang hat der Zähler aus `entries`.
- **Erledigtes zählt nicht als Arbeit (L2):** Ein Eintrag (`registerWorkspace` `entries`/`counts`) oder das Ergebnis von `counts` eines Stationstyps darf `info: true` tragen. Die Zahl steht dann **grau, ohne Hervorhebung**, geht **nicht in die Summe des Arbeitsplatzes** ein und löst keinen Warnton aus. Die Plugins setzen es selbst, z. B. „Heute versendet“, „Übergabe“, „Archiv“, „Rechnungen“, „Kundenkonten“, „DATEV-Export“, „OP-Liste“.
- **Lange Gruppen einklappen (L4):** Hat ein Arbeitsplatz ab **6 Stationen**, stehen die ohne Arbeit (Zahl 0, keine Zahl oder graue Info-Zahl, nie die aktive) unter „+N ohne Arbeit“ (mindestens 2); ein Klick zeigt sie, „Nur Stationen mit Arbeit“ klappt zurück. Der Zustand wird je Benutzer im Browser gemerkt. Bei mehreren Arbeitsplätzen ist nur der Arbeitsplatz der aktuellen Seite aufgeklappt (Vorgabe, wie bisher).
- **Eine Startseite (L5):** Hat der Benutzer genau **einen** Arbeitsplatz, entfällt „Startseite“ oben; der Arbeitsplatzkopf führt auf dieselbe Seite.
- **Stationskopf `ldd-station-head` (L3):** ein Seitenkopf für Stationsseiten, die der Rahmenkopf nicht liefert: Titel mit Zahl (`count`, `count-info` grau), optional `subtitle`, darunter `ldd-station-bar` (Slots `search`, `filters`, `tools`, Prop `tools`, Ereignisse `tool`, `reset-filters`), zuunterst die eingeklappte Erklärkarte (`info`). Im `ldd-workspace-frame` steht der Titel schon im Rahmenkopf: dort nur `ldd-station-bar` im Slot `station-bar` (7.30).

### 7.38 Ein Weiter-Knopf an jeder Station: `ldd-next-step` (ab 4.10, Testtag 20.12.)
Benutzer 20.12.2026: Der Knopf zur Weiterleitung oder Freigabe an die nächste Station soll in allen Stationen und Arbeitsplätzen **gleich aussehen, am gleichen Platz stehen und gleich heißen**.
```html
<ldd-next-step :next="{ label: 'Verpackung', final: false }" :targets="[{ key: 'back', label: 'Datenprüfung', reasonRequired: true }]"
    :checks="[{ key: 'ok', label: 'Alles geprüft' }]" :substeps="[{ key: 'start', label: 'Start', icon: 'regular-play', done: started }]"
    requires-substeps @substep="onSubstep" @next="({ target, reason, checks }) => weiter(target, reason)" />
```
In der Aktionsleiste (7.20) genügt `{ key: 'forward', main: true, next: { label, final }, targets, checks, substeps }`: Die Leiste setzt dann `ldd-next-step` an die feste erste Stelle und
führt `handler` bzw. `@action` mit `{ key, reason, target, checks }` aus.
- **Name:** immer „Weiter an <Station>“; an der letzten Station (Versand) „Abschließen“ (`next.final`); kompakt in Listenzeilen „Weiter“ mit vollem Namen im Tooltip. Namen wie „Für Produktion freigeben“, „Fertig“, „Übergeben“, „Status ändern“ als Hauptknopf entfallen.
- **Platz und Aussehen:** genau **ein** Hauptknopf (primär, Pfeil bzw. Haken) je Station/Akte, in der Aktionsleiste an erster Stelle. Fachaktionen (Paketschein erstellen, Datenprüfung) sind sekundär daneben.
- **Nebenschritte** (Start, Prüfung beginnen): `substeps`, sekundär links vom Hauptknopf, nur bis `done`; `requires-substeps` sperrt den Hauptknopf (Tooltip „Erst „Start“ ausführen“).
- **Dialog** nur wenn nötig (Prüfpunkte, mehrere Ziele, Pflichtnotiz), sonst führt der Klick direkt aus. Aufbau immer gleich (auf `ldd-reason-modal`): Titel · Kurzinfo · Prüfpunkte (Pflichtpunkte sperren) · Ziel (nur bei Verzweigung, Vorgabe „Regelweg“) · Notiz · Abbrechen / Bestätigen. Weicht das Ziel vom Regelweg ab oder verlangt es `reasonRequired`, ist die Notiz Pflicht. Der Dialog bleibt bei Fehlern offen (`error`).
- **Letzte Station:** „Abschließen“ (Haken), sonst gleich. **Verzweigung** (Ordo `back`/`move` targets, Reklamation „Entscheiden“ mit eigenen Zuständen): derselbe Knopf, die Ziele stehen im Dialog. **Zwei Schritte (Proba):** ein Knopf „Weiter an Produktion“, die Freigabe ist ein Pflichtpunkt im Dialog; das Plugin ruft dahinter beide Schritte nacheinander auf.
- **Daten:** Ordo Vertrag 5.13: `forward.next { label, stationIds[], final }` (Ergänzung in 1.39), `targets` an `back`/`move`; Schreiben `POST …/position/{id}/action/{key}` mit `{ reason?, target? }`. Die Komponente ruft selbst nichts auf.

### 7.40 Begriffsverzeichnis, Teil 2: Sachen, Übergänge, Dialogknöpfe (ab 4.12, Testtag 20.12.)
Benutzer 20.12.2026: Begriffe, die Stationen oder Arbeitsplätze übergreifen, heißen **überall gleich** (ergänzt 7.16 und die Regel vom 14.12.). Gilt für alle sichtbaren Texte (Snippets,
Tooltips, Hilfen, Meldungen), nicht für technische Schlüssel. Die Plugins gleichen ihre Snippets beim Einbau von `ldd-next-step` (7.38) an. Neue Paare melden die Sitzungen an Admin-Design.
**Status: gilt (Entscheidung des Benutzers 20.12.2026: „Arbeitsgang“ statt „Job“, „Auftrag“ entfällt zugunsten von „Bestellung“ und „Akte“, „Verpackung“ statt „Sammelstation“; ergänzt am 22.12.2026, siehe „Wörter seit 22.12.“: „Arbeitsauftrag“ statt „Job“, „Arbeitsgang“ statt „Prozess“).**

**Sachen** (ein Wort je Sache)
| Sache | Begriff (de-DE) | en-GB | nicht mehr |
|---|---|---|---|
| Was der Kunde im Shop bestellt hat (Bestellnummer) | „Bestellung“ | “Order” | „Auftrag“ |
| Eine Zeile der Bestellung (Produkt, Menge); das, was durch die Stationen läuft | „Position“ | “Line item” | „Artikel“, „Auftrag“ |
| Alles, was Opus für eine Position an den Maschinen tut (Nummer z. B. 2610019 - 1) | „Arbeitsauftrag“ | “Work order” | „Job“, „Arbeitsgang“ (bis 21.12.) |
| Ein einzelner Maschinen-Schritt im Weg (Ordo 5.13.2) | „Schritt“ | “Step” | – |
| Der Weg einer Position durch die Stationen | „Weg“ | “Route” | „Auftragsweg“, „Workflow“ |
| Eingerichteter Ort mit Aufgabe (RIP, Verpackung, Versand) | „Station“ | “Station” | „Sammelstation“ in sichtbaren Texten |
| Zusammenstellung der Stationen eines Benutzers | „Arbeitsplatz“ | “Workspace” | „Bereich“, „Modul“ |
| Dasselbe Päckchen/Karton mit mehreren Positionen | „Sendung“ | “Shipment” | „Paket“ (nur das Paket des Paketdienstes) |
| Ordos ganze Ansicht einer Bestellung mit Positionen, Weg und Protokoll (auch die Seitenleiste „Auftrag“ heißt jetzt „Bestellung“ bzw. „Akte“) | „Akte“ | “File” | „Auftragsakte“, „Detail“, „Karte“ |
| Einzelner Eintrag im Protokoll der Akte | „Protokolleintrag“ | “Log entry” | – |

**Wörter seit 22.12.2026** (Entscheidung des Benutzers zu Volltest 2; nur sichtbare Texte, keine technischen Schlüssel)
| Sache | Begriff (de-DE) | en-GB | nicht mehr |
|---|---|---|---|
| Gerät in der Produktion (z. B. Mimaki A) | „Maschine“ | “Machine” | – |
| Ort mit Aufgabe im Arbeitsplatz (Leiste) | „Station“ | “Station” | „Maschine“ für eine Arbeitsplatz-Station |
| Art der Bearbeitung in Opus (Drucken, Schneiden, Kaschieren) | „Arbeitsgang“ | “Operation” | „Prozess“ |
| Regeln, welche Arbeitsgänge eine Position durchläuft | „Weg durch die Produktion“ | “Production route” | „Routing“, „Routing-Regeln“ |
| Regeln probeweise durchrechnen | „Probelauf“ | “Dry run” | „Simulator“ |
| Firma, die das Paket befördert (DHL, DPD, Deutsche Post) | „Paketdienst“ | “Parcel service” | „Carrier“, „Versanddienstleister“ |
| Prüfung der Druckdaten (Station, Arbeitsplatz, Aktion) | „Datenprüfung“ | “File check” | „Datencheck“, „Daten-Check“ |
| Übergabe an die Buchhaltung | „Export für Lexware“, darunter klein „Format DATEV“; Spalte „Lexware“ | “Export for Lexware” | „DATEV-Export“ |
| Hilfsfunktionen und Sprünge einer Station | Menü „Werkzeuge“ (Stationsleiste `tools`), überall mit denselben Einträgen | “Tools” | Werkzeuge als direkter Sprung |
| Startseite, eine je Person | „Mein Tag“ | “My day” | „Startseite“, Name des Arbeitsplatzes (außer beim bloßen Ansehen eines fremden Arbeitsplatzes) |

Jedes Plugin hinterlegt für seine Entitäten `global.entities.<entität>` (Einzahl und Mehrzahl), sonst zeigt Shopware in Suche und Verlauf rohe Schlüssel.

**Übergänge** (der Knopf ist immer derselbe, 7.38; der Zustand danach steht als Status)
| Handlung | Knopf (de-DE) | en-GB | statt bisher |
|---|---|---|---|
| Position an die nächste Station geben | „Weiter an {Station}“ | “Continue to {station}” | Opus „Fertig“, „Versand fertig“, „Verpackung fertig“; Proba „Übergeben“, „Für Produktion freigeben“; Ordo „Status ändern“ |
| Letzte Station beenden | „Abschließen“ | “Complete” | Vectura „Als versendet melden“; Ordo „Versandbereit“ (als Knopf) |
| Eine Arbeit beginnen (Nebenschritt) | „Start“ | “Start” | „Prüfung beginnen“, „Verpacken beginnen“ |
| An die vorige Station geben | „Zurückgeben“ | “Return” | (7.16) |
| Andere Station als im Weg | „Verschieben“ | “Move” | (7.16) |
| Etwas stimmt nicht | „Problem melden“ | “Report problem” | (7.16) |

**Status der Position** (Ordo, nie als Knopf): Neu · Warten auf Zahlung · Daten fehlen · In Datenprüfung · Neue Daten nötig · Warten auf Kundenfreigabe · Warten auf Infos · Für Produktion frei · Beim Lieferanten bestellt · In Produktion · Angehalten · Versandbereit · **Komplett versendet** · Zugestellt · Storniert.
**Stand** (kundensichtbar, kein Positionsstatus): „Teilweise versendet“, „Abgeschlossen“ (zugleich Shopwares Bestellstatus). **Zustand eines Schritts** (Opus, nicht Positionsstatus): „Wartet“, „In Arbeit“, „Angehalten“; Kennzeichnung „(Schritt)“, wo beide Listen nebeneinander stehen.
Der Status „Versandbereit“ ist das Ergebnis von „Weiter an Versand“, nie die Beschriftung eines Knopfes.

**Dialogknöpfe** (überall gleich, rechts unten): links „Abbrechen“ (sekundär), rechts die **Handlung als Name**, primär: „Weiter an {Station}“, „Abschließen“, „Zurückgeben“, „Problem melden“, „Verschieben“, „Speichern“, „Löschen“ (kritisch).
Nie „Weiter“, „OK“, „Ja“ oder „Bestätigen“ als Dialogknopf, außer im Grund-Dialog ohne eigene Handlung (`ldd-reason-modal`, Vorgabe „Bestätigen“).

### 7.41 Muster „Station“: gleiches Layout an jeder Station und jedem Arbeitsplatz (ab 4.12, Testtag 20.12., Koordination Bedienung 5)
Benutzer 20.12.2026: Karten, Fenster und Knöpfe sind an allen Stationen und Arbeitsplätzen **gleich angeordnet**; Stationsspezifisches steht **extra**, Unwichtiges ist eingeklappt.
Wer eine Station kann, kann alle. Bestand und Plan: `fragenkatalog/KOORDINATION-BEDIENUNG-5.md`. **Status: gilt (Entscheidung des Benutzers 20.12.2026: Karten an allen Stationen, in der Akte ein Hauptknopf „Weiter an …“ oben auch in Opus, Umstellung nacheinander Ordo → Proba → Opus → Vectura → LieferLotse).**
```
┌ Rahmen: Pfad · Datum/Uhrzeit · Glocke (7.33) ───────────────────────────────────────────────────────────────────┐
│ Kopf ldd-station-head: Name der Station · Zähler (offen / überfällig / heute) · ? Erklärung (eingeklappt) (7.37) │
├ Stationsleiste ldd-station-bar: links [Filter ▾] [Suchen/Scannen]        rechts Sonderfunktionen der Station (7.30) ┤
├ Liste: eine **Karte** je Eintrag (ldd-work-card) ─────────────────────────────────────────────────────────────────┤
│ ┌ Nummer · Kunde ─────────────────────────────────────── [Termin-Chip] [Status] ┐                               │
│ │ Inhalt: Position, Menge, Material (ein bis zwei Zeilen)                         │                               │
│ │ Stationsspezifisches (Slot `extra`: Paketschein, Sammelform, Prüfliste, Maschine)│                               │
│ │ ────────────────────────────────────  [Weiter an {Station}] [⋯]   ◄ rechts unten, immer │                 │
│ └──────────────────────────────────────────────────────────────────────────────┘                               │
├ Akte (Klick): Kopf ldd-station-head (Nummer, Kunde, Termin-Chip, Status) · Aktionsleiste (7.20) mit [Weiter an …] ───┤
│ Arbeitsfeld der Station · ▸ Weitere Angaben (ldd-sections: Bestellung, Zahlung, Versand, Notizen, Protokoll, Hilfe) │
└─────────────────────────────────────────────────────────────────────────────────────────────────────────────────┘
```
**Regeln (gelten an jeder Station):**
1. **Liste = Karten** (`ldd-work-card`), feste Felder: Nummer · Kunde · Termin-Chip (`ldd-urgency-chip`) · Status · Inhalt. Tabellen nur für Stammdaten und Verwaltung (Lieferanten, Einrichtung, Auswertungen).
2. **Hauptknopf** unten rechts in der Karte und oben links in der Aktionsleiste der Akte: immer `ldd-next-step` (7.38), nie mehrere gleichrangig, nie „je Schritt“ einzeln; Reihenfolge „Weiter an …“, „Verschieben“ (7.51), „⋯“. Nebenaktionen (Zurück, Problem melden, Umleiten, Wiedervorlage, Kontakt) im Menü „⋯“ (7.20), Reihenfolge fest.
3. **Stationsspezifisches** hat einen festen Bereich: in der Karte der Slot `extra` (zwischen Inhalt und Fuß), in der Akte das Arbeitsfeld. Es steht nie im Fuß neben dem Hauptknopf (Paketschein, Sendungsnummer gehören in `extra` oder in den Dialog des Hauptschritts); Sonderfunktionen der ganzen Station in die Stationsleiste rechts.
4. **Eingeklappt** (7.31): alles, was nicht für den nächsten Schritt nötig ist (Bestellung, Zahlung, Notizen, Protokoll, Hilfe, „Heute fertig“); offen bleibt nur das Arbeitsfeld.
5. **Kopf** immer `ldd-station-head` (Liste) bzw. in der Akte mit Nummer, Kunde, Termin-Chip und Status; kein handgebauter `ldd-header` mehr.
6. **Dialoge** immer `ldd-reason-modal` (mit Slot für Fachfelder) bzw. `ldd-next-step`-Dialog; „Abbrechen“ links, Handlung rechts (7.40); kein eigener `sw-modal`-Fuß.
7. **Sammelaktionen:** Häkchen an der Karte, Sammelleiste unter der Stationsleiste mit demselben Hauptknopf („Weiter an {Station} (n)“).
8. **Begriffe** nach 7.40; **Hilfe** je Station als eingeklappte Erklärung im Kopf.
**Bausteine:** vorhanden `ldd-station-head`, `ldd-station-bar`, `ldd-station-actions`, `ldd-next-step`, `ldd-reason-modal`, `ldd-sections`; **neu ab 4.12 (mit Ordo abgestimmt):**
- `ldd-work-card`: Slots `title`, `chips` (mehrere Chips: Lieferant, Zahlstatus …), `content`, `extra`, `footer`; Props Nummer, Kunde, `quantity`, Termin, Status, `flags` (kleine Kennzeichen am Titel: Nachbestellung, Teillieferung, Reklamation), `selectable` mit `v-model:selected`, `to`/`@open` (ganze Karte klickbar, Knöpfe ausgenommen), `next-step`, `actions`, **`dense`** (kompakt, höchstens zwei Zeilen: 25 statt 6–8 Einträge je Bildschirm), **`positions[]`** (gruppierte Karte: mehrere Positionen einer Bestellung als Zeilen mit eigenem Häkchen, Termin, Status und eigenem `next-step`).
- `ldd-work-list`: Kartenliste mit `group-by` (z. B. `orderId`), „Alle auswählen“, Sammelleiste („{n} gewählt“, „Weiter an {Station} (n)“ für alle mit gleichem nächsten Schritt; Auswahl **je Position**, nicht nur je Karte), Tastatur/Scanner (Scan markiert die Zeile), Blättern **und** „Mehr laden“, Leerzustand mit Erklärkarte.
- `ldd-station-head` in der Akte zusätzlich: Slots `meta` (Datum, Betrag, …), `notice` (Warnung unter dem Titel, mit Link, z. B. „Rechnungskauf gesperrt“), `chips` (Arbeitsplatz-Sprung, Zahlstatus). Termin-Chip und Status im Kopf der Akte = frühester Termin und Sammelstatus; die Status je Position stehen in den Positionszeilen.
- Tabellen bleiben für Stammdaten, Einrichtung, Statistik und Kalender.
**Plan der Umstellung** (nacheinander): Ordo (Vorbild, mit 1.39) → Proba → Opus → Vectura → LieferLotse (nur Detail und Dialoge).
### 7.39 Datumsfeld `ldd-date-field` (ab 4.11, Testtag 20.12.)
Shopwares `mt-datepicker` lädt die Kalendersprache im Browser nicht (`import('date-fns/locale/de-DE')` scheitert, Rückfall `enUS`): Monate und Wochentage erscheinen englisch, auch in Shopwares eigenen Feldern. Die Prop `locale` hilft nicht (nimmt nur den Tag). Darum gilt in Lohndruckerei-Plugins **`ldd-date-field`** statt `mt-datepicker`; Shopwares eigene Felder bleiben unberührt, ein Shopware-Update ändert nichts.
```html
<ldd-date-field v-model:value="due" :label="$tc('…')" :min-date="today" required :error="error" />
<ldd-date-field v-model:value="start" date-type="datetime" />   <!-- ISO (UTC); date-type="time" = HH:mm -->
```
- Technik: natives `<input type="date|datetime-local|time">`; der Kalender des Browsers folgt dessen Sprache (de-DE, auch Wochenstart Montag), ohne Nachladen. Wert `YYYY-MM-DD`, leer = `null`. Props wie Meteor: `label`, `help-text`, `error`, `required`, `disabled`, `min-date`, `max-date`.
- Grenze: Die Sprache bestimmt der Browser, nicht die Admin-Sprache; für die Lohndruckerei (deutsche Browser) ist das gewollt.
- Neue Datumsfelder in Plugins nur noch so; vorhandene `mt-datepicker`/`sw-datepicker` beim nächsten Anfassen umstellen.

**Ergänzung 20.12. (Plan Bedienung/Ablauf, Stufe 2):**
- **A1 Ein Arbeitsschritt, ein Knopf, ein Ort.** Was fachlich ein Schritt ist, ist **ein** Knopf an **einer** Station. Proba: „Für Produktion freigeben“ und „Übergeben“ werden ein Schritt „Weiter an Produktion“ (Freigabe als Pflichtpunkt im Dialog, 7.38). Opus „Verpacken“ und Vectura „Paketschein“ werden **eine Station „Verpacken und Versenden“**.
  Technisch (**Entwurf, mit Ordo abzustimmen, Ordo führt Stationen und Weg**): die Station ist ein Stationstyp von Ordo; Opus und Vectura liefern ihre Inhalte als Beiträge in festen Slots (`pack` = Prüfliste und Sendungsgruppe aus Opus, `ship` = Paketschein, Sendungsnummer, Versandmeldung aus Vectura) in **einer** `ldd-work-card` je Sendung; der Hauptknopf bleibt `ldd-next-step` („Abschließen“). Welches Plugin welchen Slot füllt, ohne dass sie einander kennen (lose Kopplung), regelt eine kleine Registrierung (z. B. `registerStationPart(typeKey, { slot, order, component })`); sie wird gebaut, sobald Ordo die Stationsform bestätigt hat.
- **A5 „Mein Tag“** (Startseite jedes Mitarbeiters, macht Ordo): braucht **keinen neuen Baustein**: Widget im `ldd-widget-grid` (7.34) „Meine Aufgaben“ = `ldd-work-list` mit `ldd-work-card dense`, sortiert mit `byUrgency` (7.35), je Aufgabe der Hauptknopf `ldd-next-step`; nur eigene offene Aufgaben, Stationen als Chip. Erster Eintrag ist die dringendste Aufgabe.

### 7.42 Regeln für Dialoge und Knöpfe: Folge nennen, sicher nach außen, nichts doppelt eintippen (ab 4.13, Plan Bedienung/Ablauf A2–A4)
Benutzer 20.12.2026 („Alle“ zehn Vorschläge). Gilt für **jeden** Dialog und Hauptknopf, jedes Plugin setzt es bei seiner Umstellung um.
- **A2 Jeder Dialog sagt, was danach passiert.** Ein Satz im Dialog (`text` von `ldd-reason-modal`, `consequence` bzw. Vorgabe „Danach geht es an {Station}.“ in `ldd-next-step`), konkret und mit Namen: „Geht danach automatisch an Mimaki A.“, „Die Position bleibt hier, bis der Kunde neue Daten schickt.“ Vorbild: Opus.
- **A3 Sicherer Standard nach außen.** Alles, was **Kunde oder Lieferant erreicht** (Mail, Mängelrüge, Rückfrage, Ersatzlieferung, Versandmeldung, Druckdaten anfordern), geht nie ohne kurze Bestätigung raus:
  1. Der Knopf öffnet einen Dialog; `ldd-next-step` mit `outbound="den Kunden"` erzwingt ihn und zeigt „Das geht an den Kunden.“ (gelber Hinweis).
  2. **Keine Vorgabe steht auf „senden“ oder „gesendet“:** Schalter wie „Mail senden“ sind aus, Status wie „Gesendet“ nie vorgewählt; wer senden will, entscheidet bewusst. Der Bestätigungsknopf nennt die Handlung („Mängelrüge senden“), nie „OK“.
  3. Interne Schritte bleiben ohne Dialog, wenn nichts zu prüfen ist (7.38). Nachträglich zurücknehmen: siehe 7.43 (A6).
  Gegenbeispiele vom Testtag: Mängelrüge mit Vorgabe „Gesendet“; „Ersatz versenden“ ohne Rückfrage.
- **A4 Nichts doppelt eintippen.** Was das System weiß, ist vorbelegt: Restmenge im Paketschein-Dialog, Wunschbetrag im Preisnachlass-Dialog, Kunde/Anschrift aus der Bestellung, Empfänger und Betreff aus der Akte, Datum = nächster Werktag bei Wiedervorlage. Ein Feld ohne Vorbelegung braucht einen Grund; vorbelegte Felder bleiben änderbar. Gleiche Angaben nie in zwei Dialogen hintereinander abfragen.

### 7.43 Kurz rückgängig (Entwurf, Stufe 3, Plan A6; erst nach der Layout-Umstellung)
Nach einer Aktion steht einige Sekunden **„Rückgängig“** zur Wahl; **Mails und Meldungen nach außen gehen erst danach raus.** Entwurf:
- Meldung als Toast unten (7.26) mit Handlung und Knopf „Rückgängig“ (Standard 8 s, sichtbar mit Restzeit, per Tastatur erreichbar, `prefers-reduced-motion` ohne Animation). Baustein `undoable({ label, seconds, undo, commit })`: das Plugin ruft ihn nach dem Aktionsaufruf; `undo()` nimmt die Aktion zurück, `commit()` läuft nach Ablauf.
- **Regel für verzögerten Versand:** Schritte, die jemanden außerhalb erreichen (A3), schreiben die Mail zuerst in eine Warteschlange mit Sperrzeit (Server, z. B. 30–60 s); „Rückgängig“ löscht den Eintrag, danach wird gesendet. Was sich nicht zurücknehmen lässt (Paketschein beim Dienst erstellt), bekommt kein „Rückgängig“, sondern den A3-Dialog vorher.
- Fachlich zuständig sind die Plugins und Ordo (Weg zurückstellen); die Vorlage liefert nur den Toast. Wird gebaut, wenn Stufe 2 steht.

### 7.44 Ein Hauptpunkt „Lohndruckerei“ im Shopware-Menü (ab 4.14, Entscheidung des Benutzers 20.12.)
Alle Lohndruckerei-Plugins teilen sich **einen** Hauptpunkt im Shopware-Hauptmenü. Eigene Hauptpunkte je Plugin (Ordo, Opus, Vectura,
Mensura) und Einträge unter Bestellungen (Proba) oder Kataloge (LieferLotse) entfallen.
- Aufbau: `Lohndruckerei` → oben **Arbeitsplatz** (öffnet das Startziel des Benutzers, `ld.main.workspace` leitet auf
  `ldAdminWorkspaces.home()` weiter), darunter die **Einrichtung je Plugin** in Stationsreihenfolge: Ordo, Proba, Opus, Vectura,
  LieferLotse, danach Mensura und Pecunia.
- Die Vorlage registriert Elternpunkt und „Arbeitsplatz“ **einmal** (`window.ldAdminMainMenu`), egal wie viele Plugins geladen sind;
  ist nur ein Plugin installiert, erscheint der Punkt trotzdem. Jedes Plugin bleibt allein lauffähig.
- Das Plugin trägt nur seinen Eintrag ein: `navigation: [mainMenuEntry({ path, privilege, icon, color })]`
  (`import { mainMenuEntry } from './ld-admin-design/mainmenu'`). Das Recht gilt je Eintrag wie bisher; ohne Recht für alle
  Einträge blendet Shopware den Hauptpunkt aus. Label Vorgabe `ld-<plugin>.general.mainMenuItem`, Reihenfolge Vorgabe nach
  `MAIN_MENU_ORDER`.
- **Namen nach Aufgabe** (Benutzer 22.12.2026), nie der Plugin-Name. Im Menü, in der Leiste und in der Einrichtung:

  | Plugin | Name |
  |---|---|
  | Ordo | „Stationen und Rollen“ |
  | Proba | „Druckdaten“ |
  | Opus | „Produktion“ |
  | Vectura | „Versand“ |
  | LieferLotse | „Lieferanten“ |
  | Mensura | „Kalkulation“ |
  | Pecunia | „Zahlungen“ (die Kachel in der Einrichtung heißt „Zahlungsregeln“) |
- Ein Eintrag je Plugin, keine zweite Menüebene (Shopware kennt nur zwei); Unterbereiche gehören in die Seitenleiste des
  Arbeitsplatzes bzw. in die Einrichtung selbst (Mensura: bisherige Unterpunkte werden Reiter/Bereiche seiner Einrichtungsseite).
- Eigener Elternpunkt `parent: 'sw-order'`, `'sw-catalogue'` oder ein eigenes `id` mit Unterpunkten ist in Lohndruckerei-Plugins nicht
  mehr erlaubt.

### 7.45 Zählregel: „zu tun“ gegenüber Info (ab 4.15, Volltest 2 Punkt 1, A-1 bis A-4, A-28)
Eine Zahl, die man nicht glauben kann, wird nicht benutzt (Lisa sah „Logistik 12“, zu tun waren 2). Deshalb gilt eine Regel für **jede** Zahl der Oberfläche.
- **„Zu tun“** zählt eine Position, wenn sie an einer Station des Arbeitsplatzes liegt, die der Benutzer **bearbeiten** darf, **und** dort eine Handlung dieses Arbeitsplatzes ansteht (der Status wartet auf ihn). Eine Position zählt je Arbeitsplatz **höchstens einmal**.
- **Info** (grau, `info: true`, zählt nicht, Warnton aus, 7.37 L2): Erledigtes („Heute versendet“, Archiv, Verlauf), Lieferantenstationen ohne Handlung dieses Arbeitsplatzes (INTERN, Comdatek: nur „zu tun“, wenn bestellt oder die Nummer eingetragen werden muss), jede Station, die man nur ansieht. Im Ansehen-Modus (7.46) ist alles Info.
- **Eine Quelle:** Leiste, Startseite („Jetzt zu tun“, „Mein Tag“), Filter-Chips und die Liste lesen **denselben** Wert. Chips zählen aus derselben Abfrage wie die Liste. Die Summe eines Arbeitsplatzes ist die Summe seiner „zu tun“-Zahlen; „Mein Tag“ ist die Summe der Arbeitsplätze zum Bearbeiten. Nach jedem Laden und nach Leisten-Klick steht dieselbe Zahl da.
- **Schreibweise:** „zu tun“ als Zahl in Hervorhebung; Info grau und ohne Zusatz. Keine Zahl ohne Liste dahinter (A-28: „1 Position“ ohne Zeile ist ein Fehler im Plugin).
- **Zählvertrag (ab 4.18, Ordo-Vertrag 1.44, admin-api.md 5.27):** **Jede Station liefert `todo` („zu tun“) und `info` aus derselben Abfrage wie ihre Liste, Ordo sammelt nur ein.** Plugins antworten auf das Ereignis `ordo.station_counts.collect`. `registerStationNav({ countsEndpoint })` holt die Zahlen aller Stationen in einer Anfrage; `counts(stations)` eines Browser-Typs gilt nur noch für `source: none` (Übergang).
- **Anzeige:** `todo` hervorgehoben; ist nichts zu tun, steht die Info-Zahl grau; `todo: null` = unbekannt, Strich statt 0; beim Ansehen `todo + info` grau (7.46). Summe des Arbeitsplatzes = Summe der `todo`.

### 7.46 Ansehen ohne Recht (ab 4.15, Volltest 2 Punkt 2, A-5, A-7, A-9, A-10, A-38)
Wer eine Station, einen Arbeitsplatz oder eine Einrichtung **nur ansehen** darf, sieht **die echten Daten** und weiß, warum er nichts tun kann.
- **Hinweiszeile** `ldd-view-note` oben unter dem Stationskopf: „Du siehst {Station} nur an. Bearbeiten darf {Rolle}.“ Ausgegraute Knöpfe tragen den Tooltip „Nur {Rolle} kann {Handlung}.“ (`action`, `inline`). **Nie** ein technischer Rechtetext („ld_ordo_position:update“).
- **Nie still umleiten:** Ist eine Station nicht zu öffnen, steht dort der Hinweis „Diese Liste darf nur {Rolle} öffnen“, oder der Eintrag fehlt in der Leiste. Eine Station zeigt nie die Liste einer anderen Station unter ihrer Überschrift.
- **Nie die Shopware-Fehlerseite „Zugriff verweigert“** im Rahmen und nie still umleiten.
- **Einrichtung ansehen** (Benutzer 22.12.2026, F3; „alles vor dem Test“): Jedes Plugin bekommt ein eigenes Recht zum Ansehen seiner Einrichtung. Muster (Vertragsergänzung je Plugin, Bestehendes bleibt):
  1. In `acl/index.js` unter `additional_permissions`, Schlüssel des Plugins: Rolle **`setup_view`** (`<key>.setup_view`, Label „Einrichtung ansehen“) mit nur lesenden Rechten; die bestehende Rolle zum Ändern (`<key>.setup`) bekommt `dependencies: ['<key>.setup_view']`.
  2. Server: lesende Routen der Einrichtung akzeptieren `setup_view`, schreibende verlangen weiter `setup`.
  3. Die Route der Einrichtung verlangt **kein** `meta.privilege` (sonst greift die Fehlerseite); der Menüeintrag verlangt `setup_view`.
  4. Die Seite: ohne `setup_view` nur `<ldd-view-note subject="Einrichtung" who="Einrichtung ansehen" />`, nichts laden. Mit `setup_view` ohne `setup`: echte Daten, Knöpfe ausgegraut, oben `<ldd-view-note who="die Administration" />`.
  5. Die Rollen mit Arbeitsplatz bekommen `setup_view` in den Rollen-Vorgaben (Ordo, Einrichtung „Rollen“).
- **Fremder Arbeitsplatz:** Es gibt nur die Stationen-Übersicht (7.20) mit den Zahlen **des Arbeitsplatzes** (Info, grau) und `ldd-view-note`; nie „Meine Aufgaben“ des Betrachters. „Mein Tag“ zeigt nur eigene Arbeitsplätze.
- **Ein Satz statt leerer Karte** (Volltest 2 E-1c): Fehlt ein Recht für einen **Teil** der Seite, steht dort `<ldd-view-note subject="Zahlung" who="Buchhaltung" />` → „Zahlung: nur mit Recht Buchhaltung.“ Nie eine leere Karte, Striche, eine andere Liste oder ein ausgeblendeter Bereich ohne Erklärung.
- **„Mein Arbeitsplatz“** in der Leiste bedeutet **bearbeiten dürfen**; steht dort „nur ansehen“, ist die Rolle falsch eingerichtet (Prüfung in der Einrichtung, V-K2, Vorschlag).

### 7.47 Leerer Zustand `ldd-empty-state` (ab 4.15, Volltest 2 Punkt 3, A-4, A-18, A-39; ergänzt 7.8)
Ein Baustein statt sieben Fassungen. Drei Fälle, immer Titel + **ein** Satz:
| Fall | Variante | Titel | Satz |
|---|---|---|---|
| Station/Liste mit Arbeit ist leer | `nothing-to-do` (Vorgabe) | „Nichts zu tun“ | was hier erscheint: „Hier erscheinen Positionen, sobald sie an dieser Station ankommen.“ |
| Stammdaten, noch nichts angelegt | `none-yet` | „Noch keine …“ (7.8) | wozu es dient, Knopf für die erste Aktion im Slot `actions` |
| Suche/Filter ohne Treffer | `filter` | „Nichts gefunden“ | der **aktive** Filter beim Namen: „Mit dem Filter „Überfällig“ gibt es hier nichts. Wähle oben einen anderen Filter.“ |
- **Laden vor Leeren:** Solange die Abfrage läuft, zeigt der Baustein `loading` („Wird geladen …“), **nie** vorher „Nichts zu tun“ (A-4a).
- **Nur wenn alles leer ist:** Gibt es mehrere Abschnitte, erscheint der Leerzustand erst, wenn **alle** leer sind (A-39); nie neben einer Zeile.
- Zeilen wie „Keine Position betroffen.“, „Kein Job wartet.“, „Nichts zur Abholung“ entfallen; die Plugins geben nur noch den einen Satz mit (`text`). Die Erklärkarte (7.9) bleibt davon getrennt. `compact` für Widgets und kleine Karten.

### 7.48 Einrichtung im Arbeitsplatz-Rahmen (ab 4.19, Volltest 2 Punkt 5, A-12, A-20, A-40, V-K3)
- Die Leiste hat **eine** Gruppe „Einrichtung“ (nicht „Ordo-Arbeitsplatz“) mit **allen** Plugins in fester Reihenfolge: Kalkulation (Mensura) → Lieferanten (LieferLotse) → Druckdaten (Proba) → Produktion (Opus) → Versand (Vectura) → Zahlungen (Pecunia) → Stationen und Rollen (Ordo). Das Shopware-Menü „Lohndruckerei“ (7.44) führt dieselben Einträge, die Reihenfolge dort folgt der Stationsreihenfolge.
- **Anmelden:** nichts Zusätzliches. `mainMenuEntry({ path, privilege, icon })` (7.44) meldet dieselbe Seite als Einrichtung des Plugins an. Der Eintrag in der Leiste erscheint nur mit `privilege`; Unter-Einträge `setup: true` des Arbeitsplatzes stehen darunter, außer sie führen auf dieselbe Seite (nichts steht zweimal).
- **Im Rahmen ohne Umleitung:** Die Route aus `mainMenuEntry` und alle Routen mit demselben Modul-Präfix (`ld.vectura.`, `ld.supplier.`, `ld.ordo.station.` …) stehen für reine Arbeitsplatz-Benutzer im Rahmen (7.22); der Guard leitet sie nicht um. Eigene Vollbild-Seiten stehen weiter in `registerWorkspace({ routes, fileRoute })`; **jede** dort eintragen, sonst entsteht ein doppelter Rahmen.
- **Ohne Recht eine Hinweiszeile:** Einrichtungsseiten verlangen kein `meta.privilege` und prüfen selbst (7.46, `ldd-view-note`). Hat eine Route doch eines und Shopware zeigt von einer Arbeitsplatz- oder Einrichtungsseite aus „Keine Berechtigung“, steht im Rahmen „Diese Seite: nur mit Recht die Administration.“ statt der Fehlerseite. Der Kopf heißt dabei neutral „Kein Zugriff“ (4.19.2), nicht „Einrichtung“. Der Hinweis lautet „Diese Seite ist nur für die Administration.“ Hat eine Arbeitsplatz-Rolle (auch Chef) keinen einzigen Shopware-Einstellungseintrag, führt `#/sw/settings/index` auf dieselbe Rechte-Seite statt auf „Keine Ergebnisse gefunden“ (4.19.3).
- Jeder Eintrag öffnet die **Einrichtung** des Plugins (nie eine Auswertung wie „Kennzahlen“).
- **Regeln in der Einrichtung, Arbeit im Arbeitsplatz:** Zuschläge, Bedingungen, Mahnstufen, Prüfprofile, Stationen, Rollen gehören in die Einrichtung; Arbeitslisten (Erstattungen, Überfällig, „Versand-Arbeitsplatz“) nur in den Arbeitsplatz.
- Die Plugin-Einstellungen (`config.xml`) sind eine Seite **innerhalb** der Einrichtung des Plugins (Reiter „Einstellungen“), nicht nur unter Erweiterungen → Konfiguration. Eine Einstellung steht nur in **einem** Plugin; das andere verweist dorthin.
- Hinweis auf einen Verweis in anderes Plugin („Feiertage → Ordo-Kalender“): Link mit Ziel, kein eigener Reiter.

### 7.49 Ladeverhalten und Neubau (ab 4.15, Volltest 2 Punkt 9 und 10, A-6, A-21, A-26)
- **Neue Version:** Lädt ein Modul nicht mehr, weil es nach einem Neubau unter neuem Namen liegt (404, `vite:preloadError`), steht oben der Balken „Es gibt eine neue Version. Bitte lade die Seite neu, damit alles wieder funktioniert.“ mit Knopf „Seite neu laden“ (einmal für alle Plugins, `window.ldAdminReloadHint`). Die Seite bleibt nicht still leer.
- **Leiste:** Bis die Gliederung geladen ist, zeigt die Leiste einen ruhigen Platzhalter, **nie** zuerst die alte Plugin-Gliederung und dann die neue (Ordo: A-6). Seit 4.19.4 hält der Arbeitsplatz-Rahmen das ein, sobald `registerStationNav` angemeldet ist: Zähler und Stationen erscheinen gemeinsam (W-32).
- **Banner:** Im Arbeitsplatz-Rahmen erscheint kein Shopware-Update-Hinweis (Ordo/Admin-Design prüfen die Stelle, A-21).
- **Zahlen** erscheinen erst, wenn sie geladen sind (7.45, 7.47).

Seit 4.25.6: Meldungen „module specifier“ (nicht auflösbarer Modulname, z. B. date-fns im Shopware-Datumsfeld) lösen den Hinweis nicht aus; der Balken ist deckend.

### 7.50 Anrede in Kundenmails (ab 4.15, Benutzer 22.12.2026)
Jede Mail an Kunden beginnt mit **„Guten Tag <Vorname Nachname>,“** (Twig z. B. `Guten Tag {{ order.orderCustomer.firstName }} {{ order.orderCustomer.lastName }},`), ohne „Herr“/„Frau“ und ohne „Hallo“ oder „Sehr geehrte“.
Das gilt für alle Mailvorlagen und vorbelegten Mailtexte aller Plugins. Ist kein Name bekannt: „Guten Tag,“.

### 7.51 Verschieben (ab 4.20, Ordo-Vertrag 1.52, Bauplan „Verschieben und Produktionsweg“)
**Regel:** An der Position gibt es zwei Knöpfe, **„Weiter an …“** (7.38) und direkt rechts daneben **„Verschieben“**. Sonst nichts Gleichrangiges; Eigene Knöpfe der Plugins zum Zurückgeben, Umleiten oder Verschieben entfallen. Zwei Klicks: Verschieben → Ziel. Der Grund ist freiwillig (antippen oder schreiben) und kostet nie einen Klick mehr. Ziele, Sperren, Warnungen und Rechte liefert der Server; im Design steht kein Stations- oder Arbeitsplatzname. Ohne Recht `ld_ordo.move` erscheint kein Knopf.

**Verschärft ab 4.25:** Der Knopf steht an **jeder** Position an derselben Stelle, im Werkzeugkasten (7.53), nie im Menü „…“, auch nicht am Tablet (dort nur das Symbol mit Name als Tooltip).

```html
<!-- Akte bzw. Aktionsleiste: Hauptschritt, Verschieben, alles Übrige im Menü „…“ -->
<ldd-station-actions :actions="actions" :move="{ positionIds: [position.id], labels: { [position.id]: position.number }, workspaceId }" />

<!-- Karte; je Position auch über positions[].move und positions[].moveIn -->
<ldd-work-card :number="item.number" :next-step="item.nextStep" :move="{ positionIds: [item.id], labels: { [item.id]: item.number } }" :move-in="item.moveIn" />

<!-- Mehrfachauswahl im Balken der Kartenliste -->
<ldd-work-list v-model:selected="picked" …>
    <template #bulk><ldd-move :position-ids="picked" :labels="numbers" /></template>
</ldd-work-list>

<!-- Buchhaltung: ganze Bestellung als Aufgabe an den Kundenservice -->
<ldd-move level="order" :order-ids="[order.id]" :labels="{ [order.id]: order.number }" />

<!-- Kennzeichen beim Empfänger, auch allein (Akte, eigene Listen) -->
<ldd-move-note :move-in="position.moveIn" @changed="load()" />
```
```js
import { onMoved } from '../../ld-admin-design/move';
created() { this.offMoved = onMoved(() => this.load()); },   // auch nach „Rückgängig“ und „Zurückgeben“
beforeUnmount() { this.offMoved(); },
```
- **Reihenfolge überall:** „Weiter an …“, „Verschieben“, „…“. Auf der Karte steht der volle Name „Weiter an <Station>“, bei wenig Platz gekürzt mit Tooltip.
- **Fenster:** oben eine Zeile „Grund (freiwillig)“, darunter „Wohin?“ mit den Zielen. Gruppen wie vom Server (Schlüssel `back`, `same`, `handover`), je Ziel Name, Arbeitsplatz und Zahl der Wartenden; ab 9 Zielen ein Suchfeld. Gesperrte Ziele grau **mit Grund**. Warnungen werden im selben Fenster bestätigt. Am Handy unten als Blatt.
- **Danach:** Fenster zu, Balken „Verschoben an … · Rückgängig“ (30 s, bleibt beim Überfahren; nach „Rückgängig gemacht“ 5 s ohne Anhalten, ein Fehlertext bleibt bis „×“). Bei Teilerfolg bleibt das Fenster mit dem Ergebnis je Position offen.
- **Tastatur:** Enter öffnet, Tab und Pfeil auf/ab durch die Ziele, Escape schließt und setzt den Fokus zurück auf den Knopf.
- `actions[].keep: true` hält eine Fachaktion neben „Verschieben“ sichtbar (Ausnahme, begründen).

**Ganze Bestellung (ab 4.21):** `level="order"` mit `:order-ids`. Vorgabe sind Ordo-Akten; wer nur Shopware-Bestellungen kennt, setzt `order-id-type="shop"` (Ordo 5.34.7), `labels` sind dann nach der Shopware-ID zu schlüsseln. `from-station-id` nennt die Absender-Station, damit der Empfänger „Zurück an Absender“ hat. In `ldd-station-actions` und `ldd-work-card` gehören beide in `move`:

```html
<ldd-move level="order" order-id-type="shop" :order-ids="[order.id]" :from-station-id="stationId" :labels="{ [order.id]: order.orderNumber }" />
```

**Eigene Quelle (`client`):** Vorgabe ist Ordos Admin-API. Opus reicht im Betrieb für Ersatz-Aufträge ohne Ordo-Position (ND, REKLA) eine eigene Quelle durch (auch über `:move`), die wie Ordo antwortet (`GET /position/{id}/move-targets`, `POST /move`, `POST /move/{moveId}/undo`, Fehlercode `LD_ORDO__MOVE_WARNING`). Die Prop und diese Schnittstelle bleiben erhalten.

**Ab 4.22 (Kontakt, Kennzeichen, Sammelleiste):**

```html
<!-- Kontakt fest vor „⋯“, auch bei compact -->
<ldd-station-actions :actions="actions" :move="move">
    <template #contact><lo-contact-buttons compact :order-id="orderId" /></template>
</ldd-station-actions>

<!-- Kennzeichen: icon und title optional; title beim Überfahren und Antippen -->
<ldd-work-card number="2610019" :flags="[{ key: 'path', label: 'Weg verlassen', color: 'c4', icon: 'regular-exclamation-triangle', title: 'Außerhalb des Regelwegs: …' }]" />

<!-- Sammelleiste: „Weiter an …“, „Verschieben“, dann Slot bulk -->
<ldd-work-list :items="rows" selectable v-model:selected="picked" :next-step-of="(item, key) => item.nextStep" :move="{ labels, workspaceId }" @next-all="forwardPicked" @moved="load" />
```

Ein gemeinsames „Weiter“ gibt es nur bei gleichem Ziel und ohne Pflichtgrund; sonst steht dort ein Hinweis.

**Viele Ziele (ab 4.22.1):** Ziele mit `more: true` (Ordo; fehlt = `false`) liegen eingeklappt unter „Weitere Ziele (n)“, aufgeklappt je Gruppe nach Arbeitsplatz sortiert. Die Suche findet immer alle; das Suchfeld richtet sich nach der Gesamtzahl. Ohne direkte Ziele ist die Liste gleich offen.

**Eigene Beschriftung (ab 4.23):** `label` ersetzt „Verschieben“ an Knopf und Fenstertitel, `icon` das Pfeilkreuz (beide auch über `:move`). Beispiel Ordo: „Zu mir holen“ mit `regular-long-arrow-left`, wenn die Position bei jemand anderem liegt und man sie holen darf. Der Text kommt fertig übersetzt vom Plugin; das Fenster bleibt sonst gleich.

### 7.52 Weg in Schritten, Muster „Produktionsweg“ (ab 4.20, Opus-Vertrag 0.31)
`ldd-route` zeigt je Schritt **eine** Zeile: Prozess, Maschine, wichtigste Werte, Anweisung; Kennzeichen „jetzt“, „von Hand“, „Abweichung von der Bestellung“. „Bearbeiten“ klappt den Schritt auf. Passt alles, genügt **„Weg bestätigen und weiter an …“**. Ohne `editable` sieht es gleich aus, nur ohne Bedienelemente. Keine Rahmen in Rahmen: Schritte und Auswahl sind durch Linien getrennt.

```html
<ldd-route :steps="steps" :editable="route.access.level !== 'view'" :access-reason="route.access.reason"
    :instruction="route.instruction?.text" :warnings="warnings" :next-label="nextName" :dirty="changed" :busy="saving" :error="error"
    @confirm="confirmAndForward" @save="save" @discard="load" @move="reorder" @drop="drop">
    <template #edit="{ step }">
        <ldd-choice-list v-model="draft[step.key].stationId" :label="$tc('…machine')" :options="machineOptions(step)" />
        <!-- Felder aus den Einstellungsarten und Anweisung: Sache des Plugins -->
    </template>
    <template #add><mt-button size="small" variant="secondary" @click="add">…</mt-button></template>
</ldd-route>
```
```js
// Aus der Antwort GET job/{id}/route (Beispiel, gehört ins Plugin)
steps: route.steps.map((s) => ({
    key: s.id || s.ref, title: s.process.label, state: s.state, station: s.station,
    values: s.fields.filter((f) => f.value !== null).map((f) => ({ label: f.label, value: f.valueLabel, manual: f.origin?.type === 'manual', deviation: !!f.deviation })),
    instruction: s.instruction?.text, manual: s.origin === 'manual', deviation: s.fields.some((f) => f.deviation),
    canEdit: s.allowedChanges.length > 0, canDrop: s.allowedChanges.includes('drop'), lockedReason: s.lockedReason,
})),
machineOptions: (s) => s.machines.map((m) => ({ value: m.station.id, title: m.station.name, meta: `${m.waiting} warten`,
    tags: m.suggested ? ['Vorschlag'] : [], warnings: m.issues.map((i) => i.message) })),
// Unpassende Maschinen und Maschinen ohne Arbeitsplatz bleiben wählbar (Opus 0.31): nur `warnings`, nie `disabled`.
// Bestätigt wird beim Speichern (409 OPUS__ROUTE_CONFIRMATION_REQUIRED → `confirmedWarnings`).
```
`ldd-choice-list` kennt `disabled` mit `reason` für wirklich nicht wählbare Einträge. Zugeklappt wird mit „Einklappen“ („Fertig“ bleibt der Abschluss der Arbeit). `ldd-choice-list` taugt auch für „mehrere markierte auf eine andere Maschine“ (`relocate-preview`). Einstellungsfelder, Speichern, Sammelform-Frage und Rechte bleiben in Opus.

### 7.53 Werkzeugkasten „Position bewegen“ (ab 4.25, Benutzer 25.12., Ordo-Vertrag 1.53.7 §5.34.15)
Ein ruhig umrandeter Kasten an der Position, überall gleich (`ldd-position-tools`). „Weiter“ bleibt der auffälligste Knopf.

| Platz | Inhalt |
|---|---|
| 1 | „Weiter an …“ (Hauptaktion); gibt es keinen nächsten Schritt: „Weiter“ grau mit Grund |
| 2 | „Verschieben“ bzw. „Zu mir holen“ (Pfeil nach links), sonst „Verschieben“ grau mit Grund |
| 3 | „Zurückgeben“; grau mit Grund, sonst Ziel als Tooltip, Warnung mit Rückfrage, danach „Rückgängig“ |
| danach | Slot `contact`, dann „…“ für alles Übrige |

- **Feste Breiten (4.25.1):** Platz 2 und 3 immer 142 px (nur Symbol: 40/44 px), gleich für aktiv, grau und jede Beschriftung; in der Akte auch Platz 1 (230 px, lange Namen gekürzt mit Tooltip). Fehlt „…“, bleibt sein Platz frei.
- **Schmale Spalten (4.25.3):** Der Kasten ist ein Raster und bricht nie um. Fehlt Platz, werden erst Platz 1 (lange Stationsnamen gekürzt), dann Platz 2 und 3 schmaler (in der Akte bis 118 px); „…“ bleibt bis zu einer Spalte von 420 px daneben. Plugins setzen keine eigenen Breiten und geben der Spalte mindestens 420 px (Symbolansicht 190 px).
- **Tabellen und Listenzeilen (4.25.5):** Platz 1 ist nie schmaler als sein Knopf (kompakt und in jeder Tabellenzelle); die Spalte wird breiter, notfalls scrollt die Tabelle. Gekürzt wird nur in der Akte.
- **Feste Plätze:** Was nicht geht, ist grau und nennt den Grund (Klick, Finger, Tastatur); nichts rückt nach. Kein weiterer Ort für diese Funktionen, auch nicht doppelt im Menü „…“ (`back`, `move`, `reroute`, `return` werden dort ausgeblendet).
- **Ohne Umbau:** `ldd-station-actions` (`:move`, `:move-button`, `:return-button`, `:move-in`), `ldd-work-card` (`move`, `moveButton`, `returnButton`, `moveIn`, auch je `positions[]`) und `ldd-work-list` (Sammelleiste, `:move`) benutzen ihn selbst. Eigene Tabellen und Listen setzen `<ldd-position-tools compact>` an die **vorletzte Stelle, vor „…“**.
- **Zurückgeben:** mit `returnButton` (Ordo) direkt an das Ziel des Servers; sonst bei `moveIn.canReturn` die Rückgabe der Verschiebung; sonst das Fenster, beschränkt auf die Zielgruppe `back`. Das Kennzeichen „von …: Grund“ hat keinen eigenen Knopf mehr (nur noch „Rückgängig“).
- **Sammelleiste bei gemischter Auswahl:** Einträge mit `moveButton.mode = 'none'` werden ausgelassen; daneben steht „2 von 3 lassen sich verschieben. <Grund>“ (`toolsOf(item, key)`, Vorgabe: bei `selection-keys` die Position aus `positions[]`/`rows[]`, sonst die Felder des Eintrags).
- **„Rückgängig“** erscheint nach jeder Bewegung als Balken unten (und am Kennzeichen beim Empfänger, solange er nicht begonnen hat).
- Seit 4.25.4: „Rückgängig“ am Kennzeichen schließt auch den Balken derselben Verschiebung. Liefert Ordo `moveIn.kind = 'fetch'`, heißt es „von {from}, geholt durch {user}“. In der Akte steht die Nummer nur im Pfad und in der Kopfkarte (Überschrift nur für Vorlesegeräte); die Suche in der Kopfleiste behält ab 900 px Platz (mindestens 200 px), der Pfad kürzt; bis 1199 px bleiben vom Pfad der letzte Teil und vom Datum das Kalenderzeichen.
- Seit 4.25.5: In der Akte wird ab 900 px der letzte Pfadteil (die Nummer) nie gekürzt; für eine breitere Suche weichen bis 1599 px das Datum (bis 1099 px auch das Kalenderzeichen) und bis 1365 px die vorderen Pfadteile. Während das Rückgängig im Kennzeichen läuft, ist „Rückgängig“ im Balken gesperrt. Die Rückfrage bei „Zu mir holen“ heißt „Trotzdem holen“.

#### Feste Wörter (alle Plugins: Oberfläche, Servertexte, Protokoll, Hilfen, Einrichtung)
| Deutsch | Englisch | Bedeutung | ersetzt |
|---|---|---|---|
| Weiter an <Station> | Next: <station> | Arbeit hier fertig, nächster Schritt | Weiterleiten |
| Verschieben | Move | frei gewählte Station oder Maschine | Umleiten (intern), Verlegen, Andere Maschine, Abgeben an |
| Zurückgeben | Return | an die Station, von der die Position kam | Zurück, Zurück an, Zurück an Absender |
| Zu mir holen | Bring to me | von einer anderen Station an die eigene | Zurückholen |
| Rückgängig | Undo | die eigene letzte Bewegung aufheben | – |

Eigene Vorgänge, getrennt benannt: **Lieferant wechseln** (mit Storno „Stornieren und Lieferant wechseln“), **Problem melden**, **Anhalten**, **Ersatz produzieren**; Maschine für einen kommenden Schritt: „Maschine wählen“; beim Abschalten einer Station: „Aufträge verschieben und abschalten“. Technische Schlüssel, Routen, Fehlercodes und Rechte bleiben; alte Protokolleinträge bleiben lesbar. Prüfung: `./check.sh all` (Ausnahmen in `check-woerter.ignore`).

#### Prüfliste: Ansichten, die eine Position zeigen (je Ansicht Kasten da, Platz richtig, nichts in „…“)
| Plugin | Ansicht | Baustein heute | offen |
|---|---|---|---|
| Ordo | Stationsliste (`lo-station-queue`), Arbeitsplatz (`lo-workspace`), „Meine Aufgaben“ (`lo-my-tasks`) | `ldd-work-card` / `ldd-work-list` | `moveButton`/`returnButton` durchreichen |
| Ordo | Akte, Weg der Position (`lo-order-path`) | `ldd-station-actions` | Objekte durchreichen |
| Ordo | Aufgabenliste (`lo-task-list`) | eigenes `ldd-move` | auf `ldd-position-tools` |
| Proba | Warteschlange (`lp-queue`), Druckdaten-Akte (`lp-artwork-actions`) | `ldd-station-actions`, `ldd-move` (Sammel) | prüfen; Sammelleiste auf Kasten |
| Opus | Auftragskarte, Auftragsakte, Stationsansicht | `ldd-station-actions`, `ldd-move` | Stationsansicht (Sammel) auf Kasten |
| Vectura | Versandplatz (`lv-dispatch-page`): Karte, Positionszeile, Sammelauswahl | `ldd-station-actions`, `ldd-move` | Positionszeile und Sammelauswahl auf Kasten |
| Pecunia | Mahnliste, Abrechnung, Rechnungen, Eingänge (`lz-move-in-list`) | `ldd-station-actions`, `ldd-move`, Kennzeichen | Eingänge: Kasten ergänzen (sonst kein „Zurückgeben“) |
| LieferLotse, Mensura, Partnerportal | keine Stationsansicht mit Positionen | – | bei neuen Ansichten ergänzen |

## 8. CSS- und Code-Regeln

- BEM mit Präfix: `p-<block>__<element>--<modifier>` (Bausteine `ldd-`, eigene Klassen des Plugins im Plugin-Präfix); Zustände als `is--active`, `is--warn`,
  `is--inactive`, `is--off`.
- Gemeinsame Bausteine ohne Entitätsnamen (`p-status`, `p-chip`, `p-tabs`, `p-header`); Seiten
  und Karten mit Entitätsnamen (`ld-supplier-detail`, `lm-overview`).
- Komponenten setzen `<präfix>DesignClass` aus dem Mixin an ihr Wurzelelement.
- Keine Verzweigung nach Designrichtung mehr (kein `v-if="p-Design === …"`, keine
  `.p-design--a|b|c`-Selektoren in neuem Code).
- Farben nie als Hex in Komponenten-SCSS, sondern als Token; neue Farben zuerst hier eintragen.
- Barrierefreiheit: Schalter mit `aria-pressed`, Reiter mit `aria-current`, Navigation mit
  `aria-label`; Tooltips ergänzen, ersetzen aber keinen sichtbaren Text.
- Texte immer als Snippet in **de-DE und en-GB**.

## 9. Checkliste für ein neues Plugin

1. Freies Präfix wählen, in Abschnitt 1 und in `plugins.conf` eintragen (angebunden `ja`).
2. `./sync.sh <name>` ausführen, in `main.js` `import './ld-admin-design';`, in die `CLAUDE.md` des Plugins
   den Hinweis „Admin-Design kommt aus ~/projekte/sw6-entwicklung-lohndruckerei/ld-admin-design – dort ändern, nicht lokal“.
3. Modul mit Farbe `#0B6E79` und passendem Icon registrieren; Menüplatz nach 7.4.
4. Listenseite nach 7.7, Detailseite mit Kopfkarte und Reitern nach 7.4/7.5.
5. Leere Zustände, Hilfetexte und Fehlertexte nach 7.8/7.9 – für jedes Feld. Mit der
   Plugin-Markierung (7.11) prüfen: Zähler „Felder ohne Hilfetext“ muss auf jeder Seite 0 sein;
   `./hilfetexte.py <name>` muss 0 melden.
6. Rechte je Bereich (Shopware-Rollen); nicht erlaubte Aktionen ausblenden oder deaktivieren.
7. Im Shop prüfen, auch bei schmalem Fenster (unter 1000 px).
8. Vollbild-Arbeitsplätze (eigene Route ohne Menü) brauchen einen eigenen Scroll-Bereich (7.12).

## 9a. Aufräumen nach der Entscheidung für B (je Plugin, erledigt mit 2.0.0)

Die Reste für A und C sind mit Vorlage 2.0.0 aus der Vorlage entfernt. Im Plugin selbst heißt das: keine Zweige
`v-if="<p>Design === 'a'|'c'"`, keine Stile `.<p>-design--a|c`, kein Konfigfeld `adminDesign` in `config.xml`,
keine Nutzung von `p-toolbar`, `p-tiles`, `p-tile` (für Übersichten `p-tile-board`, 7.13).

## 9b. Umstellung eines Plugins auf 2.0.0

1. Plugin-Hauptordner auf `main`, sauber. Trockenlauf: `python3 ld-admin-design/migrate-2.0.py <plugin-ordner> <präfix>`
   (zeigt, was sich ändert und was von Hand zu prüfen ist).
2. `… --write` ersetzt in den eigenen Admin-Quellen alle Design-Namen `<präfix>-<name>` durch `ldd-<name>`
   (Klassen mit BEM-Teilen, Komponenten, Mixins, Snippet-Schlüssel, CSS-Variablen) und `<präfix>DesignClass` durch
   `lddDesignClass`. Eigene Klassen des Plugins bleiben unverändert.
3. Von Hand: Treffer unter „Von Hand prüfen“ erledigen (entfallene Bausteine, `<präfix>Design`-Store, `--a`/`--c`,
   Konfigfeld `adminDesign`, Namenskollisionen zwischen eigenen und Design-Klassen). Jede Seite mit `lddDesignClass` am
   Wurzelelement braucht daneben eine eigene Klasse im Plugin-Präfix (Marker, 7.11).
4. `./sync.sh <name>` (2.0.0), alle Plugins gemeinsam bauen, im Shop prüfen (Konsole ohne Fehler, ein einziges
   `<style id="ld-admin-design-styles">`).

## 9c. Umstellung eines Plugins auf 3.0.0
1. `./sync.sh <plugin>` (nur auf Signal von Umgebung). Der Rahmen zeigt die Leiste immer, auch mit einem Arbeitsplatz.
2. In `registerWorkspace`: `entries` (ersetzen die Reiter), `counts` (ersetzen `count` je Reiter), `notices` (Warnungen), Einrichtungsseiten mit `setup: true`.
3. Im Aufruf von `ldd-workspace-frame`: `areas` und `@select` entfernen, `active` bleibt; Suchfeld in den Slot `search`; Slots `brand`/`tabs` entfernen;
   nach Aktionen, die Zähler ändern, `window.ldAdminWorkspaces.refresh()`.
4. Eigene Hex-Farben durch Variablen ersetzen (7.19), Seiten im Dunkelmodus prüfen.
5. Reihenfolge im Entwurf des Benutzers: Pecunia bekommt einen neuen Arbeitsplatz „Buchhaltung“ mit den Einträgen Offene Zahlungen, Überfällig, Erstattungen;
   unter Einrichtung Zuschläge, Bedingungen, Mahnstufen, Feiertage.

## 9d. Umstellung eines Plugins auf 4.0.0 (Stichtag, A4 b)
1. Kein Plugin synchronisiert vorher einzeln: Umgebung LD-DEV stößt `./sync.sh all --build` an, wenn Ordo Stufe 1 bereit ist (vorher DB-Dump).
2. Fach-Plugins: nichts zu ändern. Ihre `entries` sind automatisch Stationstypen „Liste“; ohne Ordo-Arbeitsplätze sieht alles aus wie 3.0.
   Optional: `?station=`/`lddWorkspace.station` lesen, wenn eine Station filtern soll (z. B. „Prüfen Folie“).
3. Ordo: `registerStationNav(…)`, `workspaceHomeRoutes(…)` in die Routen, die Startroute zusätzlich in `registerWorkspace({ routes })`,
   Route `stations/mine` am Server (Ordo-Vertrag 1.21, admin-api.md 5.12), Einrichtung ruft `stationTypes()` und nach dem Speichern `reloadStations()`.
   Ordo umgesetzt auf `arbeitsplatz/stationen` (Vertrag 1.21, 5.12.4a): `homeRoute: 'ld.ordo.home'`, ohne `setupRoute` (Einrichtung ist ein
   `setup`-Eintrag).
4. Vorab ausprobieren: `./sync.sh <plugin> --to <plugin>/src/Resources/app/administration/src/ld-admin-design` rendert diesen Stand.
   **`--to` ersetzt den Zielordner ganz**; seit 4.0.0 lehnt das Skript jeden nicht leeren Ordner ab, der kein gerenderter ld-admin-design-Ordner
   ist (Schutz vor gelöschtem Plugin-Ordner oder Worktree).
5. Im Shop prüfen: ohne Ordo-Arbeitsplätze Leiste wie 3.0; mit „Datenprüfung“ (mit RIP) und „Produktion“ (ohne RIP) Leiste, Zähler,
   Startseiten, Kacheln anpassen, leere ausblenden, Nur ansehen, Dunkelmodus.

## 9e. Umstellung eines Plugins auf 4.2.0
1. Kommt mit dem nächsten Stichtag (`./sync.sh all --build` durch Umgebung LD-DEV). Rein ergänzend: ohne Anmeldungen ändert sich nichts.
2. Ordo: `registerFramedPage({ route: 'sw.order.detail', workspace: 'ld.ordo.workspace', tabs, allowedForeign, title })` (oder `registerFramedRoute`
   mit `keepTabs`), `fullBackend` in `stations/mine`, `homeEndpoint` in `registerStationNav`, `lo-contact-buttons` auf `ldd-contact`;
   Links aus Stationslisten in die Bestellansicht mit `?station=&ws=` (wie bisher). Die Route `sw.order.detail` muss dann nicht mehr in
   `registerWorkspace({ routes })` stehen (die gerahmte Seite samt Kind-Routen bleibt für den Guard offen).
3. Wer eine eigene Akte hat: Knopf „Neues Fenster“ über das Benutzermenü des Rahmens oder `openFileWindow(to)`.
4. Plugins mit Kennzahlen für Startseiten: `registerHomeTile(…)` (7.23). Mail- und Telefon-Links durch `ldd-contact` ersetzen (7.24).
5. Im Shop prüfen: Prüfliste aus 7.22, Kacheln anpassen (an/ab, verschieben, Vorgabe), Mail/Anrufen mit und ohne Angaben, Dunkelmodus.

## 9f. Umstellung eines Plugins auf 4.4.0 (Korrekturen vor dem Neuaufbau)
Rein ergänzend: Nach dem Sync (Umgebung LD-DEV, `./sync.sh all --build`) läuft jedes Plugin unverändert. Sofort wirksam ohne Plugin-Änderung sind:
„Öffnen in …“ als Menü (7.15), Einrichtung nur für Einrichter in der Leiste (7.18; **wer Einrichtung zeigen will, setzt `setupPrivilege`**), Erklärung
im Rahmen eingeklappt, gleiche Meldungen nur einmal (7.26), feste Reihenfolge der Aktionsleiste (7.20). Danach stellt jede Plugin-Sitzung um
(Übergabeliste je Plugin: `fragenkatalog/UEBERGABE-ADMIN-DESIGN-4.4.md`):
1. **Helfer (7.26):** eigene Geld-, Datums-, Header- und Fehlertext-Funktionen löschen und `format.js`/`api.js` importieren; kein festes `'de-DE'`.
   Eigene Erfolgsmeldungen in Diensten und nach dem Neuladen entfernen (eine Meldung je Aktion).
2. **Bausteine (7.27–7.29):** eigene Grund-Dialoge auf `ldd-reason-modal`, Protokolle auf `ldd-timeline`, Seiten- und Listenrahmen auf `ldd-page`,
   `ldd-detail-page`, `ldd-entity-list` (Mensura, Vectura).
3. **Station (7.30):** Filter, Suche und Sonderfunktionen in `ldd-station-bar` (Slot `station-bar`); eigene Köpfe und Knopfzeilen entfernen;
   Überschrift = Stationsname; gemeinsame Knöpfe nur über `ldd-station-actions` (Akte: Slot `station-actions`, Liste: `compact`).
4. **Zusatzinfos (7.31):** alles, was die Station nicht braucht, in `ldd-section` unten, eingeklappt, feste Reihenfolge; leere Bereiche weglassen.
5. **Leiste (7.18):** `setupPrivilege` und `setupTitle` in `registerWorkspace` setzen; Ordo `setupPrivilege` in `registerStationNav`.
6. Im Shop prüfen (je Rolle mit `docker/browser -u test-…`): keine Einrichtung in der Arbeitsleiste ohne Recht, Stationsleiste an jeder Station an
   derselben Stelle, Aktionsleiste in gleicher Reihenfolge, Zusatzinfos zu, eine Erfolgsmeldung je Aktion, Zeiten in Europe/Berlin, Dunkelmodus.

## 9g. Umstellung eines Plugins auf 4.6.0
- **Alle:** nichts zu tun. Der Kopf (7.33) kommt mit dem Rahmen; Datenschluss und Kalender erscheinen, sobald Mensura bzw. Ordo aktiv sind.
- Wer im Stationen-Modus `heading` selbst auf den Stationsnamen setzt (z. B. `station ? station.name : …`), kann das lassen oder vereinfachen (7.30).
- Eigene Anlegen-/Kopieren-Knöpfe außerhalb von `ldd-entity-list` folgen derselben Regel: ohne Recht ausblenden (§11.10).
- **Ordo:** Startseite aus Widgets mit den Bausteinen aus 7.34 (Sitzung „Ordo Kern: Widget-Bibliothek“, `kern/widgets`).

## 10. Frontend (Storefront) – nicht Teil dieses Systems

Dieses Designsystem gilt **nur für die Administration**. Anzeigen der Plugins im Frontend
(z. B. Konfigurator, Kalkulation, Druckdaten-Upload, Lieferhinweise) richten sich nach dem
Shopware-System-Design und nach dem **gesonderten Storefront-Theme der Lohndruckerei**, das
eigenständig entwickelt wird. Admin-Tokens und `p-`-Klassen werden im Frontend nicht verwendet.
Gemeinsam bleiben nur Begriffe, Icons (soweit im Theme verfügbar) und die Zuordnung
Kategorie → Farbe, sofern das Theme sie übernimmt.
