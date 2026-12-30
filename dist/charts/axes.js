const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
/** The smallest of 1, 2, 2.5, 5 and 10 times a power of ten that is at least `raw`. */
function niceStep(raw) {
    const power = 10 ** Math.floor(Math.log10(raw));
    const scaled = raw / power;
    return [1, 2, 2.5, 5].find((step) => scaled <= step * (1 + 1e-9)) ?? 10;
}
function roundTicks(low, high, step) {
    const ticks = [];
    const end = Math.ceil(high / step - 1e-9);
    // Each tick is a multiple: adding the step up drifts, and can stop changing a large value.
    for (let i = Math.floor(low / step + 1e-9); i <= end; i++) {
        ticks.push(Number((i * step).toPrecision(12)));
    }
    return { low: ticks[0], high: ticks[ticks.length - 1], ticks };
}
/** One tick of each run that reads the same: the roundest, which its text is most likely to mean. */
function dropRepeats(ticks, format) {
    const digits = (tick) => Math.abs(tick).toExponential().length;
    const kept = [];
    let before;
    for (const tick of ticks) {
        const text = format(tick);
        if (text !== before)
            kept.push(tick);
        else if (digits(tick) < digits(kept[kept.length - 1]))
            kept[kept.length - 1] = tick;
        before = text;
    }
    return kept;
}
/**
 * About four round gridlines spanning every value that is finite, with the range they cover.
 * `zero` takes 0 into the range. With `format`, no tick reads the same as the next: the step grows,
 * or, where that would more than double the range of values that differ, repeats are left out. All
 * zeros have a range of 0 to 1. Without any value it is that too, and there are no ticks.
 */
export function valueTicks(values, { format, zero = false } = {}) {
    let low = Infinity;
    let high = -Infinity;
    for (const value of values) {
        if (!Number.isFinite(value))
            continue;
        if (value < low)
            low = value;
        if (value > high)
            high = value;
    }
    if (low > high)
        return { low: 0, high: 1, ticks: [] };
    if (zero) {
        low = Math.min(low, 0);
        high = Math.max(high, 0);
    }
    const largest = Math.max(Math.abs(low), Math.abs(high));
    // A spread this small beside the values is rounding noise, and too fine to step through.
    const flat = high - low <= largest * 1e-9;
    if (largest === 0) {
        high = 1;
    }
    else if (flat) {
        low -= largest * 0.05;
        high += largest * 0.05;
    }
    const raw = (high - low) / 4;
    let step = niceStep(raw) * 10 ** Math.floor(Math.log10(raw));
    if (!(step > 0 && step < Infinity))
        return { low, high, ticks: [low, high] };
    const first = roundTicks(low, high, step);
    if (!format)
        return first;
    // The range around equal values is made up, so nothing is lost when it grows.
    const widest = flat ? Infinity : (first.high - first.low) * 2 * (1 + 1e-9);
    let result = first;
    let apart;
    // The count ends it for a format that says the same of every value.
    for (let tries = 0; tries < 24 && result.high - result.low <= widest; tries++) {
        const { ticks } = result;
        if (new Set(ticks.map(format)).size === ticks.length)
            return result;
        // A format without the sign repeats itself on the two sides of zero, whatever the step.
        if (!apart && dropRepeats(ticks, format).length === ticks.length)
            apart = result;
        const power = 10 ** Math.floor(Math.log10(step) + 1e-9);
        step = niceStep((step / power) * 1.01) * power;
        result = roundTicks(low, high, step);
    }
    return apart ?? { ...first, ticks: dropRepeats(first.ticks, format) };
}
/** A time on the reader's calendar, or on UTC's. */
function calendar(time, utc) {
    const date = new Date(time);
    return utc
        ? {
            year: date.getUTCFullYear(),
            month: date.getUTCMonth(),
            day: date.getUTCDate(),
            hour: date.getUTCHours(),
            minute: date.getUTCMinutes(),
            second: date.getUTCSeconds()
        }
        : {
            year: date.getFullYear(),
            month: date.getMonth(),
            day: date.getDate(),
            hour: date.getHours(),
            minute: date.getMinutes(),
            second: date.getSeconds()
        };
}
/** Midnight or a whole hour on that calendar. `new Date(y, ...)` moves years under 100. */
function atHour(utc, year, month, day, hour = 0) {
    const date = new Date(2000, 0, 1);
    if (utc) {
        date.setUTCFullYear(year, month, day);
        date.setUTCHours(hour, 0, 0, 0);
    }
    else {
        date.setFullYear(year, month, day);
        date.setHours(hour, 0, 0, 0);
    }
    return date.getTime();
}
function* clockTicks(first, step, utc) {
    // Aligned as the reader's clock counts, for zones that are not whole hours from UTC.
    const shift = utc ? 0 : -new Date(first).getTimezoneOffset() * MINUTE;
    for (let tick = Math.ceil((first + shift) / step) * step - shift;; tick += step)
        yield tick;
}
function* hourTicks(first, hours, utc) {
    const start = calendar(first, utc);
    for (let day = 0;; day++) {
        for (let hour = 0; hour < 24; hour += hours) {
            const at = atHour(utc, start.year, start.month, start.day + day, hour);
            if (Number.isNaN(at))
                return;
            // An hour that a clock change skips reads as another one.
            if (calendar(at, utc).hour === hour)
                yield at;
        }
    }
}
function* dayTicks(first, days, utc) {
    const start = calendar(first, utc);
    for (let i = 0;; i++) {
        const at = atHour(utc, start.year, start.month, start.day + i);
        if (Number.isNaN(at))
            return;
        // Counted from Monday 5 January 1970, so that ticks stay put as the range moves.
        const { year, month, day } = calendar(at, utc);
        const number = Math.round(Date.UTC(year, month, day) / DAY) - 4;
        if (number % days === 0)
            yield at;
    }
}
function* monthTicks(first, months, utc) {
    const start = calendar(first, utc);
    for (let month = Math.floor(start.month / months) * months;; month += months) {
        yield atHour(utc, start.year, month, 1);
    }
}
function* yearTicks(first, years, utc) {
    for (let year = Math.ceil(calendar(first, utc).year / years) * years;; year += years) {
        yield atHour(utc, year, 0, 1);
    }
}
function* candidates(first, utc) {
    const clock = [
        ...[1, 2, 5, 10, 20, 50, 100, 200, 500],
        ...[1, 2, 5, 10, 15, 30].map((seconds) => seconds * SECOND),
        ...[1, 2, 5, 10, 15, 30].map((minutes) => minutes * MINUTE)
    ];
    for (const step of clock)
        yield clockTicks(first, step, utc);
    for (const hours of [1, 2, 3, 6, 12])
        yield hourTicks(first, hours, utc);
    for (const days of [1, 2, 7, 14])
        yield dayTicks(first, days, utc);
    for (const months of [1, 2, 3, 6])
        yield monthTicks(first, months, utc);
    for (let power = 1; power <= 1e5; power *= 10) {
        for (const years of [1, 2, 5])
            yield yearTicks(first, years * power, utc);
    }
}
/**
 * At most `most` round times between `first` and `last`, in epoch milliseconds, from
 * milliseconds to centuries apart. From an hour up they follow the reader's clock and calendar,
 * or UTC's with `utc`: days are at midnight and weeks start on Monday.
 */
export function timeTicks(first, last, most = 7, utc = false) {
    const span = last - first;
    if (!(span > 0 && span < Infinity) || Number.isNaN(new Date(first).getTime()))
        return [];
    for (const source of candidates(first, utc)) {
        const ticks = [];
        for (const tick of source) {
            if (!(tick <= last) || ticks.length > most)
                break;
            if (tick >= first && !(tick <= ticks[ticks.length - 1]))
                ticks.push(tick);
        }
        if (ticks.length <= most)
            return ticks;
    }
    return [];
}
/**
 * A time as an axis writes it. `spacing` is the gap between ticks in milliseconds and sets how
 * fine the text is, from milliseconds to years. Without it, midnight is the date and any other
 * time the time of day. With `utc` it is written as UTC's clock and calendar have it.
 */
export function timeLabel(time, spacing = 0, utc = false) {
    const date = new Date(time);
    const timeZone = utc ? 'UTC' : undefined;
    const write = (options) => date.toLocaleDateString([], { ...options, timeZone });
    if (spacing >= 360 * DAY)
        return write({ year: 'numeric' });
    if (spacing >= 27 * DAY)
        return write({ month: 'short', year: 'numeric' });
    const day = () => write({ month: 'short', day: 'numeric' });
    if (spacing >= 23 * HOUR)
        return day();
    const fine = spacing > 0 && spacing < MINUTE;
    const { hour, minute, second } = calendar(time, utc);
    if (!fine && hour === 0 && minute === 0 && second === 0)
        return day();
    return date.toLocaleTimeString([], {
        timeZone,
        hour: '2-digit',
        minute: '2-digit',
        second: fine ? '2-digit' : undefined,
        fractionalSecondDigits: fine && spacing < SECOND ? 3 : undefined
    });
}
/**
 * The colour of the series at `index`, from 0. There are eight, never repeated: from the ninth on
 * a series is faint ink.
 */
export function seriesColour(index) {
    return index >= 0 && index < 8 ? `var(--color-series-${index + 1})` : 'var(--color-ink-faint)';
}
