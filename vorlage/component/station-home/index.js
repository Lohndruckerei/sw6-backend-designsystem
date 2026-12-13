import { workspaces } from '../../workspace';

/**
 * Startseite „Mein Tag“ (DESIGN.md 7.20, ab 4.0): Kacheln aus den Stationen. Ohne `workspaceId` die Gesamtseite der Person
 * (Kacheln aller ihrer Arbeitsplätze, gruppiert), mit `workspaceId` die Seite eines Arbeitsplatzes.
 * Vorgabe je Station eine Zählerkachel; Stationstypen liefern weitere (`tiles`). Jeder Benutzer kann Kacheln für sich
 * ausblenden (im Browser gemerkt, wirkt nur für ihn); die Auswahl dafür steht unter „Anpassen“.
 *
 *   <ldd-workspace-frame route="ld.ordo.home" :title="…"><ldd-station-home :workspace-id="id" /></ldd-workspace-frame>
 */
export default {
    template: `
<div class="ldd-station-home" :class="lddDesignClass">
    <div class="ldd-station-home__bar">
        <button type="button" class="ldd-station-home__edit" :aria-pressed="editing ? 'true' : 'false'" @click="editing = !editing">
            <mt-icon name="regular-cog" size="14px" />
            {{ $tc('ldd-design.stationHome.customize') }}
        </button>
    </div>

    <mt-loader v-if="loading" />
    <mt-empty-state
        v-else-if="!groups.length"
        :headline="$tc('ldd-design.stationHome.emptyTitle')"
        :description="$tc('ldd-design.stationHome.emptyText')"
        icon="regular-home"
    />

    <section v-for="group in groups" :key="group.id" class="ldd-station-home__group">
        <h2 v-if="groups.length > 1" class="ldd-station-home__title">{{ group.name }}</h2>
        <div class="ldd-station-home__tiles">
            <template v-for="tile in group.tiles" :key="tile.key">
                <div v-if="editing || !isHidden(tile)" class="ldd-station-home__tile" :class="{ 'is--hidden': isHidden(tile), 'is--warn': tile.warn, 'is--link': !!tile.to }">
                    <component :is="tile.component" v-if="tile.component" v-bind="tile.props || {}" />
                    <template v-else>
                        <a v-if="tile.to" href="#" class="ldd-station-home__tile-link" @click.prevent="open(tile)">
                            <span class="ldd-station-home__tile-title"><mt-icon v-if="tile.icon" :name="tile.icon" size="14px" />{{ tile.title }}</span>
                            <b v-if="tile.value !== undefined && tile.value !== null" class="ldd-station-home__tile-value">{{ tile.value }}</b>
                            <span v-if="tile.text" class="ldd-station-home__tile-text">{{ tile.text }}</span>
                        </a>
                        <div v-else class="ldd-station-home__tile-link">
                            <span class="ldd-station-home__tile-title"><mt-icon v-if="tile.icon" :name="tile.icon" size="14px" />{{ tile.title }}</span>
                            <b v-if="tile.value !== undefined && tile.value !== null" class="ldd-station-home__tile-value">{{ tile.value }}</b>
                            <span v-if="tile.text" class="ldd-station-home__tile-text">{{ tile.text }}</span>
                        </div>
                    </template>
                    <button
                        v-if="editing"
                        type="button"
                        class="ldd-station-home__tile-toggle"
                        :aria-label="isHidden(tile) ? $tc('ldd-design.stationHome.show') : $tc('ldd-design.stationHome.hide')"
                        @click="toggle(tile)"
                    >
                        <mt-icon :name="isHidden(tile) ? 'regular-eye' : 'regular-eye-slash'" size="14px" />
                    </button>
                </div>
            </template>
        </div>
    </section>
</div>`,

    mixins: [Shopware.Mixin.getByName('ldd-design')],

    props: {
        /** Arbeitsplatz der Quelle; null = Gesamtseite der Person */
        workspaceId: { type: [String, Number], required: false, default: null },
    },

    data() {
        return { loading: true, groups: [], editing: false, hiddenTiles: this.read(), timer: null, off: null };
    },

    watch: {
        workspaceId() {
            this.load();
        },
    },

    created() {
        this.load();
        this.timer = window.setInterval(() => this.load(), 60000);
        this.off = workspaces()?.onRefresh?.(() => this.load()) ?? null;
    },

    beforeUnmount() {
        window.clearInterval(this.timer);
        this.off?.();
    },

    methods: {
        async load() {
            const registry = workspaces();
            if (!registry) {
                this.loading = false;

                return;
            }
            // erst Leiste und Layout laden, dann die Kacheln daraus
            await registry.loadNav();
            this.groups = (await registry.loadTiles(this.workspaceId)).filter((group) => group.tiles.length);
            this.loading = false;
        },

        key(tile) {
            return `${this.workspaceId ?? 'all'}.${tile.key}`;
        },

        isHidden(tile) {
            return this.hiddenTiles.includes(this.key(tile));
        },

        toggle(tile) {
            const key = this.key(tile);
            this.hiddenTiles = this.isHidden(tile) ? this.hiddenTiles.filter((item) => item !== key) : [...this.hiddenTiles, key];
            this.write(this.hiddenTiles);
        },

        open(tile) {
            this.$router.push(tile.to);
        },

        storageKey() {
            const user = Shopware.Store.get('session').currentUser;

            return `ld-admin-workspace.hometiles.${user ? user.id : 'x'}`;
        },

        read() {
            try {
                return JSON.parse(window.localStorage.getItem(this.storageKey()) || '[]');
            } catch {
                return [];
            }
        },

        write(value) {
            try {
                window.localStorage.setItem(this.storageKey(), JSON.stringify(value));
            } catch {
                // ohne Speicher gilt die Wahl bis zum Neuladen
            }
        },
    },
};
