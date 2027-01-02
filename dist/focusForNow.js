/** Lets a script focus `node`, with no ring, until the focus leaves it. */
export function focusableForNow(node) {
    if (node.hasAttribute('tabindex'))
        return;
    node.setAttribute('tabindex', '-1');
    // So that a press in it is not taken for one on a control.
    node.dataset.focusForNow = '';
    node.style.outline = 'none';
    const left = (event) => {
        // A window losing the focus reports `focusout` too, and leaves the element active.
        if (event.target !== node || node.ownerDocument.activeElement === node)
            return;
        node.removeEventListener('focusout', left);
        node.removeAttribute('tabindex');
        delete node.dataset.focusForNow;
        node.style.outline = '';
    };
    node.addEventListener('focusout', left);
}
