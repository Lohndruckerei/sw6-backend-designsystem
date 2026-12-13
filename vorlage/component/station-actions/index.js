/**
 * Einheitliche Aktionsleiste einer Station (DESIGN.md 7.20, ab 4.0): Weiterleiten, Zurück, Umleiten, Anhalten/Fortsetzen,
 * Problem melden und die eine Fachaktion der Station. Die Leiste zeigt nur, was der Server erlaubt (`actions`), und sammelt bei
 * „Zurück“, „Umleiten“ und „Problem melden“ einen Grund ein (Pflicht). Die Ausführung bleibt im Plugin: `@action` bekommt
 * `{ key, reason }`.
 *
 *   <ldd-station-actions :actions="[{ key: 'forward' }, { key: 'back' }, { key: 'specific', label: 'Prüfen', icon: 'regular-check' }]"
 *                        :busy="saving" @action="run" />
 *
 * Schlüssel: forward, back, reroute, hold, resume, problem (Beschriftung und Icon kommen aus der Vorlage) und specific
 * (Fachaktion, Beschriftung und Icon liefert das Plugin). Je Eintrag: `disabled`, `tooltip`, `reason: true|false` (Vorgabe
 * für back, reroute, problem: true), `variant` (specific: primary).
 * Im Modus „Nur ansehen“ (`lddWorkspace.canEdit` false) bleibt die Leiste leer.
 */
const STANDARD = {
    forward: { icon: 'regular-arrow-right', variant: 'primary', reason: false },
    back: { icon: 'regular-undo', variant: 'secondary', reason: true },
    reroute: { icon: 'regular-arrow-right-arrow-left', variant: 'secondary', reason: true },
    hold: { icon: 'regular-pause', variant: 'secondary', reason: false },
    resume: { icon: 'regular-play', variant: 'secondary', reason: false },
    problem: { icon: 'regular-exclamation-triangle', variant: 'secondary', reason: true },
    specific: { icon: 'regular-check', variant: 'primary', reason: false },
};

export default {
    template: `
<div v-if="visible.length" class="ldd-station-actions" role="toolbar" :aria-label="$tc('ldd-design.stationActions.label')">
    <div class="ldd-station-actions__buttons">
        <mt-button
            v-for="action in visible"
            :key="action.key"
            :variant="action.variant"
            :disabled="busy || action.disabled"
            v-tooltip="action.tooltip || ''"
            @click="start(action)"
        >
            <mt-icon v-if="action.icon" :name="action.icon" size="14px" />
            {{ action.text }}
        </mt-button>
    </div>
    <form v-if="pending" class="ldd-station-actions__reason" @submit.prevent="confirm">
        <label>
            <span>{{ $tc('ldd-design.stationActions.reasonLabel', 0, { action: pending.text }) }}</span>
            <textarea v-model="reason" rows="2" required></textarea>
        </label>
        <div class="ldd-station-actions__reason-buttons">
            <mt-button variant="primary" :disabled="busy || !reason.trim()" @click="confirm">{{ pending.text }}</mt-button>
            <mt-button variant="secondary" @click="cancel">{{ $tc('ldd-design.stationActions.cancel') }}</mt-button>
        </div>
    </form>
</div>`,

    inject: { lddWorkspace: { default: null } },

    emits: ['action'],

    props: {
        /** [{ key, label?, icon?, variant?, disabled?, tooltip?, reason? }]; nur was der Server erlaubt */
        actions: { type: Array, required: true },
        busy: { type: Boolean, required: false, default: false },
    },

    data() {
        return { pending: null, reason: '' };
    },

    computed: {
        visible() {
            if (this.lddWorkspace && this.lddWorkspace.canEdit === false) {
                return [];
            }

            return this.actions.filter((action) => action && action.key).map((action) => {
                const base = STANDARD[action.key] || STANDARD.specific;

                return {
                    ...base,
                    ...action,
                    text: action.label || (STANDARD[action.key] && action.key !== 'specific' ? this.$tc(`ldd-design.stationActions.${action.key}`) : action.key),
                };
            });
        },
    },

    methods: {
        start(action) {
            if (action.reason) {
                this.pending = action;
                this.reason = '';

                return;
            }
            this.$emit('action', { key: action.key, reason: null });
        },

        confirm() {
            if (!this.pending || !this.reason.trim()) {
                return;
            }
            this.$emit('action', { key: this.pending.key, reason: this.reason.trim() });
            this.cancel();
        },

        cancel() {
            this.pending = null;
            this.reason = '';
        },
    },
};
