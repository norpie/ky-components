import type { Stat } from './types.js';
interface Props {
    /** Keyed by `label`, so each label appears once. */
    stats: Stat[];
    class?: string;
}
declare const StatRow: import("svelte").Component<Props, {}, "">;
type StatRow = ReturnType<typeof StatRow>;
export default StatRow;
