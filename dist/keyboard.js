/**
 * Reports how much of the window's height the phone's keyboard covers, which leaves the size of the
 * page and `dvh` alone. Returns what stops it.
 */
export function watchKeyboard(report) {
    const viewport = window.visualViewport;
    if (!viewport)
        return;
    const update = () => {
        const covered = window.innerHeight - viewport.height - viewport.offsetTop;
        // Pinch zoom shrinks the visual viewport too.
        report(viewport.scale > 1.01 || covered < 1 ? 0 : covered);
    };
    update();
    viewport.addEventListener('resize', update);
    viewport.addEventListener('scroll', update);
    return () => {
        viewport.removeEventListener('resize', update);
        viewport.removeEventListener('scroll', update);
    };
}
