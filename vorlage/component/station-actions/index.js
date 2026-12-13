import { workspaces } from '../../workspace';

/**
 * Aktionsleiste einer Station (4.0, DESIGN.md 7.20). Stufe 1 bereitet nur den Platz vor: Slot `station-actions` im
 * Arbeitsplatz-Rahmen (in der Akte unter der Überschrift). Den Inhalt (Weiterleiten, Zurück, Anhalten, Problem melden,
 * Fachaktion; Ausnahmen Verschieben/Überspringen) bringt Stufe 2.
 *
 *   <template #station-actions>
 *       <ldd-station-actions :actions="[{ key: 'forward', label: …, icon: 'regular-arrow-right', variant: 'primary', handler }]" />
 *       <!-- oder aus dem Stationstyp: <ldd-station-actions :station="lddWorkspace.station" :context="{ positionId }" /> -->
 *   </template>
 *
 * Aktion: { key, label, icon?, variant?: 'primary'|'secondary'|'critical', disabled?, help?, handler(context) }.
 * Ohne Bearbeiten-Recht („Nur ansehen“) erscheint die Leiste nicht (DESIGN.md 7.12); welche Knöpfe es gibt, entscheidet der Server.
 * Ereignis `action` (key) nach jedem Klick, dazu `window.ldAdminWorkspaces.refresh()` für die Zähler.
 */
export default {
    template: `
<div
    v-if="visible"
    class="ldd-station-actions"
    :class="lddDesignClass"
    role="toolbar"
    :aria-label="$tc('ldd-design.stationActions.label')"
>
    <mt-button
        v-for="(action, index) in list"
        :key="action.key"
        size="small"
        :variant="action.variant || (index === 0 ? 'primary' : 'secondary')"
        :disabled="!!action.disabled || busy"
        v-tooltip="{ message: action.help || '', disabled: !action.help }"
        @click="run(action)"
    >
        <mt-icon v-if="action.icon" :name="action.icon" size="12px" />
        {{ action.label }}
    </mt-button>
    <slot />
</div>`,

    inject: { lddWorkspace: { default: null } },

    mixins: [Shopware.Mixin.getByName('ldd-design')],

    emits: ['action'],

    props: {
        /** Fertige Aktionen; ohne Angabe holt die Leiste sie vom Stationstyp der `station` (actions). */
        actions: { type: Array, required: false, default: null },
        station: { type: Object, required: false, default: null },
        /** Wird an `actions(station, context)` und `handler(context)` gereicht, z. B. { positionId } */
        context: { type: Object, required: false, default: () => ({}) },
    },

    data() {
        return { loadedActions: [], busy: false };
    },

    computed: {
        list() {
            return this.actions || this.loadedActions;
        },

        visible() {
            const canEdit = this.lddWorkspace ? this.lddWorkspace.canEdit : true;

            return canEdit && (this.list.length > 0 || !!this.$slots.default);
        },
    },

    watch: {
        station() {
            this.load();
        },
        context() {
            this.load();
        },
    },

    created() {
        this.load();
    },

    methods: {
        load() {
            if (this.actions || !this.station) {
                this.loadedActions = [];

                return;
            }
            workspaces()?.stationActions?.(this.station, this.context).then((list) => {
                this.loadedActions = list;
            });
        },

        run(action) {
            this.busy = true;
            Promise.resolve()
                .then(() => (typeof action.handler === 'function' ? action.handler(this.context) : null))
                .finally(() => {
                    this.busy = false;
                    this.$emit('action', action.key);
                    workspaces()?.refresh?.();
                    this.load();
                });
        },
    },
};
