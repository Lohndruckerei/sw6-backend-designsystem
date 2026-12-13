# Projekt: ld-admin-design („Lohndruckerei“-Backend-Design)

Zentrale Quelle für das Aussehen und die Bedienung der **Shopware-Administration** aller
Lohndruckerei-Plugins (LieferLotse, Mensura und alle weiteren). Ziel: Die Mitarbeiter finden in
jedem Plugin dasselbe Look-and-Feel vor, und die Bedienung bleibt intuitiv.

- Regeln: [DESIGN.md](DESIGN.md). Gemeinsame Admin-Bausteine: `vorlage/`.
- Es gibt kein Basis-Plugin. `./sync.sh` kopiert die Vorlage mit dem Präfix des jeweiligen Plugins
  nach `src/Resources/app/administration/src/ld-admin-design/` in jedes Plugin aus `plugins.conf`.
- Änderung am Design: `vorlage/` und DESIGN.md anpassen, `VERSION` erhöhen, committen,
  `./sync.sh all --build`, in jedem Plugin im Shop prüfen und im Plugin-Repo committen.
- Ein Plugin anbinden oder umstellen (eigenen `design/`-Ordner ablösen) nur nach Abstimmung mit
  dem Benutzer; in LieferLotse und Mensura wird parallel entwickelt.
- Gilt nur für das Backend. Das Frontend bekommt ein gesondertes Storefront-Theme (eigenes Projekt).
- Designrichtung **B · Druckbogen** (Entscheidung des Benutzers, 02.12.2026). Seit Vorlage 1.3.0 gilt nur B,
  der Schalter zeigt nur noch „Markieren“. Die Plugins räumen ihre A/C-Zweige selbst auf (DESIGN.md 9a);
  hat Vorlage 2.0.0 (freigegeben 11.12.2026) die Kompatibilitätsreste entfernt und das gemeinsame Präfix `ldd-` eingeführt;
  Umstellung je Plugin: DESIGN.md 9b, `migrate-2.0.py`. Seit 3.0.0 (Auftrag 12.12.2026): neuer Arbeitsplatz-Rahmen und Dunkelmodus (DESIGN.md 7.18, 7.19, 9c).
  Seit 4.0.0 (Stationen-Konzept Fassung 2, Stufe 1): Leiste aus Ordo-Arbeitsplätzen, Stationstypen, Startseiten, Aktionsleiste (DESIGN.md 7.20, 9d);
  seit 4.2.0 (Stufe 5): Shopware-Seiten im Rahmen und Akten-Fenster, Startseiten-Kacheln, Mail/Anrufen (DESIGN.md 7.22–7.24, 9e);
  kommt an einem Stichtag in alle Plugins (A4 b), Sync stößt Umgebung LD-DEV an.
- Shell-Befehle laufen auf LD-DEV (per SSH als `claude_ai`). Nach Änderungen an `sync.sh` das
  Ausführungsrecht prüfen (`chmod +x`).
- Texte auf Deutsch; Snippets in de-DE und en-GB.

## Sitzungen und Worktrees (Schema LD-DEV)
Einheitliches Schema aller Projekte (`../CLAUDE.md`, Abschnitt „Ordner, Worktrees und Sitzungen“). Worktrees bestehen dauerhaft; die Sitzung eines Bereichs
wird erst gestartet, wenn dort gearbeitet wird. Bereiche testen im Worktree mit gezielten Tests; Sync in die Plugins nur
im Hauptordner, den die Hauptsitzung vergibt (`git checkout --detach <commit>`, danach zurück auf `main`).

| Ebene | Ordner | Branch | Sitzung |
|---|---|---|---|
| Hauptordner | `ld-admin-design/` | `main` | **Admin-Design-Entwicklung** (Hauptsitzung): Doku, Version, Vertrag, Merges, Sync in die Plugins; vergibt den Hauptordner |
| Arbeitsplatz | `.claude/worktrees/arbeitsplatz` | `arbeitsplatz/<thema>` | Admin-Design Arbeitsplatz: Vorlage `vorlage/`, DESIGN.md, sync.sh |

## Git
- Repository: git@github.com:Lohndruckerei/sw6-backend-designsystem.git (Branch `main`)
- Zugriff über Deploy-Key `~/.ssh/backend_designsystem_deploy` (in `core.sshCommand` hinterlegt, ohne Passphrase)
- Nach jeder getesteten Änderung committen und pushen; nie force-pushen.
- **Vorlagen-Versionen (Benutzer, Runde 31, 07.12.2026, ad-30-1 a):** Kleine Versionen (1.x: neue Bausteine, Ergänzungen,
  Fehlerbehebungen, nichts fällt weg) ohne Freigabe herausgeben und danach kurz melden. Eine große Version (2.0.0, alle
  Plugins müssen anpassen) nur mit Freigabe des Benutzers.
