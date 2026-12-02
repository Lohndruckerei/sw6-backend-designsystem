# Lohndruckerei Admin-Design

Gemeinsames Aussehen und gemeinsame Bedienung der **Shopware-6.7-Administration** aller
Lohndruckerei-Plugins (LieferLotse, Mensura, Vectura, Ordo, Proba, Opus …). Es gibt kein Basis-Plugin:
Dieses Repo ist die Quelle, jedes Plugin bekommt eine generierte Kopie mit eigenem Präfix und läuft allein.
Für das Frontend gilt es nicht (eigenes Storefront-Theme `sw6-theme`).

| Datei | Inhalt |
|---|---|
| [DESIGN.md](DESIGN.md) | Regeln: Farb-Tokens, Icons, Status, Chips, Reiter, Kopfkarten, Listen, leere Zustände, Hilfetexte, Vollbild-Arbeitsplatz |
| `vorlage/` | gemeinsame Admin-Bausteine (Store, Mixin, Komponenten, SCSS, Snippets de-DE/en-GB) |
| `VERSION` | Version der Vorlage |
| `plugins.conf` | angebundene Plugins mit Präfix, Plugin-Name und Schlüssel |
| `sync.sh` | überträgt die Vorlage nach `src/Resources/app/administration/src/ld-admin-design/` jedes Plugins |
| `hilfetexte.py` | findet Admin-Felder ohne Hilfetext (DESIGN.md 7.9) |
| [CLAUDE.md](CLAUDE.md) | Arbeitsweise für die Sitzung „Admin-Design-Entwicklung“ |

## Benutzung

```bash
./sync.sh --list            # Plugins und Stand
./sync.sh all --check       # welches Plugin ist veraltet?
./sync.sh <name>            # Vorlage in ein Plugin übertragen
./sync.sh all --build       # alle übertragen und Admin-Build über docker/sw
```

Der generierte Ordner im Plugin wird nie von Hand geändert. Ein Admin-Build baut alle Plugins im
Container. Deshalb vorher alle Hauptsitzungen fragen; `sync.sh` baut nur, wenn alle `sw6-*` frei sind
(sonst nach Freigabe `--force`). Einzelheiten stehen in DESIGN.md, Abschnitt 1.

Repository: Lohndruckerei/sw6-backend-designsystem (Branch `main`).
