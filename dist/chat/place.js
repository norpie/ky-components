// Where the reader is in a message list, and keeping them there while it changes around them.
/** This close to the end, a reader on their way down is at it. */
const NEAR = 40;
const FOUND_FOR = 2000;
/** The longest wait before asking again after answers without older rows. */
const LONGEST_WAIT = 8000;
const TEXT_FIELD = 'textarea, [contenteditable]:not([contenteditable="false"]), input:not([type="button"], [type="checkbox"], [type="color"], [type="file"], [type="radio"], [type="range"], [type="reset"], [type="submit"])';
export const isTextField = (element) => !!element?.matches(TEXT_FIELD);
export function keepPlace({ content, scroller, follow, onchange, onolder }) {
    const box = scroller ?? document.scrollingElement ?? document.documentElement;
    const events = scroller ?? window;
    let following = follow();
    let place;
    let seek;
    let held;
    let width = content.clientWidth;
    let viewHeight = view();
    let shown = shownAtEnd();
    let height = content.offsetHeight;
    let extent = 0;
    let lastTop = box.scrollTop;
    let expected;
    /** The last row when the reader was last at the end. */
    let seen;
    let wasAtEnd = true;
    let wasBusy = false;
    let fresh = false;
    let reported = '';
    /** The first row when older ones were last asked for. */
    let asked;
    let asking = 0;
    let waiting = false;
    let refused = false;
    let empty = 0;
    let destroyed = false;
    let resizing = 0;
    let holding = 0;
    let marked;
    let unmark = 0;
    const viewTop = () => (scroller ? scroller.getBoundingClientRect().top + scroller.clientTop : 0);
    const gap = () => box.scrollHeight - view() - box.scrollTop;
    const isBusy = (row) => row?.getAttribute('aria-busy') === 'true';
    const drawn = (element) => element.getClientRects().length > 0;
    const setFollowing = (next) => (following = next && follow());
    // With a phone's address bar hidden the page shows more than `clientHeight`. `innerHeight` would
    // count a scrollbar at the bottom, and some browsers change it with a pinch.
    function view() {
        const visual = scroller ? null : window.visualViewport;
        return Math.max(box.clientHeight, visual ? visual.height * Math.max(visual.scale, 1) : 0);
    }
    /** How much of the content shows at the end: on a page, what stands under it takes its share. */
    function shownAtEnd() {
        return view() - (box.scrollHeight - content.offsetHeight);
    }
    // The event that follows a scroll of our own must not be taken for the reader's.
    function move(distance) {
        const before = box.scrollTop;
        // `instant`, or a page with smooth scrolling would still be on its way when read back.
        box.scrollTo({ top: before + distance, behavior: 'instant' });
        const after = box.scrollTop;
        if (after !== before)
            expected = lastTop = after;
    }
    const toBottom = () => move(box.scrollHeight);
    function lastRow() {
        for (let row = content.lastElementChild; row; row = row.previousElementSibling) {
            if (row.id)
                return row;
        }
        return undefined;
    }
    function firstRow() {
        for (let row = content.firstElementChild; row; row = row.nextElementSibling) {
            if (row.id)
                return row;
        }
        return undefined;
    }
    function firstVisibleRow() {
        const all = content.children;
        const top = viewTop();
        let low = 0;
        let high = all.length;
        while (low < high) {
            const middle = (low + high) >> 1;
            // One without a box says nothing about where it is, so the next that has one answers.
            let probe = middle;
            while (probe < high && !drawn(all[probe]))
                probe++;
            if (probe === high)
                high = middle;
            else if (all[probe].getBoundingClientRect().bottom > top)
                high = middle;
            else
                low = probe + 1;
        }
        for (let i = low; i < all.length; i++) {
            if (all[i].id && drawn(all[i]))
                return all[i];
        }
        return undefined;
    }
    function remember() {
        const row = firstVisibleRow();
        if (!row) {
            place = undefined;
            return;
        }
        const rect = row.getBoundingClientRect();
        place = { row, offset: rect.top - viewTop(), height: rect.height };
    }
    function report() {
        const atEnd = following || gap() <= NEAR;
        const last = lastRow();
        // A row that was deleted or keyed anew leaves nothing to compare with.
        if (atEnd || !seen?.isConnected)
            seen = last;
        fresh = !atEnd && (fresh || last !== seen || isBusy(last));
        wasAtEnd = atEnd;
        const next = `${atEnd} ${fresh}`;
        if (next === reported)
            return;
        reported = next;
        onchange({ atEnd, fresh });
    }
    function askOlder(byReader = false) {
        const first = firstRow();
        if (!first || !onolder())
            return;
        if (viewTop() - content.getBoundingClientRect().top >= 2 * view()) {
            asked = undefined;
            return;
        }
        if (waiting || asked === first.id || (refused && !byReader))
            return;
        asked = first.id;
        refused = false;
        clearTimeout(asking);
        // Not from inside the observer: a line that says it is loading changes the height again. And
        // ever later after answers that brought nothing, or an async handler would be asked nonstop.
        const wait = empty > 1 ? Math.min(125 * 2 ** empty, LONGEST_WAIT) : 0;
        asking = window.setTimeout(ask, wait);
    }
    async function ask() {
        const result = onolder()?.();
        if (!(result instanceof Object && 'then' in result))
            return;
        waiting = true;
        try {
            await result;
        }
        catch {
            // Telling the reader is the host's part.
            refused = true;
        }
        // The rows it brought may not be drawn yet.
        await new Promise((resolve) => setTimeout(resolve));
        waiting = false;
        if (destroyed)
            return;
        if (firstRow()?.id !== asked)
            empty = 0;
        else {
            asked = undefined;
            if (!refused)
                empty++;
        }
        askOlder();
    }
    function settle(byReader = false) {
        report();
        askOlder(byReader);
    }
    function applySeek(to) {
        const rect = to.element.getBoundingClientRect();
        let offset;
        if ('offset' in to) {
            offset = to.offset;
        }
        else if (to.align === 'center' && rect.height <= view()) {
            offset = (view() - rect.height) / 2;
        }
        else {
            const root = document.documentElement;
            const padding = parseFloat(getComputedStyle(scroller ?? root).scrollPaddingTop) || 0;
            offset = parseFloat(getComputedStyle(root).fontSize) + padding;
        }
        move(rect.top - viewTop() - offset);
    }
    function showFocusedField() {
        const field = document.activeElement;
        if (!field || !content.contains(field) || !isTextField(field))
            return false;
        const rect = field.getBoundingClientRect();
        const top = viewTop();
        const below = rect.bottom - (top + view());
        if (below > 0)
            move(Math.min(below, rect.top - top));
        else if (rect.top < top)
            move(rect.top - top);
        following = false;
        // The next change of size must not put the field back under the keyboard.
        seek = undefined;
        remember();
        return true;
    }
    // Runs from the observer, after layout and before paint, so the reader never sees the jump.
    function keep() {
        // Hidden, it has no place to read. What it had counts again once it is shown.
        if (!drawn(content))
            return;
        const widthChanged = content.clientWidth !== width;
        const lower = view() < viewHeight;
        const busy = isBusy(lastRow());
        if (seek && !seek.element.isConnected)
            seek = undefined;
        // Opening something beside the list, such as a sidebar, rewraps the rows: they are kept instead.
        if (held && widthChanged && !content.contains(held.row))
            held = undefined;
        if (!follow())
            following = false;
        // A reply that begins finds a reader this near the end at it, even a few pixels up.
        else if (busy && !wasBusy && wasAtEnd && !seek && !held)
            following = true;
        wasBusy = busy;
        if (held?.row.isConnected) {
            move(held.row.getBoundingClientRect().top - viewTop() - held.offset);
            // What was opened at the end must not be scrolled away by following it.
            if (box.scrollHeight > extent)
                following = false;
            held = undefined;
            remember();
        }
        else if (seek) {
            applySeek(seek);
            remember();
        }
        else if (following) {
            toBottom();
            remember();
        }
        else if (place?.row.isConnected && drawn(place.row)) {
            const rect = place.row.getBoundingClientRect();
            // A new width rewraps the text, so the same share of the row is the same line, roughly.
            const cut = widthChanged && place.offset < 0 && place.height > 0;
            const offset = cut ? (place.offset / place.height) * rect.height : place.offset;
            move(rect.top - viewTop() - offset);
            const missed = Math.abs(place.row.getBoundingClientRect().top - viewTop() - offset) > 1;
            // Remembering it after every restore would let the roundings add up.
            if (missed || widthChanged)
                remember();
        }
        else {
            remember();
        }
        const atField = lower && showFocusedField();
        // No scroll event tells of an end reached by closing a fold or by a taller box.
        if (!seek && !atField && gap() <= 1)
            setFollowing(true);
        width = content.clientWidth;
        viewHeight = view();
        shown = shownAtEnd();
        height = content.offsetHeight;
        extent = box.scrollHeight;
        // The browser may have clamped the position during layout; its event is still to come.
        lastTop = box.scrollTop;
        settle();
    }
    function scrolled() {
        if (!drawn(content))
            return;
        const top = box.scrollTop;
        if (expected !== undefined && Math.abs(top - expected) <= 1) {
            expected = undefined;
            lastTop = top;
            settle();
            return;
        }
        expected = undefined;
        const delta = top - lastTop;
        if (delta === 0)
            return;
        lastTop = top;
        seek = undefined;
        const left = gap();
        // The browser's own scroll, as the content got lower or more of it shows. It went to the end of
        // that moment, which is further off by now if less shows since. Only the sum of a frame's
        // changes is known, so a clamp between two that undo each other passes for the reader's scroll.
        // Input can't tell them apart: a screen reader and find in page scroll without any.
        const showing = shownAtEnd();
        const clamped = delta < 0 &&
            (left <= 1 || Math.abs(left - (shown - showing)) < 2) &&
            (showing > shown || content.offsetHeight < height);
        if (left <= 1)
            setFollowing(true);
        // At once, or a slow drag upwards during a reply is pulled back before it gets away.
        else if (delta < 0 && !clamped)
            following = false;
        else if (delta > 0 && left <= NEAR)
            setFollowing(true);
        if (!clamped) {
            if (box.scrollHeight === extent)
                remember();
            // The content changed in the same frame: the observer restores the place, moved as far.
            else if (place)
                place.offset -= delta;
        }
        settle(!clamped);
    }
    function release() {
        cancelAnimationFrame(holding);
        held = undefined;
    }
    function hold(target) {
        let row = target;
        while (row && row.parentElement !== content)
            row = row.parentElement;
        if (row)
            holdAt(row);
    }
    function holdAt(row) {
        release();
        seek = undefined;
        held = { row, offset: row.getBoundingClientRect().top - viewTop() };
        // It lasts for the observer's calls of the next two frames.
        holding = requestAnimationFrame(() => {
            holding = requestAnimationFrame(() => {
                holding = requestAnimationFrame(() => (held = undefined));
            });
        });
    }
    function clicked(event) {
        const opener = event.target.closest('summary, [aria-expanded]:not([aria-haspopup])');
        if (!opener)
            return;
        if (content.contains(opener))
            hold(opener);
        else if (!scroller && !isPinned(opener))
            holdAt(opener);
    }
    /** It stays where it is as the page scrolls. */
    function isPinned(element) {
        for (let at = element; at; at = at.parentElement) {
            if (['fixed', 'sticky'].includes(getComputedStyle(at).position))
                return true;
        }
        return false;
    }
    // The event comes before the frame's scroll event, which has to be taken in first.
    function resized() {
        cancelAnimationFrame(resizing);
        resizing = requestAnimationFrame(keep);
    }
    function jump() {
        release();
        remember();
        settle();
    }
    function toEnd() {
        seek = undefined;
        setFollowing(true);
        toBottom();
        jump();
    }
    function seekTo(to) {
        seek = to;
        following = false;
        applySeek(to);
        jump();
    }
    function find(id) {
        const element = content.querySelector(`#${CSS.escape(id)}`);
        return element && drawn(element) ? element : undefined;
    }
    function clearMark() {
        clearTimeout(unmark);
        marked?.removeAttribute('data-found');
        marked = undefined;
    }
    const observer = new ResizeObserver(keep);
    observer.observe(content, { box: 'border-box' });
    if (scroller)
        observer.observe(scroller);
    else {
        // What stands over and under the list moves it too.
        observer.observe(document.body, { box: 'border-box' });
        window.addEventListener('resize', resized);
    }
    const clicks = scroller ? content : document;
    events.addEventListener('scroll', scrolled, { passive: true });
    clicks.addEventListener('click', clicked, true);
    return {
        toEnd,
        toMessage(id, { align = 'center' } = {}) {
            const element = find(id);
            if (!element)
                return false;
            seekTo({ element, align });
            clearMark();
            marked = element;
            element.setAttribute('data-found', '');
            unmark = window.setTimeout(clearMark, FOUND_FOR);
            return true;
        },
        position() {
            if (following)
                return { end: true };
            return place ? { end: false, id: place.row.id, offset: place.offset } : undefined;
        },
        restore({ end, id, offset = 0 }) {
            if (end) {
                toEnd();
                return true;
            }
            const element = id === undefined ? undefined : find(id);
            if (!element)
                return false;
            seekTo({ element, offset });
            return true;
        },
        hold,
        destroy() {
            destroyed = true;
            observer.disconnect();
            cancelAnimationFrame(resizing);
            window.removeEventListener('resize', resized);
            events.removeEventListener('scroll', scrolled);
            clicks.removeEventListener('click', clicked, true);
            clearTimeout(asking);
            release();
            clearMark();
        }
    };
}
