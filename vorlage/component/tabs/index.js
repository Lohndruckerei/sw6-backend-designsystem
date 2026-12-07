/**
 * Reiter mit Icon, Zähler und Warnhinweis; bricht auf schmalen Bildschirmen um statt überzulaufen.
 * Ab etwa 7 gleichartigen Einträgen stattdessen den Wechsler `__P__-picker` (DESIGN.md 7.14).
 *
 * items: [{ name, label, icon, count?, urgent?, urgentLabel?, warn?, warnText? }]
 * `urgent`: zweite Zahl hinter dem Zähler („12 · 3 dringend“), nur wenn > 0; immer mit Wort, nie nur Farbe.
 */
export default {
    template: `
<nav
    class="__P__-tabs"
    :aria-label="ariaLabel"
>
    <button
        v-for="item in items"
        :key="item.name"
        type="button"
        class="__P__-tabs__item"
        :class="{ 'is--active': item.name === active, 'is--warn': item.warn }"
        :aria-current="item.name === active ? 'page' : undefined"
        @click="$emit('select', item.name)"
    >
        <mt-icon
            class="__P__-tabs__icon"
            :name="item.icon"
            size="16px"
        />
        <span class="__P__-tabs__label">{{ item.label }}</span>
        <span
            v-if="item.count !== undefined && item.count !== null"
            class="__P__-tabs__count"
        >
            {{ item.count }}
        </span>
        <span
            v-if="item.urgent"
            class="__P__-tabs__urgent"
        >
            · {{ item.urgent }} {{ item.urgentLabel || $tc('__P__-design.tabs.urgent') }}
        </span>
        <mt-icon
            v-if="item.warn"
            v-tooltip="item.warnText || ''"
            class="__P__-tabs__warn"
            name="regular-exclamation-triangle"
            size="12px"
        />
    </button>
</nav>`,

    emits: ['select'],

    props: {
        items: {
            type: Array,
            required: true,
        },

        active: {
            type: String,
            required: true,
        },

        ariaLabel: {
            type: String,
            required: false,
            default: null,
        },
    },
};
