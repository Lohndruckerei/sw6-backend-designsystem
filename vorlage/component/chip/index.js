import { CHIP_COLORS } from '../../constants';

/**
 * Kategorie-Chip (DESIGN.md 7.3): getönt mit Farbbalken links.
 *
 * color: c1 | c2 | c3 | c4 (Kategorie-Farbe) oder neutral (Merkmal ohne Kategorie, z. B. „Ersatz für 4711“;
 *        grau, möglichst mit Icon und title als Erklärung)
 */
export default {
    template: `
<span
    class="__P__-chip"
    :style="{ '--__P__-t': 'var(--__P__-' + color + ')' }"
    :title="title"
>
    <mt-icon
        v-if="icon"
        class="__P__-chip__icon"
        :name="icon"
        size="12px"
    />
    <span class="__P__-chip__label">{{ label }}</span>
</span>`,

    props: {
        label: {
            type: String,
            required: true,
        },

        color: {
            type: String,
            required: false,
            default: 'c1',
            validator: (value) => CHIP_COLORS.includes(value),
        },

        icon: {
            type: String,
            required: false,
            default: null,
        },

        title: {
            type: String,
            required: false,
            default: null,
        },
    },
};
