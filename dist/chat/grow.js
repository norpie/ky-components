// For browsers without `field-sizing: content`. CSS `min-height` and `max-height` bound the result.
const native = () => CSS.supports('field-sizing', 'content');
/** Sets the height to the text's. Called where a script set the value, which fires no `input`. */
export function fit(textarea) {
    if (native())
        return;
    const parent = textarea.parentElement;
    const held = parent?.style.minHeight ?? '';
    const scrolled = textarea.scrollTop;
    // The page would jump while the box is briefly at its smallest.
    if (parent)
        parent.style.minHeight = `${parent.offsetHeight}px`;
    textarea.style.height = 'auto';
    const borders = textarea.offsetHeight - textarea.clientHeight;
    textarea.style.height = `${textarea.scrollHeight + borders}px`;
    textarea.scrollTop = scrolled;
    if (parent)
        parent.style.minHeight = held;
}
export function grow(textarea) {
    if (native())
        return;
    let width = textarea.offsetWidth;
    let frame = 0;
    const update = () => fit(textarea);
    const observer = new ResizeObserver(() => {
        if (textarea.offsetWidth === width)
            return;
        width = textarea.offsetWidth;
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(update);
    });
    textarea.addEventListener('input', update);
    observer.observe(textarea);
    update();
    return () => {
        cancelAnimationFrame(frame);
        observer.disconnect();
        textarea.removeEventListener('input', update);
    };
}
