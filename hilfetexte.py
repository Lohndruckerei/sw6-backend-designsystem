#!/usr/bin/env python3
"""
Findet Admin-Felder ohne Hilfetext (DESIGN.md 7.9) in den Plugins aus plugins.conf.

    ./hilfetexte.py                 alle angebundenen Plugins, Liste je Datei
    ./hilfetexte.py mensura vectura nur diese Plugins
    ./hilfetexte.py --summe         nur Anzahl je Plugin
    ./hilfetexte.py --streng        Exit 1, wenn etwas fehlt (für CI)

Geprüft werden Feld-Komponenten (mt-*/sw-*) in *.html.twig und in `template:`-Strings der *.js-Dateien
unter src/Resources/app/administration/src (ohne den generierten Ordner ld-admin-design/).
Ein Feld zählt, wenn es eine Beschriftung hat (`label`/`:label`) und weder `help-text` noch
`:help-text`/`helpText` trägt. Felder ohne Beschriftung (z. B. in Tabellenzeilen) zählen nicht.
Ausnahme im Template: Kommentar `{# hilfetext: nein #}` oder `<!-- hilfetext: nein -->` direkt vor dem Feld.
Statische Prüfung – im Admin zeigt die Plugin-Markierung (Alt+Umschalt+M, DESIGN.md 7.11) dasselbe live.
"""
import os
import re
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))
SUB = 'src/Resources/app/administration/src'

FIELDS = [
    'mt-text-field', 'mt-number-field', 'mt-textarea', 'mt-switch', 'mt-checkbox', 'mt-select',
    'mt-datepicker', 'mt-colorpicker', 'mt-email-field', 'mt-url-field', 'mt-password-field',
    'mt-unit-field', 'mt-text-editor', 'mt-slider',
    'sw-text-field', 'sw-number-field', 'sw-textarea-field', 'sw-switch-field', 'sw-checkbox-field',
    'sw-select-field', 'sw-single-select', 'sw-multi-select', 'sw-entity-single-select',
    'sw-entity-multi-select', 'sw-entity-multi-id-select', 'sw-datepicker', 'sw-colorpicker',
    'sw-email-field', 'sw-url-field', 'sw-password-field', 'sw-text-editor', 'sw-media-field',
    'sw-radio-field', 'sw-boolean-radio-group', 'sw-tagged-field', 'sw-code-editor',
]
TAG = re.compile(r'<(' + '|'.join(re.escape(f) for f in sorted(FIELDS, key=len, reverse=True)) + r')(?=[\s/>])((?:"[^"]*"|\'[^\']*\'|[^>"\'])*)>', re.S)
LABEL = re.compile(r'(?:^|\s)(?::|v-bind:)?label\s*=')
HELP = re.compile(r'(?:^|\s)(?::|v-bind:)?(?:help-text|helpText)\s*=')
SKIP = re.compile(r'hilfetext:\s*nein', re.I)


def plugins(names):
    entries = []
    with open(os.path.join(ROOT, 'plugins.conf'), encoding='utf-8') as fh:
        for line in fh:
            line = line.strip()
            if not line or line.startswith('#'):
                continue
            cols = [c.strip() for c in line.split('|')]
            name, folder, active = cols[0], os.path.expanduser(cols[1]), cols[5] if len(cols) > 5 else 'ja'
            if (names and name in names) or (not names and active == 'ja'):
                entries.append((name, folder))
    return entries


def label_of(attrs):
    m = re.search(r'(?:^|\s)(:?label)\s*=\s*"([^"]*)"', attrs)
    return (m.group(2) if m else '?').strip()[:70]


def scan_file(path):
    with open(path, encoding='utf-8') as fh:
        text = fh.read()
    found = []
    for m in TAG.finditer(text):
        tag, attrs = m.group(1), m.group(2)
        if not LABEL.search(attrs) or HELP.search(attrs):
            continue
        before = text[max(0, m.start() - 120):m.start()]
        if SKIP.search(before.split('\n<')[-1] if '<' in before else before):
            continue
        line = text.count('\n', 0, m.start()) + 1
        found.append((line, tag, label_of(attrs)))
    return found


def main(argv):
    flags = {a for a in argv if a.startswith('--')}
    names = [a for a in argv if not a.startswith('--')]
    total = 0
    for name, folder in plugins(names):
        base = os.path.join(folder, SUB)
        hits = []
        for dirpath, dirnames, filenames in os.walk(base):
            dirnames[:] = [d for d in dirnames if d not in ('ld-admin-design', 'node_modules')]
            for fn in sorted(filenames):
                if fn.endswith(('.twig', '.js')):
                    path = os.path.join(dirpath, fn)
                    hits += [(os.path.relpath(path, folder),) + h for h in scan_file(path)]
        total += len(hits)
        print(f'== {name}: {len(hits)} Felder ohne Hilfetext')
        if '--summe' not in flags:
            for rel, line, tag, label in hits:
                print(f'  {rel}:{line}  <{tag}> {label}')
    return 1 if ('--streng' in flags and total) else 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
