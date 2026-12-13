#!/usr/bin/env bash
# Überträgt die Vorlage (vorlage/) mit Präfix je Plugin in die Plugins.
#
#   ./sync.sh --list                 Plugins und Stand anzeigen
#   ./sync.sh <name>|all             übertragen (all = nur angebundene Plugins)
#   ./sync.sh <name>|all --check     nur prüfen, ob das Plugin aktuell ist (Exit 1 bei Abweichung)
#   ./sync.sh <name> --to <ordner>   in einen Ordner rendern (Test). ERSETZT den Ordner ganz: nur ein neuer/leerer oder ein
#                                    früher gerenderter Ordner, z. B. <plugin>/src/Resources/app/administration/src/ld-admin-design;
#                                    alles andere (Plugin-Ordner, Worktree) lehnt das Skript ab
#   ... --build                      danach Admin-Build, assets:install, cache:clear im Container
#   ... --force                      Schutz unten übergehen (nur nach Freigabe durch die Hauptsitzung des Plugins)
#
# Schutz: Ein Plugin wird nur übertragen, wenn sein Repo auf main steht und außer dem generierten Ordner und
# src/Resources/public keine Änderungen hat. Sonst wird es übersprungen (Exit 1): Hauptordner laufen oft auf
# losgelösten Test-Ständen anderer Sitzungen. Vor einem Sync die Hauptsitzung des Plugins fragen.
# Ein Admin-Build baut ALLE Plugins im Container (auch nicht angebundene wie Theme). Vor --build prüft das Skript
# deshalb jeden Plugin-Ordner neben ld-admin-design (sw6-*): Steht einer nicht auf main oder hat er Änderungen
# außerhalb des generierten Ordners und src/Resources/public, entfällt der Build (Exit 1). Vorher alle betroffenen
# Hauptsitzungen fragen; nach deren Freigabe mit --force.
#
# Ziel im Plugin: src/Resources/app/administration/src/ld-admin-design/
# Einbinden im Plugin (main.js):  import './ld-admin-design';
set -euo pipefail

ROOT="$(cd "$(dirname "$0")" && pwd)"
CONF="$ROOT/plugins.conf"
VERSION="$(tr -d '[:space:]' < "$ROOT/VERSION")"
COMMIT="$(git -C "$ROOT" rev-parse --short HEAD 2>/dev/null || echo '-')"
TARGET_SUB="src/Resources/app/administration/src/ld-admin-design"
CONTAINER="${LD_CONTAINER:-shopware}"

die() { echo "Fehler: $*" >&2; exit 2; }

entries() { grep -vE '^\s*(#|$)' "$CONF"; }

field() { echo "$1" | cut -d'|' -f"$2" | sed 's/^ *//;s/ *$//'; }

expand_path() { local p="$1"; echo "${p/#\~/$HOME}"; }

render() { # render <prefix> <plugin> <key> <ziel>
    local prefix="$1" plugin="$2" key="$3" out="$4"
    [[ "$prefix" =~ ^[a-z]{2}$ ]] || die "Präfix '$prefix' muss aus 2 Kleinbuchstaben bestehen."
    rm -rf "$out"
    mkdir -p "$out"
    cp -r "$ROOT/vorlage/." "$out/"
    local header="GENERIERT aus ld-admin-design ${VERSION} (${COMMIT}) – nicht hier ändern, sondern in ~/projekte/sw6-entwicklung-lohndruckerei/ld-admin-design/vorlage und ./sync.sh ausführen."
    while IFS= read -r -d '' f; do
        sed -i -e "s/__PLUGIN__/${plugin}/g" -e "s/__KEY__/${key}/g" -e "s/__VERSION__/${VERSION}/g" -e "s/__P__/${prefix}/g" "$f"
        case "$f" in
            *.js) sed -i "1i /* ${header} */" "$f" ;;
            *.scss) sed -i "1i // ${header}" "$f" ;;
        esac
    done < <(find "$out" -type f -print0)
    cat > "$out/README.md" <<EOF
# ld-admin-design (generiert)

${header}

Version: ${VERSION} · Stand: ${COMMIT} · Plugin-Präfix: \`${prefix}-\` · Design-Präfix: \`ldd-\` · Plugin: ${plugin}

Regeln und Bausteine: ~/projekte/sw6-entwicklung-lohndruckerei/ld-admin-design/DESIGN.md
EOF
    if grep -rq "__P__\|__PLUGIN__\|__KEY__\|__VERSION__" "$out"; then
        die "Platzhalter nicht vollständig ersetzt in $out"
    fi
}

repo_guard() { # repo_guard <name> <dir>: 0 = darf übertragen werden
    local name="$1" dir="$2" branch foreign
    [[ "$FORCE" == 1 ]] && return 0
    git -C "$dir" rev-parse --git-dir >/dev/null 2>&1 || return 0
    branch="$(git -C "$dir" rev-parse --abbrev-ref HEAD 2>/dev/null || echo '?')"
    if [[ "$branch" != "main" ]]; then
        echo "$name: ÜBERSPRUNGEN – Repo steht auf '$branch' statt main (vermutlich Test einer anderen Sitzung)." >&2
        echo "  Hauptsitzung des Plugins fragen; nach Freigabe mit --force." >&2
        return 1
    fi
    foreign="$(git -C "$dir" status --porcelain -uall | grep -vE "^...(${TARGET_SUB}/|src/Resources/public/)" || true)"
    if [[ -n "$foreign" ]]; then
        echo "$name: ÜBERSPRUNGEN – Repo hat Änderungen außerhalb des generierten Ordners:" >&2
        echo "$foreign" | head -5 | sed 's/^/  /' >&2
        echo "  Hauptsitzung des Plugins fragen; nach Freigabe mit --force." >&2
        return 1
    fi
}

build_guard() { # 0 = alle Plugin-Ordner sind frei für einen Admin-Build
    [[ "$FORCE" == 1 ]] && return 0
    local dir name branch foreign blocked=0
    for dir in "$ROOT"/../sw6-*/; do
        dir="${dir%/}"; name="$(basename "$dir")"
        git -C "$dir" rev-parse --git-dir >/dev/null 2>&1 || continue
        branch="$(git -C "$dir" rev-parse --abbrev-ref HEAD 2>/dev/null || echo '?')"
        foreign="$(git -C "$dir" status --porcelain -uall | grep -vE "^...(${TARGET_SUB}/|src/Resources/public/)" | head -3 || true)"
        if [[ "$branch" != "main" || -n "$foreign" ]]; then
            [[ "$blocked" == 0 ]] && echo "Admin-Build entfällt: Er baut alle Plugins, und diese Ordner sind belegt:" >&2
            blocked=1
            echo "  $name: $([[ "$branch" != main ]] && echo "steht auf '$branch'" || echo 'offene Änderungen:') $(echo "$foreign" | tr '\n' ' ')" >&2
        fi
    done
    if [[ "$blocked" == 1 ]]; then
        echo "  Hauptsitzungen fragen; nach Freigabe erneut mit --build --force (die Übertragung ist schon erfolgt)." >&2
        return 1
    fi
}

sync_one() { # sync_one <entry> <check> <to>
    local entry="$1" check="$2" to="$3"
    local name dir prefix plugin key
    name="$(field "$entry" 1)"; dir="$(expand_path "$(field "$entry" 2)")"
    prefix="$(field "$entry" 3)"; plugin="$(field "$entry" 4)"; key="$(field "$entry" 5)"

    local tmp; tmp="$(mktemp -d)"
    render "$prefix" "$plugin" "$key" "$tmp/out"

    if [[ -n "$to" ]]; then
        # Schutz: --to ersetzt den Zielordner ganz. Nur einen leeren/neuen Ordner oder einen früher gerenderten (README
        # „ld-admin-design (generiert)“) ersetzen, nie einen Plugin-Ordner, Worktree oder Git-Ordner.
        if [[ -e "$to" && -n "$(ls -A "$to" 2>/dev/null)" ]] && ! grep -qs '^# ld-admin-design (generiert)' "$to/README.md"; then
            rm -rf "$tmp"
            die "$to ist nicht leer und kein gerenderter ld-admin-design-Ordner – nichts geändert. --to ersetzt den Ordner ganz; z. B. <plugin>/$TARGET_SUB oder einen neuen Ordner angeben."
        fi
        rm -rf "$to"; mkdir -p "$(dirname "$to")"; cp -r "$tmp/out" "$to"
        echo "$name: gerendert nach $to"
        rm -rf "$tmp"; return 0
    fi

    [[ -d "$dir/src" ]] || die "$name: Projektordner $dir nicht gefunden."
    local target="$dir/$TARGET_SUB"

    if [[ "$check" == 1 ]]; then
        # Kopfzeilen (Stand) beim Vergleich ignorieren
        if diff -r -q -I 'GENERIERT aus ld-admin-design' -I '^Version: ' "$tmp/out" "$target" >/dev/null 2>&1; then
            echo "$name: aktuell"
        else
            echo "$name: VERALTET (oder nicht angebunden)"; rm -rf "$tmp"; return 1
        fi
        rm -rf "$tmp"; return 0
    fi

    repo_guard "$name" "$dir" || { rm -rf "$tmp"; return 1; }
    # Fehler hier ausdrücklich prüfen: sync_one läuft mit `|| RC=1`, dort greift set -e nicht.
    rm -rf "$target" \
        && mkdir -p "$(dirname "$target")" \
        && cp -r "$tmp/out" "$target" \
        || { echo "$name: FEHLER beim Kopieren nach $target" >&2; rm -rf "$tmp"; return 1; }
    rm -rf "$tmp"
    SYNCED=$((SYNCED + 1))
    echo "$name: übertragen nach $target (Version $VERSION, $COMMIT)"
}

build() {
    # Über docker/sw (gemeinsame Sperre im Container, siehe CLAUDE.md im Oberordner), nie direkt docker exec.
    # Nur die Erweiterungen bauen: Der volle Admin-Build läuft in der Docker-VM in den Speicher-Engpass.
    # Rechte: claude_ai und www-data teilen GID 1000, docker/sw läuft mit umask 002, src/Resources der Plugins ist
    # gruppenschreibbar (setgid). Deshalb kein chmod/chown vor oder nach dem Build; bei EACCES einmal docker/rechte.sh.
    local sw="$ROOT/../docker/sw"
    [[ -x "$sw" ]] || die "$sw nicht gefunden oder nicht ausführbar."
    echo "Admin-Build (nur Erweiterungen) im Container '$CONTAINER' …"
    local rc=0
    SW_CONTAINER="$CONTAINER" "$sw" "SHOPWARE_ADMIN_BUILD_ONLY_EXTENSIONS=1 bin/build-administration.sh && bin/console assets:install && bin/console cache:clear" || rc=$?
    (( rc == 0 )) || echo "Build fehlgeschlagen (Code $rc). Bei EACCES einmal $ROOT/../docker/rechte.sh ausführen." >&2
    return $rc
}

# ---------- Aufruf ----------
[[ $# -ge 1 ]] || { sed -n '2,/^set -euo/{/^set -euo/!p}' "$0"; exit 2; }

if [[ "$1" == "--list" ]]; then
    printf '%-14s %-6s %-16s %-10s %s\n' NAME PRÄFIX PLUGIN ANGEBUNDEN ORDNER
    while IFS= read -r e; do
        printf '%-14s %-6s %-16s %-10s %s\n' "$(field "$e" 1)" "$(field "$e" 3)-" "$(field "$e" 4)" "$(field "$e" 6)" "$(field "$e" 2)"
    done < <(entries)
    exit 0
fi

WHO="$1"; shift
CHECK=0; TO=""; BUILD=0; FORCE=0; SYNCED=0
while [[ $# -gt 0 ]]; do
    case "$1" in
        --check) CHECK=1 ;;
        --to) TO="$2"; shift ;;
        --build) BUILD=1 ;;
        --force) FORCE=1 ;;
        *) die "Unbekannte Option $1" ;;
    esac
    shift
done

RC=0
FOUND=0
while IFS= read -r e; do
    n="$(field "$e" 1)"
    if [[ "$WHO" == "all" ]]; then
        [[ "$(field "$e" 6)" == "ja" ]] || continue
    elif [[ "$WHO" != "$n" ]]; then
        continue
    fi
    FOUND=1
    sync_one "$e" "$CHECK" "$TO" || RC=1
done < <(entries)

[[ "$FOUND" == 1 ]] || { [[ "$WHO" == "all" ]] && echo "Noch kein Plugin angebunden (plugins.conf)." || die "Plugin '$WHO' nicht in plugins.conf."; }

if [[ "$BUILD" == 1 && "$CHECK" == 0 && -z "$TO" && "$FOUND" == 1 ]]; then
    if [[ "$SYNCED" -gt 0 ]]; then
        if build_guard; then
            build
        else
            RC=1
        fi
    else
        echo "Kein Plugin übertragen – Admin-Build entfällt."
    fi
fi

exit $RC
