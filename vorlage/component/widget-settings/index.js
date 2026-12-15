import { widgetText, WIDGET_PERIODS } from '../../widget';
import { workspaces } from '../../workspace';

/**
 * Einstellungen eines Widgets (ab 4.6, DESIGN.md 7.34): Formular aus den `settings` des Katalog-Eintrags.
 *
 *   <ldd-widget-settings v-if="settingsItem" :widget="catalog[settingsItem.key]" :item="settingsItem"
 *       @save="({ id, settings }) => …" @close="settingsItem = null" />
 *
 * Arten: `period` (Heute/Woche/Monat), `station` (Auswahl aus den Ordo-Stationen des Benutzers, oder `options`), `mine` und `bool`
 * (Schalter, z. B. „nur meine“), `select` (mit `options: [{ value, label }]`). Werte ohne Eingabe: `default`.
 */
export default {
    template: `
<sw-modal
    class="ldd-widget-settings"
    :class="lddDesignClass"
    :title="$t('ldd-design.widget.settingsOf', { name: title })"
    variant="small"
    @modal-close="$emit('close')"
>
    <template v-for="field in fields" :key="field.name">
        <mt-switch
            v-if="field.type === 'bool' || field.type === 'mine'"
            v-model="values[field.name]"
            :label="field.label"
        />
        <mt-select
            v-else
            v-model="values[field.name]"
            :label="field.label"
            :options="field.options"
        />
    </template>
    <template #modal-footer>
        <mt-button variant="secondary" size="small" @click="$emit('close')">{{ $tc('ldd-design.reasonModal.cancel') }}</mt-button>
        <mt-button variant="primary" size="small" @click="save">{{ $tc('ldd-design.widget.save') }}</mt-button>
    </template>
</sw-modal>`,

    mixins: [Shopware.Mixin.getByName('ldd-design')],

    emits: ['save', 'close'],

    props: {
        widget: { type: Object, required: true },
        item: { type: Object, required: true },
        /** Auswahl für `station`, sonst die Stationen aus der Leiste (Ordo) */
        stations: { type: Array, required: false, default: null },
    },

    data() {
        const values = {};
        (this.widget.settings || []).forEach((field) => {
            const stored = this.item.settings?.[field.name];
            const fallback = ['bool', 'mine'].includes(field.type) ? false : (field.type === 'station' ? '' : null);
            const value = stored !== undefined ? stored : (field.default ?? fallback);
            values[field.name] = field.type === 'station' && value === null ? '' : value;
        });

        return { values };
    },

    computed: {
        title() {
            return widgetText(this, this.widget.label) || this.widget.key;
        },

        stationOptions() {
            if (this.stations) {
                return this.stations;
            }
            const seen = new Set();
            const list = [];
            (workspaces()?.lastStationNav?.workspaces || []).forEach((workspace) => (workspace.stations || []).forEach((station) => {
                if (!seen.has(station.id)) {
                    seen.add(station.id);
                    list.push({ value: station.id, label: station.label || station.name });
                }
            }));

            return list;
        },

        fields() {
            return (this.widget.settings || []).map((field) => {
                const label = widgetText(this, field.label) || this.$tc(`ldd-design.widget.setting.${field.type}`);
                let options = (field.options || []).map((option) => ({ value: option.value, label: widgetText(this, option.label) }));
                if (field.type === 'period' && !options.length) {
                    options = WIDGET_PERIODS.map((value) => ({ value, label: this.$tc(`ldd-design.widget.period.${value}`) }));
                }
                if (field.type === 'station' && !options.length) {
                    options = [{ value: '', label: this.$tc('ldd-design.widget.allStations') }, ...this.stationOptions];
                }

                return { ...field, label, options };
            });
        },
    },

    methods: {
        save() {
            const settings = {};
            Object.entries(this.values).forEach(([name, value]) => {
                settings[name] = value === '' ? null : value;
            });
            this.$emit('save', { id: this.item.id, settings });
        },
    },
};
