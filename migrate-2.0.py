#!/usr/bin/env python3
"""Stellt ein Plugin auf Vorlage 2.0.0 um (gemeinsames Präfix ldd-). Ohne --write nur Bericht.

  python3 migrate-2.0.py <plugin-ordner> <präfix> [--write]

Ersetzt in den eigenen Admin-Quellen des Plugins (nicht im generierten Ordner ld-admin-design/) alle Design-Namen
`<präfix>-<name>` durch `ldd-<name>` (Klassen, Komponenten, Mixins, Snippet-Schlüssel, CSS-Variablen, BEM-Teile
`__x` und `--x` mit), `<präfix>DesignClass` durch `lddDesignClass`. Eigene Klassen des Plugins bleiben.
Meldet, was von Hand zu tun ist: entfallene Bausteine (toolbar, tiles, tile), `<präfix>Design`-Store, A/C-Zweige,
Klassen, die das Plugin selbst definiert und die so heißen wie ein Design-Name (Kollision), sowie Zeilen mit
import()/from-Pfad (Pfade werden nie umbenannt; eigener Baustein mit Design-Namen muss von Hand umbenannt werden).
"""
import pathlib, re, sys

root = pathlib.Path(__file__).parent
args = [a for a in sys.argv[1:] if not a.startswith('--')]
write = '--write' in sys.argv
if len(args) != 2:
    sys.exit(__doc__)
plugin = pathlib.Path(args[0]).expanduser()
p = args[1]
REMOVED = {'toolbar', 'tiles', 'tile'}
roots = [t for t in root.joinpath('migrate-2.0.tokens').read_text().split() if t not in REMOVED]
roots.sort(key=len, reverse=True)
alt = '|'.join(re.escape(t) for t in roots)
# Name: p-<root>, danach kein Buchstabe/Ziffer und kein weiterer „-wort“-Teil (aber __ und -- sind erlaubt)
rx = re.compile(r'(?<![A-Za-z0-9_])' + re.escape(p) + r'-(' + alt + r')(?![A-Za-z0-9]|-[A-Za-z0-9])')
rx_removed = re.compile(r'(?<![A-Za-z0-9_])' + re.escape(p) + r'-(' + '|'.join(REMOVED) + r')(?![A-Za-z0-9]|-[A-Za-z0-9])')
src = plugin / 'src/Resources/app/administration'
files = [f for f in src.rglob('*') if f.is_file() and f.suffix in {'.js', '.twig', '.html', '.scss', '.json', '.css'}
         and 'ld-admin-design' not in f.parts and 'node_modules' not in f.parts]
manual = []
changed = 0
own_defs = re.compile(r'^\s*[.&]?\.?' + re.escape(p) + r'-(' + alt + r')\b[^;{]*\{', re.M)
for f in files:
    text = f.read_text(encoding='utf-8')
    rel = f.relative_to(plugin)

    def repl(m):
        # Pfade in import()/from/require nie umbenennen (Ordner und Dateien heißen weiter so);
        # eine Zeile mit Registrierung + Pfad ist ein eigener Baustein des Plugins mit Design-Namen
        ls = text.rfind('\n', 0, m.start()) + 1
        le = text.find('\n', m.end())
        line = text[ls:le if le >= 0 else len(text)]
        if re.search(r'import\s*\(|\bfrom\s+[\'"]|require\s*\(|import\s+[\'"]', line) and ('/' in line):
            manual.append(f'{rel}: eigener Baustein/Pfad mit Design-Namen, nicht umbenannt (Zeile {text[:m.start()].count(chr(10)) + 1}): {line.strip()[:90]}')
            return m.group(0)
        return 'ldd-' + m.group(1)
    new = rx.sub(repl, text)
    new = new.replace(f'{p}DesignClass', 'lddDesignClass')
    new = new.replace('ldd-design--b', 'ldd-design')
    for m in rx_removed.finditer(text):
        manual.append(f'{rel}: entfallener Baustein {m.group(0)} (Zeile {text[:m.start()].count(chr(10)) + 1})')
    for m in re.finditer(rf'{p}Design(?!Class)|ldd-design--[ac]\b|{p}-design--[ac]\b', text):
        manual.append(f'{rel}: {m.group(0)} (Zeile {text[:m.start()].count(chr(10)) + 1}) – Zweig/Store entfernen')
    if f.suffix == '.scss':
        for m in own_defs.finditer(text):
            manual.append(f'{rel}: Kollision? Plugin definiert selbst {m.group(0).strip()[:60]}')
    if new != text:
        changed += 1
        if write:
            f.write_text(new, encoding='utf-8')
for x in plugin.rglob('config.xml'):
    if 'vendor' not in x.parts and 'adminDesign' in x.read_text(encoding='utf-8'):
        manual.append(f'{x.relative_to(plugin)}: Feld adminDesign entfernen (DESIGN.md 9a Nr. 4)')
print(f'{"Geändert" if write else "Würde ändern"}: {changed} von {len(files)} Dateien')
if manual:
    print('\nVon Hand prüfen:')
    print('\n'.join('  - ' + m for m in manual))
else:
    print('Nichts von Hand.')
