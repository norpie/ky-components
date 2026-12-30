/**
 * How a chart is read by pointer. A mouse reads while it is over the chart; what a finger or pen
 * read stays until a press outside. The element the events go on needs
 * `touch-pan-y touch-pinch-zoom`, so that a vertical drag still scrolls the page.
 */
export function pointerReader(read, hide) {
    let held;
    function track(event) {
        held = event.pointerType === 'mouse' ? undefined : event.currentTarget;
        read(event);
    }
    return {
        events: {
            onpointerdown: track,
            onpointermove: track,
            onpointerleave: (event) => {
                if (event.pointerType === 'mouse')
                    hide();
            },
            onpointercancel: hide
        },
        /** For `svelte:document`, in the capture phase. */
        pressOutside(event) {
            if (held && !held.contains(event.target))
                hide();
        }
    };
}
/** How far over the pointer a tooltip stands, so that a finger or pen doesn't cover it. */
export const tipAbove = (event) => (event.pointerType === 'mouse' ? 10 : 24);
