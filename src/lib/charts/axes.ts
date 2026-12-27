const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

/** The smallest of 1, 2, 2.5, 5 and 10 times a power of ten that is at least `raw`. */
function niceStep(raw: number): number {
	const power = 10 ** Math.floor(Math.log10(raw));
	const scaled = raw / power;
	return [1, 2, 2.5, 5].find((step) => scaled <= step * (1 + 1e-9)) ?? 10;
}

function roundTicks(low: number, high: number, step: number) {
	const ticks: number[] = [];
	const end = Math.ceil(high / step - 1e-9);
	// Each tick is a multiple: adding the step up drifts, and can stop changing a large value.
	for (let i = Math.floor(low / step + 1e-9); i <= end; i++) {
		ticks.push(Number((i * step).toPrecision(12)));
	}
	return { low: ticks[0], high: ticks[ticks.length - 1], ticks };
}

/** One tick of each run that reads the same: the roundest, which its text is most likely to mean. */
function dropRepeats(ticks: number[], format: (value: number) => string): number[] {
	const digits = (tick: number) => Math.abs(tick).toExponential().length;
	const kept: number[] = [];
	let before: string | undefined;
	for (const tick of ticks) {
		const text = format(tick);
		if (text !== before) kept.push(tick);
		else if (digits(tick) < digits(kept[kept.length - 1])) kept[kept.length - 1] = tick;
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
export function valueTicks(
	values: number[],
	{ format, zero = false }: { format?: (value: number) => string; zero?: boolean } = {}
): { low: number; high: number; ticks: number[] } {
	let low = Infinity;
	let high = -Infinity;
	for (const value of values) {
		if (!Number.isFinite(value)) continue;
		if (value < low) low = value;
		if (value > high) high = value;
	}
	if (low > high) return { low: 0, high: 1, ticks: [] };
	if (zero) {
		low = Math.min(low, 0);
		high = Math.max(high, 0);
	}
	const largest = Math.max(Math.abs(low), Math.abs(high));
	// A spread this small beside the values is rounding noise, and too fine to step through.
	const flat = high - low <= largest * 1e-9;
	if (largest === 0) {
		high = 1;
	} else if (flat) {
		low -= largest * 0.05;
		high += largest * 0.05;
	}

	const raw = (high - low) / 4;
	let step = niceStep(raw) * 10 ** Math.floor(Math.log10(raw));
	if (!(step > 0 && step < Infinity)) return { low, high, ticks: [low, high] };

	const first = roundTicks(low, high, step);
	if (!format) return first;
	// The range around equal values is made up, so nothing is lost when it grows.
	const widest = flat ? Infinity : (first.high - first.low) * 2 * (1 + 1e-9);
	let result = first;
	let apart: typeof first | undefined;
	// The count ends it for a format that says the same of every value.
	for (let tries = 0; tries < 24 && result.high - result.low <= widest; tries++) {
		const { ticks } = result;
		if (new Set(ticks.map(format)).size === ticks.length) return result;
		// A format without the sign repeats itself on the two sides of zero, whatever the step.
		if (!apart && dropRepeats(ticks, format).length === ticks.length) apart = result;
		const power = 10 ** Math.floor(Math.log10(step) + 1e-9);
		step = niceStep((step / power) * 1.01) * power;
		result = roundTicks(low, high, step);
	}
	return apart ?? { ...first, ticks: dropRepeats(first.ticks, format) };
}

/** Midnight or a whole hour by the reader's clock. `new Date(y, ...)` moves years under 100. */
function local(year: number, month: number, day: number, hour = 0): Date {
	const date = new Date(2000, 0, 1);
	date.setFullYear(year, month, day);
	date.setHours(hour, 0, 0, 0);
	return date;
}

/** Candidate ticks in order of time, to be cut to the range and to `most`. */
type Ticks = Generator<number, void, undefined>;

function* clockTicks(first: number, step: number): Ticks {
	// Aligned as the reader's clock counts, for zones that are not whole hours from UTC.
	const shift = -new Date(first).getTimezoneOffset() * MINUTE;
	for (let tick = Math.ceil((first + shift) / step) * step - shift; ; tick += step) yield tick;
}

function* hourTicks(first: number, hours: number): Ticks {
	const start = new Date(first);
	for (let day = 0; ; day++) {
		for (let hour = 0; hour < 24; hour += hours) {
			const at = local(start.getFullYear(), start.getMonth(), start.getDate() + day, hour);
			if (Number.isNaN(at.getTime())) return;
			// An hour that a clock change skips reads as another one.
			if (at.getHours() === hour) yield at.getTime();
		}
	}
}

function* dayTicks(first: number, days: number): Ticks {
	const start = new Date(first);
	for (let i = 0; ; i++) {
		const at = local(start.getFullYear(), start.getMonth(), start.getDate() + i);
		if (Number.isNaN(at.getTime())) return;
		// Counted from Monday 5 January 1970, so that ticks stay put as the range moves.
		const number = Math.round(Date.UTC(at.getFullYear(), at.getMonth(), at.getDate()) / DAY) - 4;
		if (number % days === 0) yield at.getTime();
	}
}

function* monthTicks(first: number, months: number): Ticks {
	const start = new Date(first);
	const year = start.getFullYear();
	for (let month = Math.floor(start.getMonth() / months) * months; ; month += months) {
		yield local(year, month, 1).getTime();
	}
}

function* yearTicks(first: number, years: number): Ticks {
	for (let year = Math.ceil(new Date(first).getFullYear() / years) * years; ; year += years) {
		yield local(year, 0, 1).getTime();
	}
}

function* candidates(first: number): Generator<Ticks> {
	const clock = [
		...[1, 2, 5, 10, 20, 50, 100, 200, 500],
		...[1, 2, 5, 10, 15, 30].map((seconds) => seconds * SECOND),
		...[1, 2, 5, 10, 15, 30].map((minutes) => minutes * MINUTE)
	];
	for (const step of clock) yield clockTicks(first, step);
	for (const hours of [1, 2, 3, 6, 12]) yield hourTicks(first, hours);
	for (const days of [1, 2, 7, 14]) yield dayTicks(first, days);
	for (const months of [1, 2, 3, 6]) yield monthTicks(first, months);
	for (let power = 1; power <= 1e5; power *= 10) {
		for (const years of [1, 2, 5]) yield yearTicks(first, years * power);
	}
}

/**
 * At most `most` round times between `first` and `last`, in epoch milliseconds, from
 * milliseconds to centuries apart. From an hour up they follow the reader's clock and calendar:
 * days are at midnight and weeks start on Monday.
 */
export function timeTicks(first: number, last: number, most = 7): number[] {
	const span = last - first;
	if (!(span > 0 && span < Infinity) || Number.isNaN(new Date(first).getTime())) return [];
	for (const source of candidates(first)) {
		const ticks: number[] = [];
		for (const tick of source) {
			if (!(tick <= last) || ticks.length > most) break;
			if (tick >= first && !(tick <= ticks[ticks.length - 1])) ticks.push(tick);
		}
		if (ticks.length <= most) return ticks;
	}
	return [];
}

/**
 * A time as an axis writes it. `spacing` is the gap between ticks in milliseconds and sets how
 * fine the text is, from milliseconds to years. Without it, midnight is the date and any other
 * time the time of day.
 */
export function timeLabel(time: number, spacing = 0): string {
	const date = new Date(time);
	if (spacing >= 360 * DAY) return date.toLocaleDateString([], { year: 'numeric' });
	if (spacing >= 27 * DAY) return date.toLocaleDateString([], { month: 'short', year: 'numeric' });
	const day = () => date.toLocaleDateString([], { month: 'short', day: 'numeric' });
	if (spacing >= 23 * HOUR) return day();
	const fine = spacing > 0 && spacing < MINUTE;
	if (!fine && date.getHours() === 0 && date.getMinutes() === 0 && date.getSeconds() === 0)
		return day();
	return date.toLocaleTimeString([], {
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
export function seriesColour(index: number): string {
	return index >= 0 && index < 8 ? `var(--color-series-${index + 1})` : 'var(--color-ink-faint)';
}
