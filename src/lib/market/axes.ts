import { fitLabels } from '../charts/plot.js';
import { fractionOf } from './scale.js';
import type { Candle } from './types.js';

/**
 * At most `most` round prices (1, 2 or 5 times a power of ten, never a step under `least`) within
 * `low..high`, which are not negative.
 */
export function priceTicks(
	low: bigint,
	high: bigint,
	most: number,
	least = 1n
): { step: bigint; values: bigint[] } {
	const floor = least > 0n ? least : 1n;
	const from = low > 0n ? low : 0n;
	if (most < 1 || high < from) return { step: floor, values: [] };
	const limit = BigInt(Math.floor(most));
	for (let power = 1n; ; power *= 10n) {
		for (const multiple of [1n, 2n, 5n]) {
			const step = multiple * power;
			if (step < floor) continue;
			const first = (from + step - 1n) / step;
			const last = high / step;
			if (last - first + 1n > limit) continue;
			const values: bigint[] = [];
			for (let at = first; at <= last; at += 1n) values.push(at * step);
			return { step, values };
		}
	}
}

/** How many decimals a label of a multiple of `step` needs, where a price has `scale` of them. */
export function decimals(step: bigint, scale: number): number {
	if (step <= 0n) return scale;
	let zeros = 0;
	for (let rest = step; rest % 10n === 0n; rest /= 10n) zeros += 1;
	return Math.max(0, scale - zeros);
}

/** Lowest low to highest high with about 6% room each side; `null` with no candles. */
export function priceRange(candles: Candle[], tick: bigint): { low: bigint; high: bigint } | null {
	const first = candles[0];
	if (!first) return null;
	let low = first.low;
	let high = first.high;
	for (const candle of candles) {
		if (candle.low < low) low = candle.low;
		if (candle.high > high) high = candle.high;
	}
	const unit = tick > 0n ? tick : 1n;
	let room = ((high - low) * 6n) / 100n;
	if (high === low) room = (low * 5n) / 100n > unit * 5n ? (low * 5n) / 100n : unit * 5n;
	if (room < unit) room = unit;
	return { low: low > room ? low - room : 0n, high: high + room };
}

/**
 * `priceTicks`, with the step grown until no two neighbours read the same, the ticks just outside
 * the range among them: a lone label would otherwise stand at a price its text misstates.
 */
export function readableTicks(
	low: bigint,
	high: bigint,
	most: number,
	least: bigint,
	format: (value: bigint, step: bigint) => string
): { step: bigint; values: bigint[] } {
	let found = priceTicks(low, high, most, least);
	// The count ends it for a format that says the same of every value.
	for (let tries = 0; tries < 40; tries++) {
		const { step, values } = found;
		if (values.length === 0) return found;
		const before = values[0] - step;
		const around = [...values, values[values.length - 1] + step];
		if (before >= 0n) around.unshift(before);
		const texts = around.map((value) => format(value, step));
		if (texts.every((text, i) => i === 0 || text !== texts[i - 1])) return found;
		found = priceTicks(low, high, most, step + 1n);
	}
	return { step: found.step, values: [] };
}

export interface PriceLabel {
	/** Where along `low..high`, from 0 to 1. */
	x: number;
	text: string;
	value: bigint;
}

/** Labels for a price axis along `width` px: as many round prices as fit beside each other. */
export function priceLabels(
	low: bigint,
	high: bigint,
	width: number,
	least: bigint,
	format: (value: bigint, step: bigint) => string
): PriceLabel[] {
	let best: PriceLabel[] = [];
	for (let most = Math.max(2, Math.floor(width / 60)); most > 0; most--) {
		const { step, values } = readableTicks(low, high, most, least, format);
		const labels = values.map((value) => ({
			x: fractionOf(value, low, high),
			text: format(value, step),
			value
		}));
		const fitted = fitLabels(labels, (x) => x, width);
		if (labels.length > 0 && fitted.length === labels.length) return labels;
		if (fitted.length > best.length) best = labels.filter((label) => fitted.includes(label));
	}
	return best;
}
