import type { Snippet } from 'svelte';
type Tone = 'neutral' | 'good' | 'warning' | 'bad';
interface Props {
    children: Snippet;
    tone?: Tone;
    class?: string;
}
declare const StatusBadge: import("svelte").Component<Props, {}, "">;
type StatusBadge = ReturnType<typeof StatusBadge>;
export default StatusBadge;
