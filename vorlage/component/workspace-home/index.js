import { workspaces } from '../../workspace';

/**
 * Startseiten (4.0, DESIGN.md 7.20, A1 c; Kacheln 4.2, DESIGN.md 7.23): Gesamt-Startseite der Person und je Ordo-Arbeitsplatz eine, im
 * Arbeitsplatz-Rahmen. Route über `workspaceHomeRoutes()` (Ordo); Prop `workspaceId` = Ordo-Arbeitsplatz, null = Gesamt.
 *
 * Kacheln: Zählerkachel je Station (Zahl, Warnton, Klick öffnet die Station), die `tiles` angemeldeter Stationstypen und ab 4.2 die
 * Kacheln der Plugins (`registerHomeTile`: Kennzahl, kurze Liste, eigene Komponente). Gesamt-Startseite: Abschnitt „Überblick“ mit den
 * Plugin-Kacheln, dann ein Abschnitt je Arbeitsplatz (Bearbeiten zuerst, jede Station nur einmal). Startseite eines Arbeitsplatzes:
 * seine Stationen und die Plugin-Kacheln, deren `stationTypes` darin vorkommen.
 *
 * Persönlich („Kacheln anpassen“): an- und abwählen und verschieben (Pfeile oder Ziehen), nur für den Benutzer in user_config
 * `<homeConfigKey>` bzw. `<homeConfigKey>.<workspaceId>` (Vorgabe 'ld.ordo.home'). Wert ab 4.2 `{ tiles: [id, …], hidden: [id, …] }`:
 * `tiles` = Reihenfolge, `hidden` = abgewählt; neue Kacheln erscheinen damit von selbst. Stand 4.0 `{ tiles }` (nur `tiles` sichtbar)
 * wird weiter gelesen. IDs: Stations-ID oder `tile:<key>`. Ohne eigene Wahl: `homeTiles` aus Ordo, sonst alle Stationen, dazu alle
 * Plugin-Kacheln; auf der Gesamt-Startseite nur die Arbeitsplätze zum Bearbeiten.
 */
const TILE_PREFIX = 'tile:';
const TILE_RELOAD_MS = 55000;

export default {
    template: `
<ldd-workspace-frame
    :route="homeRoute"
    :title="pageTitle"
    icon="regular-home"
    :home="true"
    :home-workspace="workspaceId"
    admin-route="sw.dashboard.index"
    @nav="onNav"
>
    <div class="ldd-workspace-home" :class="[lddDesignClass, { 'is--editing': editing }]">
        <div class="ldd-workspace-frame__head">
            <h1 class="ldd-workspace-frame__heading">{{ pageTitle }}</h1>
            <mt-button v-if="sections.length" variant="secondary" size="small" :disabled="saving" @click="toggleEdit">
                <mt-icon :name="editing ? 'regular-checkmark-xs' : 'regular-pencil-s'" size="12px" />
                {{ editing ? $tc('ldd-design.home.done') : $tc('ldd-design.home.customize') }}
            </mt-button>
            <mt-button v-if="editing && custom" variant="secondary" size="small" :disabled="saving" @click="resetConfig">
                {{ $tc('ldd-design.home.reset') }}
            </mt-button>
        </div>

        <p v-if="editing" class="ldd-workspace-home__hint">{{ $tc('ldd-design.home.customizeHelp') }}</p>

        <mt-empty-state
            v-if="loaded && !sections.length"
            :headline="$tc('ldd-design.home.emptyTitle')"
            :description="$tc('ldd-design.home.emptyText')"
            icon="regular-home"
        />

        <section v-for="section in visibleSections" :key="section.id" class="ldd-workspace-home__section">
            <h2 v-if="!workspaceId" class="ldd-workspace-home__title">
                <mt-icon :name="section.icon || 'regular-users'" size="16px" />
                <a v-if="!section.overview" href="#" @click.prevent="openWorkspace(section)">{{ section.name }}</a>
                <span v-else>{{ section.name }}</span>
                <mt-icon v-if="section.mode === 'view'" name="regular-eye" size="12px" v-tooltip="$tc('ldd-design.workspace.readOnly')" />
            </h2>
            <div class="ldd-workspace-home__tiles">
                <template v-for="(item, index) in itemsOf(section)" :key="item.id">
                    <div
                        v-if="editing"
                        class="ldd-workspace-home__tile is--edit"
                        :class="[{ 'is--off': !isShown(item), 'is--drag': dragId === item.id }, item.tile ? 'is--' + (item.tile.size || 'small') : null]"
                        draggable="true"
                        @dragstart="dragStart(item)"
                        @dragover.prevent
                        @drop.prevent="dropOn(section, item)"
                        @dragend="dragId = null"
                    >
                        <button
                            type="button"
                            class="ldd-workspace-home__pin"
                            :aria-pressed="isShown(item) ? 'true' : 'false'"
                            @click="toggleShown(item)"
                        >
                            <mt-icon :name="isShown(item) ? 'regular-checkmark-xs' : 'regular-plus-xs'" size="14px" />
                            <span>{{ item.label }}</span>
                        </button>
                        <span class="ldd-workspace-home__move">
                            <mt-icon name="regular-grip-vertical-s" size="12px" class="ldd-workspace-home__grip" />
                            <button
                                type="button"
                                :disabled="index === 0"
                                :aria-label="$t('ldd-design.home.moveBack', { name: item.label })"
                                @click="move(section, item, -1)"
                            ><mt-icon name="regular-chevron-left-xs" size="12px" /></button>
                            <button
                                type="button"
                                :disabled="index === itemsOf(section).length - 1"
                                :aria-label="$t('ldd-design.home.moveForward', { name: item.label })"
                                @click="move(section, item, 1)"
                            ><mt-icon name="regular-chevron-right-xs" size="12px" /></button>
                        </span>
                    </div>

                    <template v-else-if="item.station">
                        <a
                            href="#"
                            class="ldd-workspace-home__tile"
                            :class="{ 'is--warn': item.station.warn, 'is--empty': item.station.count === 0 }"
                            @click.prevent="openStation(section, item.station)"
                        >
                            <span class="ldd-workspace-home__tile-head">
                                <mt-icon :name="item.station.icon || 'regular-circle'" size="14px" />
                                {{ item.label }}
                            </span>
                            <b class="ldd-workspace-home__tile-value">{{ item.station.count === null || item.station.count === undefined ? '–' : item.station.count }}</b>
                        </a>
                        <a
                            v-for="tile in (extraTiles[item.station.id] || [])"
                            :key="item.station.id + '.' + tile.key"
                            href="#"
                            class="ldd-workspace-home__tile"
                            :class="tile.state ? 'is--' + tile.state : null"
                            @click.prevent="openTile(section, item.station, tile)"
                        >
                            <span class="ldd-workspace-home__tile-head">{{ tile.label }}</span>
                            <b class="ldd-workspace-home__tile-value">{{ tile.value }}</b>
                        </a>
                    </template>

                    <component
                        v-else-if="item.tile.component"
                        :is="item.tile.component"
                        class="ldd-workspace-home__tile"
                        :class="'is--' + (item.tile.size || 'small')"
                        :tile="item.tile"
                        :data="tileData[item.tile.key] || null"
                        :workspace-id="workspaceId"
                    />

                    <a
                        v-else
                        href="#"
                        class="ldd-workspace-home__tile ldd-workspace-home__plugin-tile"
                        :class="pluginTileClass(item.tile)"
                        :aria-busy="tileData[item.tile.key] ? null : 'true'"
                        @click.prevent="openPluginTile(item.tile)"
                    >
                        <span class="ldd-workspace-home__tile-head">
                            <mt-icon :name="item.tile.icon || 'regular-chart-bar'" size="14px" />
                            {{ item.label }}
                        </span>
                        <b class="ldd-workspace-home__tile-value">
                            {{ tileValue(item.tile) }}<small v-if="tileData[item.tile.key]?.unit" class="ldd-workspace-home__tile-unit">{{ tileData[item.tile.key].unit }}</small>
                        </b>
                        <span v-if="tileText(item.tile)" class="ldd-workspace-home__tile-text">{{ tileText(item.tile) }}</span>
                        <ul v-if="(tileData[item.tile.key]?.items || []).length" class="ldd-workspace-home__tile-list">
                            <li v-for="(row, rowIndex) in tileData[item.tile.key].items.slice(0, 5)" :key="rowIndex">
                                <a v-if="row.to" href="#" @click.prevent.stop="go(row.to)">{{ row.label }}</a>
                                <span v-else>{{ row.label }}</span>
                                <b v-if="row.value !== undefined && row.value !== null">{{ row.value }}</b>
                            </li>
                        </ul>
                    </a>
                </template>
            </div>
        </section>
    </div>
</ldd-workspace-frame>`,

    mixins: [Shopware.Mixin.getByName('ldd-design')],

    props: {
        /** Ordo-Arbeitsplatz; null = Gesamt-Startseite der Person */
        workspaceId: { type: String, required: false, default: null },
    },

    data() {
        return {
            nav: null,
            loaded: false,
            editing: false,
            saving: false,
            /** eigene Wahl: { tiles: [id] (Reihenfolge), hidden: [id] | null (null = Stand 4.0: nur tiles sichtbar) } oder null */
            config: null,
            configFor: null,
            extraTiles: {},
            tilesAt: 0,
            tileData: {},
            pluginTilesAt: 0,
            dragId: null,
        };
    },

    computed: {
        registry() {
            return workspaces();
        },

        source() {
            return this.registry?.navSource?.() || null;
        },

        homeRoute() {
            return this.source?.homeRoute || this.$route?.name || 'ldd.home';
        },

        configKey() {
            const base = this.source?.homeConfigKey || 'ld.ordo.home';

            return this.workspaceId ? `${base}.${this.workspaceId}` : base;
        },

        workspace() {
            return this.workspaceId ? (this.nav?.workspaces || []).find((item) => item.id === this.workspaceId) || null : null;
        },

        pageTitle() {
            return this.workspace ? this.workspace.name : this.$tc('ldd-design.workspace.home');
        },

        custom() {
            return !!this.config;
        },

        /** Plugin-Kacheln dieser Startseite (registerHomeTile), nach Recht und Stationstypen gefiltert. */
        pluginTiles() {
            if (!this.registry?.availableHomeTiles || !this.nav) {
                return [];
            }
            if (!this.workspaceId) {
                return this.registry.availableHomeTiles(null);
            }
            const types = (this.workspace?.stations || []).map((station) => station.typeKey);

            return this.registry.availableHomeTiles(types);
        },

        /** Abschnitte: Gesamt = „Überblick“ (Plugin-Kacheln) + je Arbeitsplatz (Bearbeiten zuerst, jede Station nur einmal). */
        sections() {
            const list = this.nav?.workspaces || [];
            const tiles = this.pluginTiles.map((tile) => ({ id: TILE_PREFIX + tile.key, tile, label: this.text(tile.label) }));
            const stationItems = (stations) => stations.map((station) => ({ id: station.id, station, label: station.label }));
            if (this.workspaceId) {
                return this.workspace ? [{ ...this.workspace, items: [...stationItems(this.workspace.stations), ...tiles] }] : [];
            }
            const seen = new Set();
            const sorted = [...list.filter((item) => item.mode !== 'view'), ...list.filter((item) => item.mode === 'view')];
            const result = sorted.map((item) => ({
                ...item,
                items: stationItems(item.stations.filter((station) => !seen.has(station.id) && seen.add(station.id))),
            })).filter((item) => item.items.length);
            if (tiles.length && (result.length || list.length)) {
                result.unshift({ id: 'ldd-overview', name: this.$tc('ldd-design.home.overview'), icon: 'regular-chart-bar', overview: true, mode: 'edit', items: tiles });
            }

            return result;
        },

        visibleSections() {
            return this.editing ? this.sections : this.sections.filter((section) => section.items.some((item) => this.isShown(item)));
        },

        /** Vorgabe ohne eigene Wahl: homeTiles des Arbeitsplatzes, sonst alle Stationen; Gesamt nur Arbeitsplätze zum Bearbeiten; alle Plugin-Kacheln. */
        defaultShown() {
            const ids = new Set();
            this.sections.forEach((section) => {
                if (!this.workspaceId && section.mode === 'view') {
                    return;
                }
                const own = Array.isArray(section.homeTiles) && section.homeTiles.length ? section.homeTiles : null;
                section.items.forEach((item) => {
                    if (item.tile || !own || own.includes(item.id)) {
                        ids.add(item.id);
                    }
                });
            });

            return ids;
        },
    },

    watch: {
        configKey() {
            this.editing = false;
            this.tileData = {};
            this.pluginTilesAt = 0;
            this.loadConfig();
        },
    },

    created() {
        this.loadConfig();
    },

    methods: {
        onNav(nav) {
            this.nav = nav;
            this.loaded = true;
            this.loadExtraTiles();
            this.$nextTick(() => this.loadPluginTiles());
        },

        text(label) {
            return label && /^[a-z0-9-]+(\.[A-Za-z0-9_-]+)+$/.test(label) ? this.$tc(label) : (label || '');
        },

        isShown(item) {
            const config = this.config;
            if (!config) {
                return this.defaultShown.has(item.id);
            }
            if (Array.isArray(config.hidden)) {
                return !config.hidden.includes(item.id);
            }
            // Stand 4.0: nur gewählte Stationen; Plugin-Kacheln gab es da noch nicht, sie erscheinen
            return config.tiles.includes(item.id) || !!item.tile;
        },

        /** Einträge eines Abschnitts in der Reihenfolge des Benutzers (unbekannte in Vorgabe-Reihenfolge dahinter). */
        itemsOf(section, all = this.editing) {
            const items = all ? section.items : section.items.filter((item) => this.isShown(item));
            const order = this.config?.tiles || [];
            const rank = (item) => {
                const index = order.indexOf(item.id);

                return index < 0 ? order.length + section.items.indexOf(item) : index;
            };

            return [...items].sort((a, b) => rank(a) - rank(b));
        },

        /** Aktuelle Wahl als 4.2-Wert (alle Einträge aller Abschnitte in Anzeige-Reihenfolge). */
        currentConfig() {
            const all = this.sections.flatMap((section) => this.itemsOf(section, true));

            return {
                tiles: all.map((item) => item.id),
                hidden: all.filter((item) => !this.isShown(item)).map((item) => item.id),
            };
        },

        toggleShown(item) {
            const next = this.currentConfig();
            next.hidden = next.hidden.includes(item.id) ? next.hidden.filter((id) => id !== item.id) : [...next.hidden, item.id];
            this.config = next;
        },

        move(section, item, delta) {
            const list = this.itemsOf(section).map((entry) => entry.id);
            const from = list.indexOf(item.id);
            const to = from + delta;
            if (from < 0 || to < 0 || to >= list.length) {
                return;
            }
            list.splice(to, 0, list.splice(from, 1)[0]);
            this.applySectionOrder(section, list);
        },

        dragStart(item) {
            this.dragId = item.id;
        },

        dropOn(section, target) {
            const list = this.itemsOf(section).map((entry) => entry.id);
            const from = list.indexOf(this.dragId);
            const to = list.indexOf(target.id);
            this.dragId = null;
            if (from < 0 || to < 0 || from === to) {
                return;
            }
            list.splice(to, 0, list.splice(from, 1)[0]);
            this.applySectionOrder(section, list);
        },

        applySectionOrder(section, ids) {
            const next = this.currentConfig();
            const own = new Set(ids);
            const first = next.tiles.findIndex((id) => own.has(id));
            const rest = next.tiles.filter((id) => !own.has(id));
            rest.splice(first < 0 ? rest.length : first, 0, ...ids);
            this.config = { ...next, tiles: rest };
        },

        toggleEdit() {
            if (this.editing) {
                this.saveConfig();
            }
            this.editing = !this.editing;
            if (!this.editing) {
                this.pluginTilesAt = 0;
                this.loadPluginTiles();
            }
        },

        loadConfig() {
            const key = this.configKey;
            this.configFor = key;
            this.config = null;
            const service = Shopware.Service('userConfigService');
            if (!service) {
                return;
            }
            Promise.resolve(service.search([key]))
                .then((response) => {
                    const value = response?.data?.[key];
                    if (this.configFor === key && value && Array.isArray(value.tiles)) {
                        this.config = { tiles: value.tiles, hidden: Array.isArray(value.hidden) ? value.hidden : null };
                    }
                })
                .catch(() => null);
        },

        saveConfig(value = this.config) {
            if (value === undefined) {
                return;
            }
            const service = Shopware.Service('userConfigService');
            this.saving = true;
            Promise.resolve(service?.upsert({ [this.configKey]: value }))
                .catch(() => {
                    Shopware.Store.get('notification')?.createNotification?.({
                        variant: 'error',
                        message: this.$tc('ldd-design.home.saveError'),
                    });
                })
                .finally(() => {
                    this.saving = false;
                });
        },

        /** Zurück zur Vorgabe (Ordo-Kacheln bzw. alle): eigene Wahl leeren. */
        resetConfig() {
            // Leerer Wert (ohne tiles) gilt beim Laden als „keine eigene Wahl“
            this.config = null;
            this.saveConfig({});
        },

        // Kacheln der angemeldeten Typen: höchstens einmal je Minute (die Leiste lädt alle 60 s)
        loadExtraTiles() {
            if (!this.registry?.loadTiles || Date.now() - this.tilesAt < TILE_RELOAD_MS) {
                return;
            }
            this.tilesAt = Date.now();
            const stations = this.sections.flatMap((section) => section.items)
                .filter((item) => item.station?.resolved?.source === 'type' && this.isShown(item))
                .map((item) => item.station);
            if (!stations.length) {
                return;
            }
            this.registry.loadTiles(stations).then((tiles) => {
                this.extraTiles = tiles;
            });
        },

        // Plugin-Kacheln (4.2): nur die sichtbaren, höchstens einmal je Minute
        loadPluginTiles() {
            if (!this.registry?.loadHomeTiles || this.editing || Date.now() - this.pluginTilesAt < TILE_RELOAD_MS) {
                return;
            }
            const keys = this.sections.flatMap((section) => section.items)
                .filter((item) => item.tile && this.isShown(item))
                .map((item) => item.tile.key);
            if (!keys.length) {
                return;
            }
            this.pluginTilesAt = Date.now();
            const key = this.configKey;
            this.registry.loadHomeTiles(keys, { workspaceId: this.workspaceId }).then((data) => {
                if (this.configKey === key) {
                    this.tileData = { ...this.tileData, ...data };
                }
            });
        },

        pluginTileClass(tile) {
            const data = this.tileData[tile.key];

            return [
                `is--${tile.size || 'small'}`,
                data?.state ? `is--${data.state}` : null,
                data?.error ? 'is--err' : null,
                !data?.to && !tile.to ? 'is--static' : null,
            ];
        },

        tileValue(tile) {
            const data = this.tileData[tile.key];
            if (!data) {
                return '…';
            }
            if (data.error) {
                return '!';
            }

            return data.value === undefined || data.value === null ? '' : data.value;
        },

        tileText(tile) {
            const data = this.tileData[tile.key];
            if (data?.error) {
                return this.$tc('ldd-design.home.tileError');
            }

            return data?.text ? this.text(data.text) : '';
        },

        openPluginTile(tile) {
            const to = this.tileData[tile.key]?.to || tile.to;
            if (to) {
                this.go(to);
            }
        },

        go(to) {
            this.$router.push(to);
        },

        openWorkspace(section) {
            this.$router.push({ name: this.homeRoute, params: { workspaceId: section.id } });
        },

        openStation(section, station) {
            this.rememberWorkspace(section.id);
            this.$router.push(station.to);
        },

        openTile(section, station, tile) {
            this.rememberWorkspace(section.id);
            this.$router.push(tile.to || station.to);
        },

        rememberWorkspace(id) {
            try {
                const user = Shopware.Store.get('session').currentUser;
                window.sessionStorage.setItem(`ld-admin-workspace.ws.${user ? user.id : 'x'}`, id);
            } catch {
                // ohne Speicher gilt ?ws= in der Adresse
            }
        },
    },
};
