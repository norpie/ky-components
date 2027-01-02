import type { Snippet } from 'svelte';
import type { createOverlay } from './overlay.svelte.js';
type $$ComponentProps = {
    overlay: ReturnType<typeof createOverlay>;
    children: Snippet;
};
declare const OverlayPortal: import("svelte").Component<$$ComponentProps, {}, "">;
type OverlayPortal = ReturnType<typeof OverlayPortal>;
export default OverlayPortal;
