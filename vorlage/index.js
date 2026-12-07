/**
 * Lohndruckerei Admin-Design (Richtung B · Druckbogen) für __PLUGIN__.
 *
 * Seiten mit metaInfo nutzen das Mixin `__P__-page-title` (Tab-Titel beim Verlassen zurücksetzen).
 * Komponenten nutzen das Mixin `__P__-design` (`__P__Design`, `__P__DesignClass`) und setzen
 * `__P__DesignClass` an ihr Wurzelelement. `__P__Design` ist immer 'b'; die Wahl A/B/C über
 * `__PLUGIN__.config.adminDesign` und user_config `__KEY__.admin-design` gibt es nicht mehr.
 * Bausteine: __P__-design-switch (nur noch „Markieren“), __P__-status, __P__-chip, __P__-transport-chip,
 * __P__-tabs, __P__-info-card, __P__-tile-board, __P__-picker, __P__-workplace-jump, __P__-workspace-frame (mit workspace.js); Klassen siehe design.scss und DESIGN.md.
 */
import './design.scss';
import deDE from './snippet/de-DE.json';
import enGB from './snippet/en-GB.json';
import { DEFAULT_DESIGN } from './constants';
import registerMarker from './marker';

const STORE_ID = '__P__Design';

Shopware.Locale.extend('de-DE', deDE);
Shopware.Locale.extend('en-GB', enGB);

// Plugin-Markierung (Testmodus, Alt+Umschalt+M) – gemeinsam für alle Lohndruckerei-Plugins.
registerMarker();

// Shopwares Hauptmenü fragt den Shop-Namen (core.basicInformation) ab; ohne system_config:read antwortet die API
// mit 403, und Shopware zeigt „Fehlende Berechtigungen“ – z. B. für Arbeitsplatz-Benutzer nach dem Login.
// Ohne das Recht gleich Shopwares eigenen Rückfallwert nehmen (DESIGN.md 7.12). Nur einmal für alle Plugins.
if (!window.ldAdminShopNameFix) {
    window.ldAdminShopNameFix = true;
    Shopware.Component.override('sw-admin-menu', {
        methods: {
            loadShopName() {
                if (!Shopware.Service('acl')?.can('system_config:read')) {
                    this.shopName = 'Shopware';

                    return;
                }

                this.$super('loadShopName');
            },
        },
    });
}

// Feste Richtung B. Der Store bleibt mit gleicher Form, damit Plugins, die ihn lesen oder
// ensureLoaded()/setDesign() aufrufen, unverändert laufen; es wird nichts mehr geladen oder gespeichert.
Shopware.Store.register({
    id: STORE_ID,

    state: () => ({
        design: DEFAULT_DESIGN,
        defaultDesign: DEFAULT_DESIGN,
        userDesign: null,
    }),

    actions: {
        ensureLoaded() {
            return Promise.resolve();
        },

        /** Veraltet: Es gibt nur noch Richtung B. */
        setDesign() {
            return Promise.resolve();
        },
    },
});

Shopware.Mixin.register('__P__-design', {
    computed: {
        __P__Design() {
            return Shopware.Store.get(STORE_ID).design;
        },

        __P__DesignClass() {
            return ['__P__-design', `__P__-design--${this.__P__Design}`];
        },
    },
});

// Tab-Titel zurücksetzen (DESIGN.md 7.12): Shopwares metaInfo() setzt nur document.title und stellt beim Verlassen
// nichts zurück; Seiten ohne eigenes metaInfo behielten sonst den alten Titel (z. B. „Datenprüfung“). Das Mixin merkt
// sich den Titel vor der Seite und setzt ihn beim Verlassen zurück, sofern er noch der eigene ist. Für jede Seite mit
// metaInfo: mixins: [Shopware.Mixin.getByName('__P__-page-title')]. __P__-workspace-frame nutzt es schon.
const previousTitles = new WeakMap();
Shopware.Mixin.register('__P__-page-title', {
    beforeCreate() {
        previousTitles.set(this, document.title);
    },

    beforeUnmount() {
        const own = typeof this.$options.metaInfo === 'function' ? this.$options.metaInfo.call(this)?.title : null;
        if (own && document.title === own && previousTitles.has(this)) {
            document.title = previousTitles.get(this);
        }
        previousTitles.delete(this);
    },
});

Shopware.Component.register('__P__-design-switch', () => import('./component/design-switch'));
Shopware.Component.register('__P__-status', () => import('./component/status'));
Shopware.Component.register('__P__-chip', () => import('./component/chip'));
Shopware.Component.register('__P__-transport-chip', () => import('./component/transport-chip'));
Shopware.Component.register('__P__-tabs', () => import('./component/tabs'));
Shopware.Component.register('__P__-info-card', () => import('./component/info-card'));
Shopware.Component.register('__P__-tile-board', () => import('./component/tile-board'));
Shopware.Component.register('__P__-picker', () => import('./component/picker'));
Shopware.Component.register('__P__-workplace-jump', () => import('./component/workplace-jump'));
// Vollbild-Arbeitsplatz (DESIGN.md 7.12); Routen und Guard: import { registerWorkspace, workspaceRoutes } from './ld-admin-design/workspace'
Shopware.Component.register('__P__-workspace-frame', () => import('./component/workspace-frame'));
