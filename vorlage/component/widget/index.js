import { formatWidgetValue, widgetSize, widgetText, WIDGET_SIZES } from '../../widget';

/**
 * Widget-Rahmen (ab 4.6, DESIGN.md 7.34, KONZEPT-STATIONEN §11.11). Reine Anzeige; Daten und Speichern liefert Ordo.
 *
 *   <ldd-widget :widget="katalogEintrag" :item="{ id, key, size, settings }" :data="kachel" :loading :error :editing
 *       @open="to => …" @settings="item => …" @remove="item => …" @resize="(item, size) => …" />
 *
 * Größen: **S** = Zahl (Wert, Einheit, Kurztext, Vergleich), **M** = Liste (zusätzlich bis 8 Zeilen `rows`), **L** = Diagramm
 * (zusätzlich Balken aus `series`, bis 31 Punkte). Kopf: Icon, Titel, Zahnrad (nur mit `settings`), ✕ Entfernen (nie bei `required`).
 * Im Bearbeiten-Modus Größenwahl S/M/L (nur die `sizes` des Widgets) und kein Klick ins Ziel.
 * Slot default: eigener Inhalt statt der Standardanzeige (Props bleiben, z. B. für Wetter oder Notizzettel).
 */
export default {
    template: `
<article
    class="ldd-widget"
    :class="classes"
    :aria-busy="loading ? 'true' : 'false'"
>
    <header class="ldd-widget__head">
        <mt-icon v-if="widget.icon" :name="widget.icon" size="14px" class="ldd-widget__icon" />
        <h3 class="ldd-widget__title" :title="title">{{ title }}</h3>
        <mt-icon v-if="required" name="regular-lock" size="12px" class="ldd-widget__lock" v-tooltip="$tc('ldd-design.widget.required')" />
        <span class="ldd-widget__tools">
            <button
                v-if="hasSettings"
                type="button"
                class="ldd-widget__tool"
                :aria-label="$t('ldd-design.widget.settingsOf', { name: title })"
                v-tooltip="$tc('ldd-design.widget.settings')"
                @click.stop="$emit('settings', item)"
            ><mt-icon name="regular-cog-s" size="14px" /></button>
            <button
                v-if="editing && !required"
                type="button"
                class="ldd-widget__tool is--remove"
                :aria-label="$t('ldd-design.widget.removeOf', { name: title })"
                v-tooltip="$tc('ldd-design.widget.remove')"
                @click.stop="$emit('remove', item)"
            ><mt-icon name="regular-times-s" size="14px" /></button>
        </span>
    </header>

    <div v-if="editing && sizes.length > 1" class="ldd-widget__sizes" role="group" :aria-label="$tc('ldd-design.widget.size')">
        <button
            v-for="option in sizes"
            :key="option"
            type="button"
            :aria-pressed="option === size ? 'true' : 'false'"
            :class="{ 'is--active': option === size }"
            v-tooltip="$tc('ldd-design.widget.sizes.' + option)"
            @click.stop="$emit('resize', item, option)"
        >{{ option.toUpperCase() }}</button>
    </div>

    <component
        :is="target ? 'a' : 'div'"
        class="ldd-widget__body"
        :href="target ? '#' : null"
        @click="onOpen"
    >
        <slot :size="size" :data="data" :loading="loading" :error="error">
            <p v-if="error" class="ldd-widget__error">
                <mt-icon name="regular-exclamation-triangle" size="14px" />
                {{ $tc('ldd-design.widget.error') }}
            </p>
            <template v-else>
                <b class="ldd-widget__value">
                    {{ loading ? '…' : value }}<small v-if="unit" class="ldd-widget__unit">{{ unit }}</small>
                </b>
                <span v-if="compare" class="ldd-widget__text">{{ compare }}</span>
                <span v-if="hint" class="ldd-widget__text">{{ hint }}</span>

                <ul v-if="size !== 's' && rows.length" class="ldd-widget__rows">
                    <li v-for="(row, index) in rows" :key="index">
                        <a v-if="row.to && !editing && !target" href="#" @click.prevent.stop="$emit('open', row.to)">{{ row.label }}</a>
                        <span v-else>{{ row.label }}</span>
                        <b v-if="row.value">{{ row.value }}</b>
                    </li>
                </ul>

                <div v-if="size === 'l' && bars.length" class="ldd-widget__chart" role="img" :aria-label="chartLabel">
                    <i
                        v-for="(bar, index) in bars"
                        :key="index"
                        :style="{ height: bar.height + '%' }"
                        :title="bar.title"
                    />
                </div>
                <p v-if="!loading && empty" class="ldd-widget__empty">{{ $tc('ldd-design.widget.empty') }}</p>
            </template>
        </slot>
    </component>
</article>`,

    emits: ['open', 'settings', 'remove', 'resize'],

    props: {
        /** Katalog-Eintrag: { key, label, icon?, sizes?, settings?, required? } */
        widget: { type: Object, required: true },
        /** Widget auf der Seite: { id, key, size, settings, required? } (fehlt es, gilt der Katalog-Eintrag) */
        item: { type: Object, required: false, default: null },
        /** Kachel-Daten (7.23) oder null */
        data: { type: Object, required: false, default: null },
        loading: { type: Boolean, required: false, default: false },
        error: { type: Boolean, required: false, default: false },
        /** Startseite wird bearbeitet: Größe, Entfernen, Ziehen; kein Sprung ins Ziel */
        editing: { type: Boolean, required: false, default: false },
    },

    computed: {
        size() {
            return widgetSize(this.item?.size || this.widget.size);
        },

        sizes() {
            const list = Array.isArray(this.widget.sizes) && this.widget.sizes.length ? this.widget.sizes.map(widgetSize) : [this.size];

            return WIDGET_SIZES.filter((size) => list.includes(size));
        },

        required() {
            return !!(this.widget.required || this.item?.required);
        },

        hasSettings() {
            return Array.isArray(this.widget.settings) && this.widget.settings.length > 0;
        },

        title() {
            return widgetText(this, this.data?.label || this.widget.label) || this.widget.key;
        },

        target() {
            return this.editing ? null : (this.data?.to || this.widget.to || null);
        },

        format() {
            return this.data?.format || 'number';
        },

        value() {
            return formatWidgetValue(this.data?.value, this.format);
        },

        unit() {
            return ['number', 'text'].includes(this.format) && !this.loading ? (this.data?.unit || '') : '';
        },

        hint() {
            return widgetText(this, this.data?.hint || this.data?.text || '');
        },

        compare() {
            const compare = this.data?.compare;
            if (!compare || compare.value === undefined || compare.value === null) {
                return '';
            }
            const arrow = { up: '↑ ', down: '↓ ', flat: '→ ' }[compare.trend] || '';
            const label = widgetText(this, compare.label) || this.$tc('ldd-design.home.compare');

            return `${arrow}${label}: ${formatWidgetValue(compare.value, this.format)}${this.unit ? ` ${this.unit}` : ''}`;
        },

        rows() {
            const limit = this.size === 'l' ? 5 : 8;

            return (this.data?.rows || this.data?.items || []).slice(0, limit).map((row) => ({
                label: widgetText(this, row.label),
                value: row.value === undefined || row.value === null ? '' : formatWidgetValue(row.value, row.format || this.format),
                to: row.to || null,
            }));
        },

        bars() {
            const series = Array.isArray(this.data?.series) ? this.data.series.slice(-31) : [];
            const max = Math.max(0, ...series.map((bar) => Number(bar.value) || 0));

            return series.map((bar) => ({
                height: max ? Math.max(3, Math.round((Number(bar.value) || 0) / max * 100)) : 3,
                title: `${widgetText(this, bar.label)}: ${formatWidgetValue(bar.value, this.format)}`,
            }));
        },

        chartLabel() {
            return this.bars.map((bar) => bar.title).join(', ');
        },

        empty() {
            return !this.data || (this.data.value === undefined && !this.rows.length && !this.bars.length);
        },

        classes() {
            return [
                `is--${this.size}`,
                this.data?.state ? `is--${this.data.state}` : null,
                {
                    'is--editing': this.editing,
                    'is--required': this.required,
                    'is--link': !!this.target,
                    'is--error': this.error,
                },
            ];
        },
    },

    methods: {
        onOpen(event) {
            if (!this.target) {
                return;
            }
            event.preventDefault();
            this.$emit('open', this.target);
        },
    },
};
