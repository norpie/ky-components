interface Props {
    items: {
        id: string;
        label: string;
        colour: string;
    }[];
    /** The text of the dashed reference line. */
    reference?: string;
    /** The series kept in front, the others dimmed. */
    pressed?: string | null;
    /** Called with the series under the mouse, and with `null` when it leaves. */
    onhover: (id: string | null) => void;
}
declare const Legend: import("svelte").Component<Props, {}, "pressed">;
type Legend = ReturnType<typeof Legend>;
export default Legend;
