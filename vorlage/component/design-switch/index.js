/**
 * Früher Schalter „Design A | B | C“; seit der Entscheidung für B nur noch der Knopf „Markieren“:
 * Plugin-Markierung (Testmodus) für alle Lohndruckerei-Plugins, siehe marker.js (auch Alt+Umschalt+M).
 * Platz: Smart-Bar (#smart-bar-actions), vor „Speichern“. Name bleibt, damit vorhandene Seiten ihn behalten.
 */
export default {
    template: `
<div class="__P__-design-switch" role="group" :aria-label="$tc('__P__-design.marker.title')">
    <button
        v-tooltip.bottom="{ message: $tc('__P__-design.marker.toggleTitle'), appearance: 'light' }"
        type="button"
        class="__P__-design-switch__option __P__-design-switch__marker"
        :class="{ 'is--active': markerActive }"
        :aria-pressed="markerActive ? 'true' : 'false'"
        @click="toggleMarker"
    >
        {{ $tc('__P__-design.marker.toggle') }}
    </button>
</div>`,

    data() {
        return {
            markerActive: window.ldAdminMarker?.active ?? false,
            markerOff: null,
        };
    },

    created() {
        this.markerOff = window.ldAdminMarker?.onChange((active) => {
            this.markerActive = active;
        }) ?? null;
    },

    unmounted() {
        this.markerOff?.();
    },

    methods: {
        toggleMarker() {
            window.ldAdminMarker?.toggle();
        },
    },
};
