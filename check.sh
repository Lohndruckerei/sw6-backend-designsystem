#!/usr/bin/env bash
# Prüft Vorlage und Plugins auf ersetzte Wörter (DESIGN.md 7.53) und auf Positions-Bausteine ohne Werkzeugkasten.
#   ./check.sh            nur die Vorlage
#   ./check.sh all        Vorlage und alle Plugins aus plugins.conf
#   ./check.sh ordo ...   Vorlage und die genannten Plugins
# Ausnahmen: check-woerter.ignore (je Zeile <ordner>:<sprache>:<schlüssel>). Ende mit 1, wenn die Vorlage Treffer hat.
cd "$(dirname "$0")" && exec python3 - "$@" <<'PY'
import json, pathlib, re, sys

root = pathlib.Path.cwd()
base = root.parent if root.parent.name != 'worktrees' else root.parents[3]
ignore_file = root / 'check-woerter.ignore'
ignore = {line.split('#')[0].strip() for line in ignore_file.read_text().splitlines()} if ignore_file.exists() else set()
WORDS = {
    'de': r'weiterleit|umleit|umgeleitet|verleg|andere maschine|abgeben an|zurück an|zurückholen|^zurück$',
    'en': r'\bforward(ed|ing)?\b|re-?rout|send(ing)? back|hand over to',
}

def texts(node, path=''):
    if isinstance(node, dict):
        for key, value in node.items():
            yield from texts(value, f'{path}.{key}' if path else key)
    elif isinstance(node, str):
        yield path, node

def words(name, files):
    hits = 0
    for file in files:
        lang = 'de' if 'de-DE' in file.name else 'en'
        for key, value in texts(json.loads(file.read_text())):
            if re.search(WORDS[lang], value, re.I) and f'{name}:{lang}:{key}' not in ignore:
                print(f'  {name}:{lang}:{key}  „{value}“')
                hits += 1
    return hits

def boxes(name, source):
    hits = 0
    for file in source.rglob('*.js'):
        if 'ld-admin-design' in file.parts or 'node_modules' in file.parts:
            continue
        text = file.read_text(errors='ignore')
        for tag in re.finditer(r'<ldd-(work-card|station-actions)\b((?:"[^"]*"|\'[^\']*\'|[^>"\'])*)>', text):
            if not re.search(r':move\b|:move-button|:positions\b|v-bind="', tag.group(2)):
                line = text.count('\n', 0, tag.start()) + 1
                print(f'  {name}: {file.relative_to(source)}:{line}  <ldd-{tag.group(1)}> ohne :move')
                hits += 1
    return hits

print('Wörter in der Vorlage:')
failed = words('vorlage', sorted((root / 'vorlage/snippet').glob('*.json')))
print(f'  {failed} Treffer')

wanted = sys.argv[1:]
if wanted:
    for line in (root / 'plugins.conf').read_text().splitlines():
        parts = [p for p in line.split('#')[0].strip().split('|') if p]
        if not parts:
            continue
        name = parts[0]
        if wanted != ['all'] and name not in wanted:
            continue
        source = base / f'sw6-{name}' / 'src'
        if not source.is_dir():
            continue
        print(f'{name}:')
        files = [f for f in source.rglob('*.json') if re.search(r'(de-DE|en-GB)\.json$', f.name) and '/administration/src/' in f.as_posix()
                 and 'ld-admin-design' not in f.parts and 'node_modules' not in f.parts]
        found = words(name, sorted(files)) + boxes(name, source / 'Resources/app/administration/src')
        print(f'  {found} Hinweise')
sys.exit(1 if failed else 0)
PY
