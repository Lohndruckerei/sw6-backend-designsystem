/**
 * Erklärkarte (DESIGN.md 7.9): Info-Banner oben in einem Bereich, schließbar. Die Wahl wird je Karte im
 * Browser gemerkt (localStorage `__KEY__.info.<name>`); geschlossen bleibt ein Link „Erklärung anzeigen“.
 *
 *   <__P__-info-card name="workspace-eingang" :title="…">Ein Satz, was hier passiert, mit Beispiel.</__P__-info-card>
 */
export default {
    template: `
<div class="__P__-info-card">
    <mt-banner
        v-if="open"
        variant="info"
        icon="regular-lightbulb"
        :title="title"
        closable
        @close="setOpen(false)"
    >
        <slot />
    </mt-banner>
    <button v-else type="button" class="__P__-info-card__reopen" @click="setOpen(true)">
        <mt-icon name="regular-question-circle" size="14px" />
        {{ $tc('__P__-design.infoCard.show') }}
    </button>
</div>`,

    props: {
        name: { type: String, required: true },
        title: { type: String, required: true },
    },

    data() {
        return { open: true };
    },

    computed: {
        storageKey() {
            return `__KEY__.info.${this.name}`;
        },
    },

    created() {
        try {
            this.open = window.localStorage.getItem(this.storageKey) !== 'closed';
        } catch {
            this.open = true;
        }
    },

    methods: {
        setOpen(open) {
            this.open = open;
            try {
                window.localStorage.setItem(this.storageKey, open ? 'open' : 'closed');
            } catch {
                // ohne Speicher bleibt die Wahl bis zum Neuladen
            }
        },
    },
};
