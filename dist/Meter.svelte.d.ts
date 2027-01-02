import { Meter } from 'bits-ui';
interface Props {
    value: number;
    max?: number;
    /** Named for assistive technology; the visible caption sits beside the track. */
    label: string;
    class?: string;
}
declare const Meter: import("svelte").Component<Props, {}, "">;
type Meter = ReturnType<typeof Meter>;
export default Meter;
