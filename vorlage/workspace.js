/**
 * Vollbild-Arbeitsplätze (DESIGN.md 7.12), gemeinsam für alle Lohndruckerei-Plugins.
 *
 * - `workspaceRoutes()` liefert die beiden coreRoutes für `Module.register` (Arbeitsplatz und Akte).
 * - `registerWorkspace()` meldet den Arbeitsplatz im gemeinsamen Register `window.ldAdminWorkspaces` an.
 *   Der erste geladene Stand richtet Register und Workspace-Guard ein, alle weiteren melden sich nur an.
 * - Workspace-Guard: Wer nur Rechte für Arbeitsplätze hat (Rechte-Präfixe aller angemeldeten Arbeitsplätze
 *   und deren erlaubte fremde Rechte), wird von jeder anderen Admin-Seite auf seinen ersten erlaubten
 *   Arbeitsplatz geleitet (auch von Shopwares Seite „Keine Berechtigung“). Offen bleiben die eigenen Routen,
 *   Anmeldung und Sperrbildschirm. Das ist Bedienführung; die Daten schützt der Server.
 * - `openWorkspaceWindow()` öffnet den Arbeitsplatz in einem eigenen Fenster (fester Name, kein zweites Fenster).
 */

/** Diese Routen leitet der Guard nie um (Anmeldung, Sperrbildschirm). */
const OPEN_ROUTES = /^(sw\.login\.|sw\.inactivity\.login)/;
/** Nach Anmeldung und Seitenwechsel erneut prüfen: Rechte und Plugin-Bundles kommen nach der Anmeldung verzögert. */
const RECHECK_MS = [0, 300, 1000, 2500];
/** Stand der Register-Schnittstelle (2 = loadNav/loadNotices/refresh, ab 3.0; 3 = Stationen, Quelle, Mein Tag, ab 4.0). */
const REGISTRY_VERSION = 3;
/** Stationstypen anderer Plugins und die Übergangstypen aus den `entries` der heutigen Arbeitsplätze: `legacy:<route>:<name>`. */
const LEGACY_TYPE = /^legacy:([^:]+):(.+)$/;
const WINDOW_PREFIX = 'ld-workspace-';
const WINDOW_FEATURES = 'popup=yes,width=1440,height=900';

function routerInstance() {
    const root = Shopware.Application.getApplicationRoot?.();

    return root ? (root.config?.globalProperties?.$router || null) : null;
}

const lastKey = () => {
    const user = Shopware.Store.get('session').currentUser;

    return user ? `ld-admin-workspace-last.${user.id}` : null;
};

/**
 * Arbeitsplätze und Stationen der Quelle in Leistenform bringen (siehe loadNav). `legacy` ist der Stand der Plugin-Arbeitsplätze
 * (nur die, die der Benutzer darf): Übergangsstationen `legacy:<route>:<name>` holen dort Eintrag und Zähler.
 */
async function buildVirtual(layout, legacy) {
    const acl = Shopware.Service('acl');
    const byType = {};
    layout.workspaces.forEach((workspace) => workspace.stations.forEach((station) => { (byType[station.typeKey] ||= []).push(station); }));
    const counts = {};
    await Promise.all(Object.entries(byType).map(async ([key, stations]) => {
        const type = window.ldAdminWorkspaces?.stationType(key);
        if (!type || typeof type.counts !== 'function') {
            return;
        }
        try {
            Object.assign(counts, (await type.counts(stations)) || {});
        } catch {
            // ohne Zähler bleibt die Station sichtbar
        }
    }));

    function entryFor(station) {
        const base = { name: `st-${station.id}`, stationId: station.id, typeKey: station.typeKey };
        const found = LEGACY_TYPE.exec(station.typeKey);
        if (found) {
            const [, route, name] = found;
            const old = (legacy[route]?.entries || []).find((entry) => entry.name === name);
            if (!old) {
                return null;
            }

            return {
                ...base,
                label: station.name || old.label,
                icon: station.icon || old.icon,
                to: old.to || { name: route, params: { area: name } },
                match: { route, active: name },
                count: old.count,
                warn: old.warn,
            };
        }
        const type = window.ldAdminWorkspaces?.stationType(station.typeKey);
        if (!type || (type.privilege && acl && !acl.can(type.privilege))) {
            return null;
        }
        const to = typeof type.to === 'function' ? type.to(station) : null;
        const match = (typeof type.match === 'function' ? type.match(station) : null) || (to?.name ? { route: to.name, active: String(station.id) } : null);

        return {
            ...base,
            label: station.name,
            icon: station.icon || type.icon,
            to,
            match,
            count: counts[station.id]?.count,
            warn: counts[station.id]?.warn,
        };
    }

    const nav = { ...legacy };
    let any = false;
    layout.workspaces.forEach((workspace) => {
        const entries = workspace.stations.map(entryFor).filter(Boolean);
        if (!entries.length) {
            return;
        }
        any = true;
        const withCount = entries.filter((entry) => entry.count !== undefined && entry.count !== null);
        nav[`ldd:${workspace.id}`] = {
            virtual: true,
            id: workspace.id,
            title: workspace.name,
            icon: workspace.icon || 'regular-clipboard',
            mode: workspace.mode === 'view' ? 'view' : 'edit',
            order: workspace.order ?? 0,
            home: typeof layout.home === 'function' ? layout.home(workspace.id) : null,
            entries,
            count: withCount.length ? withCount.reduce((sum, entry) => sum + Number(entry.count || 0), 0) : null,
            warn: entries.some((entry) => entry.warn),
        };
    });
    if (any) {
        const keep = layout.keepLegacy || [];
        Object.keys(legacy).forEach((route) => {
            nav[route] = { ...legacy[route], hidden: !keep.includes(route) };
        });
    }

    return nav;
}

function createRegistry() {
    const workspaces = [];
    const listeners = new Set();
    const stationTypes = new Map();
    let source = null;
    let router = null;

    /** Rechte-Schlüssel (Bereich.Rolle) des Benutzers ohne Entity-Rechte (entity:read); null für Admins. */
    function privilegeKeys() {
        const acl = Shopware.Service('acl');
        if (!acl || acl.isAdmin()) {
            return null;
        }

        return (acl.privileges || []).filter((privilege) => !privilege.includes(':'));
    }

    const belongs = (key) => workspaces.some((workspace) => key.startsWith(workspace.privilegePrefix));
    // Erlaubte fremde Rechte: genauer Schlüssel ('ld_mensura.viewer') oder Präfix ('ld_mensura.*')
    const foreignAllowed = (key) => workspaces.some((workspace) => workspace.allowedForeign.some((entry) => (
        entry.endsWith('*') ? key.startsWith(entry.slice(0, -1)) : key === entry
    )));
    const isOwnRoute = (name) => workspaces.some((workspace) => (
        [workspace.route, workspace.fileRoute, ...workspace.routes].includes(name)
    ));

    const registry = {
        version: REGISTRY_VERSION,
        workspaces,

        register(workspace) {
            if (!workspaces.some((entry) => entry.route === workspace.route)) {
                workspaces.push(workspace);
                workspaces.sort((a, b) => a.order - b.order);
            }
            if (router) {
                check();
            }
        },

        /** Arbeitsplätze, die der aktuelle Benutzer öffnen darf (Recht `privilege`). */
        allowed() {
            const acl = Shopware.Service('acl');

            return acl ? workspaces.filter((workspace) => acl.can(workspace.privilege)) : [];
        },

        /**
         * Startziel: der erste erlaubte Arbeitsplatz nach `order`, aber Fach-Arbeitsplätze (Proba, Opus, Vectura-Versand)
         * vor Übersichts-Arbeitsplätzen (Ordo, `overview: true`): Ordo ist Start nur für Leitstand und Kundenservice.
         */
        home() {
            const all = registry.allowed();
            // Nie ein Arbeitsplatz, den der Benutzer nur ansehen darf, solange es einen zum Bearbeiten gibt.
            const editable = all.filter((workspace) => registry.canEdit(workspace));
            const list = editable.length ? editable : all;
            const last = registry.last();

            return list.find((workspace) => workspace.route === last)
                || list.find((workspace) => !workspace.overview)
                || list[0];
        },

        /**
         * Darf der Benutzer in diesem Arbeitsplatz bearbeiten? `workspace` ist der Eintrag oder seine Route. Ohne
         * `editPrivilege` gilt das Recht `privilege` als Bearbeiten (Arbeitsplatz ohne reinen Ansehen-Modus).
         */
        canEdit(workspace) {
            const entry = typeof workspace === 'string' ? workspaces.find((item) => item.route === workspace) : workspace;
            const acl = Shopware.Service('acl');
            if (entry && entry.virtual) {
                return entry.mode !== 'view';
            }
            if (!entry || !acl) {
                return false;
            }

            return !entry.editPrivilege || acl.can(entry.editPrivilege);
        },

        /** Zuletzt benutzter Arbeitsplatz dieses Benutzers (Route) oder null; Urlaubsvertretung landet dort wieder. */
        last() {
            try {
                return window.localStorage.getItem(lastKey());
            } catch {
                return null;
            }
        },

        remember(route) {
            try {
                if (route && lastKey()) {
                    window.localStorage.setItem(lastKey(), route);
                }
            } catch {
                // Ohne Speicher gilt das Startziel nach Regel
            }
        },

        /** Zähler aller erlaubten Arbeitsplätze mit `count`: { <route>: { count, warn } }; Fehler einzelner werden übergangen. */
        loadCounts() {
            const list = registry.allowed().filter((workspace) => typeof workspace.count === 'function');

            return Promise.all(list.map((workspace) => Promise.resolve()
                .then(() => workspace.count())
                .then((result) => [workspace.route, result])
                .catch(() => null)))
                .then((pairs) => Object.fromEntries(pairs.filter((pair) => pair && pair[1] && pair[1].count !== undefined && pair[1].count !== null)));
        },

        /**
         * Leiste für den Rahmen: die Arbeitsplätze der Plugins (3.0) und, wenn eine Quelle Stationen liefert, deren Arbeitsplätze
         * als `ldd:<id>` mit `virtual: true`; die Plugin-Arbeitsplätze tragen dann `hidden: true` (außer `layout.keepLegacy`).
         */
        loadNav() {
            return registry.loadLegacyNav().then(async (legacy) => {
                const layout = await registry.loadLayout();
                let nav = legacy;
                if (layout) {
                    nav = await buildVirtual(layout, legacy);
                }
                registry.lastNav = nav;

                return nav;
            });
        },

        /**
         * Leisteneinträge und Zähler aller erlaubten Arbeitsplätze (3.0): { <route>: { entries: [{ name, label, icon, to?, setup?,
         * count?, warn? }], count, warn } }. `entries` darf ein Array oder eine Funktion (auch async) sein, `counts` liefert die Zähler
         * je Eintrag in einer Abfrage; fehlt `counts`, gilt `count` (Summe). Fehler einzelner Arbeitsplätze werden übergangen.
         */
        loadLegacyNav() {
            const list = registry.allowed();

            return Promise.all(list.map((workspace) => Promise.resolve()
                .then(async () => {
                    const entries = typeof workspace.entries === 'function' ? await workspace.entries() : (workspace.entries || []);
                    const perEntry = typeof workspace.counts === 'function' ? (await workspace.counts()) || {} : {};
                    const total = typeof workspace.count === 'function' ? await workspace.count() : null;
                    const merged = (entries || []).map((entry) => ({ ...entry, ...(perEntry[entry.name] || {}) }));
                    const withCount = merged.filter((entry) => entry.count !== undefined && entry.count !== null);
                    const sum = withCount.reduce((acc, entry) => acc + Number(entry.count || 0), 0);
                    const warn = !!(total && total.warn) || merged.some((entry) => entry.warn);

                    return [workspace.route, {
                        entries: merged,
                        count: total && total.count !== undefined && total.count !== null ? total.count : (withCount.length ? sum : null),
                        warn,
                    }];
                })
                .catch(() => null)))
                .then((pairs) => Object.fromEntries(pairs.filter(Boolean)));
        },

        /**
         * Hinweise aller erlaubten Arbeitsplätze (3.0): `notices` je Arbeitsplatz ist ein Array oder eine Funktion (auch async)
         * mit `{ key, level: 'info'|'warn'|'err', text, to? }`. Doppelte Schlüssel zählen einmal.
         */
        loadNotices() {
            const list = registry.allowed().filter((workspace) => workspace.notices);

            return Promise.all(list.map((workspace) => Promise.resolve()
                .then(() => (typeof workspace.notices === 'function' ? workspace.notices() : workspace.notices))
                .then((items) => (items || []).map((item) => ({ plugin: workspace.plugin, workspace: workspace.route, ...item })))
                .catch(() => [])))
                .then((lists) => {
                    const seen = new Set();

                    return lists.flat().filter((item) => item && item.key && item.text && !seen.has(item.key) && seen.add(item.key));
                });
        },

        /**
         * Stationstyp anmelden (4.0, DESIGN.md 7.20): `{ key, plugin, label, icon, kind: 'flow'|'overview', privilege?, to(station),
         * match?(station), counts?(stations), tiles?(stations), actions?(ctx) }`. Fehlt der Typ (Plugin nicht aktiv), blendet die Leiste
         * dessen Stationen aus; die Einrichtung zeigt „Plugin nicht aktiv“.
         */
        registerStationType(type) {
            if (type && type.key) {
                stationTypes.set(type.key, { kind: 'flow', icon: 'regular-circle', ...type });
            }
        },

        stationType(key) {
            return stationTypes.get(key) || null;
        },

        /**
         * Quelle der Arbeitsplätze und Stationen (Ordo): `{ load: () => Promise<Layout>, home?(workspaceId|null) => Route }`.
         * Layout = `{ workspaces: [{ id, name, icon?, mode: 'edit'|'view', order?, stations: [{ id, typeKey, name, icon?, config? }] }] }`.
         * Hat der Benutzer mindestens einen Arbeitsplatz mit Stationen, ersetzt das Layout die Arbeitsplätze der Plugins in der Leiste;
         * sonst und ohne Quelle gilt alles wie in 3.x.
         */
        registerSource(next) {
            if (next && typeof next.load === 'function') {
                source = next;
            }
        },

        hasSource() {
            return !!source;
        },

        /** Alle wählbaren Stationstypen für die Einrichtung: angemeldete Typen und die Übergangstypen aus den heutigen Einträgen. */
        availableTypes() {
            const registered = [...stationTypes.values()].map((type) => ({ ...type, legacy: false }));
            const legacy = [];
            workspaces.forEach((workspace) => {
                const nav = registry.lastNav?.[workspace.route];
                (nav?.entries || []).forEach((entry) => legacy.push({
                    key: `legacy:${workspace.route}:${entry.name}`,
                    plugin: workspace.plugin,
                    label: entry.label,
                    icon: entry.icon || 'regular-circle',
                    kind: 'flow',
                    legacy: true,
                }));
            });

            return [...registered, ...legacy];
        },

        /** Letzter geladener Stand (für den Rahmen beim Seitenwechsel, damit die Leiste nicht flackert). */
        lastNav: null,
        lastLayout: null,

        /** Layout der Quelle oder null (keine Quelle, Fehler, kein Arbeitsplatz). */
        loadLayout() {
            if (!source) {
                return Promise.resolve(null);
            }

            return Promise.resolve()
                .then(() => source.load())
                .then((layout) => {
                    const list = (layout?.workspaces || []).filter((workspace) => (workspace.stations || []).length);
                    registry.lastLayout = list.length ? { ...layout, workspaces: list, home: source.home || null } : null;

                    return registry.lastLayout;
                })
                .catch(() => null);
        },

        /** Kacheln für „Mein Tag“: `workspaceId` null = alle Arbeitsplätze der Person. [{ id, name, tiles: [{ key, title, value?, text?, to?, warn?, component?, props? }] }] */
        loadTiles(workspaceId = null) {
            const layout = registry.lastLayout;
            if (!layout) {
                return Promise.resolve([]);
            }
            const list = layout.workspaces.filter((workspace) => workspaceId === null || String(workspace.id) === String(workspaceId));
            const nav = registry.lastNav || {};

            return Promise.all(list.map(async (workspace) => {
                const entries = nav[`ldd:${workspace.id}`]?.entries || [];
                const tiles = [];
                // Vorgabe: je Station eine Zählerkachel
                entries.forEach((entry) => tiles.push({
                    key: entry.name,
                    title: entry.label,
                    icon: entry.icon,
                    value: entry.count ?? null,
                    warn: !!entry.warn,
                    to: entry.to,
                }));
                // Zusätzlich die Kacheln der Stationstypen (z. B. Auslastung, überfällig)
                const byType = {};
                workspace.stations.forEach((station) => { (byType[station.typeKey] ||= []).push(station); });
                await Promise.all(Object.entries(byType).map(async ([key, stations]) => {
                    const type = stationTypes.get(key);
                    if (!type || typeof type.tiles !== 'function') {
                        return;
                    }
                    try {
                        ((await type.tiles(stations)) || []).forEach((tile) => tiles.push({ key: `${key}.${tile.key}`, ...tile }));
                    } catch {
                        // eine Kachel darf die Startseite nicht verhindern
                    }
                }));

                return { id: workspace.id, name: workspace.name, tiles };
            }));
        },

        /** Die offenen Rahmen laden Leiste und Hinweise sofort neu (z. B. nach einer Aktion, die Zähler ändert). */
        refresh() {
            listeners.forEach((listener) => listener());
        },

        onRefresh(listener) {
            listeners.add(listener);

            return () => listeners.delete(listener);
        },

        /** true, wenn der Benutzer ausschließlich Arbeitsplatz-Rechte hat (dann ohne normale Administration). */
        isWorkspaceOnly() {
            const keys = privilegeKeys();
            if (!keys) {
                return false;
            }
            return keys.some(belongs) && keys.every((key) => belongs(key) || foreignAllowed(key));
        },

        /** Ziel des Guards für eine Route: true (bleiben) oder die Route des ersten erlaubten Arbeitsplatzes. */
        target(to) {
            const name = String(to?.name || '');
            if (!name || OPEN_ROUTES.test(name) || isOwnRoute(name) || !registry.isWorkspaceOnly()) {
                return true;
            }
            const home = registry.home();

            return home ? { name: home.route } : true;
        },
    };

    function check() {
        const redirect = registry.target(router.currentRoute.value);
        if (redirect !== true) {
            router.replace(redirect);
        }
    }

    let timers = [];
    function recheck() {
        timers.forEach((timer) => window.clearTimeout(timer));
        timers = RECHECK_MS.map((ms) => window.setTimeout(check, ms));
    }

    // Der Router ist beim Laden der Plugins noch nicht da: alle 50 ms erneut versuchen (höchstens 20 s).
    function install(attempt = 0) {
        router = routerInstance();
        if (!router) {
            if (attempt < 400) {
                window.setTimeout(() => install(attempt + 1), 50);
            }

            return;
        }
        router.beforeEach((to) => registry.target(to));
        // Nach der Anmeldung leitet Shopware aufs Dashboard, bevor Benutzer und Rechte geladen sind; deshalb nach
        // jedem Seitenwechsel und jeder Änderung der Sitzung (Benutzer, Rechte) noch einige Male nachprüfen.
        router.afterEach(() => recheck());
        Shopware.Store.get('session').$subscribe(() => recheck());
        recheck();
    }

    install();

    return registry;
}

/**
 * Arbeitsplatz anmelden (einmal je Plugin, z. B. in der index.js des Moduls).
 *
 * @param {object} options
 * @param {string} options.route            Routenname des Arbeitsplatzes, z. B. 'ld.proba.workspace'
 * @param {string} [options.fileRoute]      Routenname der Akte, z. B. 'ld.proba.workspaceFile'
 * @param {string} options.privilege        Recht zum Öffnen, z. B. 'ld_proba.viewer'
 * @param {string} options.privilegePrefix  Rechte-Präfix des Plugins, z. B. 'ld_proba.'
 * @param {string[]} [options.routes]       weitere eigene Vollbild-Routen, die der Guard offen lässt
 *                                          (z. B. 'ld.opus.setup')
 * @param {string[]} [options.allowedForeign] fremde Rechte, die ein Arbeitsplatz-Benutzer zusätzlich haben darf:
 *                                          Schlüssel ('ld_mensura.viewer') oder Präfix ('ld_mensura.*')
 * @param {string} options.title            Snippet-Schlüssel des Titels (Umschalter, Fenstertitel)
 * @param {string} [options.icon]           Icon (Meteor), Standard 'regular-clipboard'
 * @param {string} [options.adminRoute]     Route „Zurück zur Administration“, z. B. 'ld.proba.index'
 * @param {number} [options.order]          Reihenfolge im Umschalter und als Ziel des Guards (klein = zuerst)
 * @param {string} [options.editPrivilege] Recht zum Bearbeiten (z. B. 'ld_opus.editor'). Hat der Benutzer nur `privilege`
 *                                          (Ansehen), zeigt der Rahmen „Nur ansehen“, die Leiste ein Auge, und das Plugin blendet
 *                                          alle Aktionen aus (`lddWorkspace.canEdit`, DESIGN.md 7.12). Ohne Angabe immer bearbeiten.
 * @param {Function} [options.count]       `() => Promise<{ count, warn? }>`: Zähler und Warnung in der linken Leiste; ohne count kein Zähler.
 *                                          Leichte Abfrage (z. B. nur Gesamtzahl, limit 1), sie läuft alle 60 s und beim Öffnen.
 * @param {Array|Function} [options.entries] Einträge der linken Leiste (3.0): `[{ name, label, icon, to?, setup? }]` oder eine Funktion
 *                                          (auch async, z. B. die Opus-Stationen). `label` ist ein Snippet-Schlüssel. Ohne `to` öffnet der
 *                                          Eintrag die Route des Arbeitsplatzes mit `params.area = name`; `setup: true` stellt ihn unter
 *                                          „Einrichtung“ (eingeklappt). Der Arbeitsplatz selbst steht in der Leiste, seine Reiter entfallen.
 * @param {Function} [options.counts]       `() => Promise<{ [entryName]: { count, warn? } }>`: Zähler und Warnton je Eintrag in einer Abfrage
 * @param {Array|Function} [options.notices] Hinweise (3.0): `[{ key, level: 'info'|'warn'|'err', text, to? }]` oder Funktion (auch async).
 *                                          Der Rahmen zeigt sie im Streifen unter der Kopfleiste und in der Glocke; `key` und `text`
 *                                          bestimmen, wann ein ausgeblendeter Streifen wieder erscheint (ändert sich ein Hinweis).
 * @param {boolean} [options.overview]      Übersichts-Arbeitsplatz (Ordo): Start nur, wenn der Benutzer keinen Fach-Arbeitsplatz
 *                                          hat; Vorgabe true für das Rechte-Präfix 'ld_ordo.', sonst false
 */
export function registerWorkspace(options) {
    // Ein Register aus einer älteren Vorlage (version < REGISTRY_VERSION) wird ersetzt; seine Arbeitsplätze ziehen um.
    ensureRegistry().register({
        plugin: '__PLUGIN__',
        prefix: '__P__',
        fileRoute: null,
        editPrivilege: null,
        routes: [],
        allowedForeign: [],
        icon: 'regular-clipboard',
        adminRoute: null,
        order: 100,
        entries: [],
        overview: options.privilegePrefix === 'ld_ordo.',
        ...options,
    });
}

/**
 * Die beiden coreRoutes (ohne Shopware-Menü) für `Module.register({ routes })`:
 * `<path>/:area?` und `<path>/:area/akte/:id`. Die Komponente bekommt `area` und `fileProp` als Props.
 *
 *   routes: { ...workspaceRoutes({ component: 'lp-workspace-page', path: '/proba', privilege: 'ld_proba.viewer' }) }
 *   → Routennamen 'ld.proba.workspace' und 'ld.proba.workspaceFile'
 */
export function workspaceRoutes({
    component,
    path,
    privilege,
    name = 'workspace',
    fileName = `${name}File`,
    fileProp = 'fileId',
}) {
    return {
        [name]: {
            component,
            path: `${path}/:area?`,
            coreRoute: true,
            props: { default: (route) => ({ area: route.params.area || null }) },
            meta: { privilege },
        },
        [fileName]: {
            component,
            path: `${path}/:area/akte/:id`,
            coreRoute: true,
            props: { default: (route) => ({ area: route.params.area || null, [fileProp]: route.params.id }) },
            meta: { privilege },
        },
    };
}

/** Name des eigenen Fensters je Arbeitsplatz. */
export function workspaceWindowName(route) {
    return WINDOW_PREFIX + String(route).replace(/[^a-z0-9]+/gi, '-');
}

/** Läuft diese Seite bereits im eigenen Fenster eines Arbeitsplatzes? */
export function isWorkspaceWindow() {
    return typeof window.name === 'string' && window.name.startsWith(WINDOW_PREFIX);
}

/** Arbeitsplatz im eigenen Fenster öffnen; ein schon offenes Fenster wird wiederverwendet. */
export function openWorkspaceWindow(route, params = {}) {
    const router = routerInstance();
    if (!router) {
        return null;
    }
    const { href } = router.resolve({ name: route, params });
    const target = window.open(href, workspaceWindowName(route), WINDOW_FEATURES);
    target?.focus();

    return target;
}

function ensureRegistry() {
    const existing = window.ldAdminWorkspaces;
    if (!existing || (existing.version || 1) < REGISTRY_VERSION) {
        window.ldAdminWorkspaces = createRegistry();
        (existing?.workspaces || []).forEach((workspace) => window.ldAdminWorkspaces.register(workspace));
    }

    return window.ldAdminWorkspaces;
}

/**
 * Stationstyp anmelden (ab 4.0, DESIGN.md 7.20). Ein Plugin meldet, was eine Station dieses Typs kann; Ordo (oder jede andere
 * Quelle) legt daraus Stationen an.
 *
 * @param {object} type
 * @param {string} type.key        z. B. 'opus.station', 'proba.check', 'lieferlotse.supplier'
 * @param {string} type.plugin     Plugin-Name
 * @param {string} type.label      sichtbarer Name des Typs (Einrichtung), Text oder Snippet-Schlüssel
 * @param {string} [type.icon]     Icon (Meteor)
 * @param {string} [type.kind]     'flow' (Durchlaufstation, Vorgabe) oder 'overview' (Übersicht ohne Durchlauf)
 * @param {string} [type.privilege] Recht, ohne das die Station in der Leiste fehlt (Bedienführung, der Server schützt)
 * @param {Function} type.to       `(station) => Routenziel` der Station (die Seite zeigt Rahmen, Liste, Akte)
 * @param {Function} [type.match]  `(station) => { route, active }`: wann die Station in der Leiste aktiv ist; Vorgabe `{ route: to.name, active: String(station.id) }`
 * @param {Function} [type.counts] `(stations) => Promise<{ [stationId]: { count, warn? } }>`: eine Abfrage für alle Stationen des Typs
 * @param {Function} [type.tiles]  `(stations) => Promise<[{ key, title, value?, text?, to?, warn?, component?, props? }]>`: Kacheln für „Mein Tag“
 */
export function registerStationType(type) {
    ensureRegistry().registerStationType(type);
}

/**
 * Quelle für Arbeitsplätze und Stationen anmelden (Ordo, einmal; ab 4.0, DESIGN.md 7.20).
 *
 * @param {object} options
 * @param {Function} options.load  `() => Promise<{ workspaces: [{ id, name, icon?, mode: 'edit'|'view', order?, stations: [{ id, typeKey, name, icon?, config? }] }], keepLegacy?: string[] }>`
 *                                 Der Server liefert nur Arbeitsplätze, die die Rollen des Benutzers bekommen haben.
 * @param {Function} [options.home] `(workspaceId|null) => Routenziel` der Startseite „Mein Tag“ (null = Gesamtseite der Person)
 */
export function registerWorkspaceSource(options) {
    ensureRegistry().registerSource(options);
}

/** Register aller Arbeitsplätze (nach `registerWorkspace`). */
export function workspaces() {
    return window.ldAdminWorkspaces ?? null;
}
