import type { Bucketed } from './candles.js';

export interface CandleLayout {
	/** The bucket at the plot's left edge, which may lie within one. */
	left: number;
	/** Px per candle. */
	slot: number;
	y: (price: bigint) => number;
	volumeTop: number;
	volumeHeight: number;
	/** The volume that fills the strip; 0 draws no bars. */
	maxVolume: bigint;
}

/** Path data for the candles of one plot. Wicks, outlines and lines are stroked, the rest filled. */
export interface CandlePaths {
	/** Intervals without trades. */
	quiet: string;
	/** `thin` are the bodies too narrow for a hole, which only their colour tells from a down one. */
	up: { wicks: string; hollow: string; thin: string };
	down: { wicks: string; bodies: string };
	/** Close at the open: wick and a flat line. */
	same: string;
	volumeUp: string;
	volumeDown: string;
	volumeSame: string;
}

const MAX_BODY = 16;
/** From this many px on a body has room for a hole. */
const HOLLOW = 3;

const box = (x: number, y: number, width: number, height: number) =>
	`M${x},${y}h${width}v${height}h${-width}z`;

const upright = (x: number, from: number, to: number) => (to > from ? `M${x},${from}V${to}` : '');

export function candlePaths(shown: Bucketed[], layout: CandleLayout): CandlePaths {
	const { left, slot, y, volumeTop, volumeHeight, maxVolume } = layout;
	const paths: CandlePaths = {
		quiet: '',
		up: { wicks: '', hollow: '', thin: '' },
		down: { wicks: '', bodies: '' },
		same: '',
		volumeUp: '',
		volumeDown: '',
		volumeSame: ''
	};
	const width = Math.min(MAX_BODY, Math.max(1, Math.round(slot * 0.7)));
	const bottom = Math.round(volumeTop + volumeHeight);
	const px = (price: bigint) => Math.round(y(price));

	for (const candle of shown) {
		const start = (candle.bucket - left) * slot;
		if (!candle.traded) {
			const length = Math.round(Math.max(1, slot - 1) * 100) / 100;
			paths.quiet += `M${Math.round(start) + 0.5},${px(candle.close) + 0.5}h${length}`;
			continue;
		}
		const x = Math.round(start + slot / 2 - width / 2);
		const middle = x + Math.floor(width / 2) + 0.5;
		const up = candle.close > candle.open;
		const same = candle.close === candle.open;
		const top = px(up ? candle.close : candle.open);
		const high = px(candle.high);
		const low = px(candle.low);

		if (same) {
			paths.same += `${upright(middle, high, low)}M${x},${top + 0.5}h${width}`;
		} else {
			const least = width < HOLLOW ? 1 : HOLLOW;
			const height = Math.max(least, px(up ? candle.open : candle.close) - top);
			if (!up) {
				paths.down.wicks += upright(middle, high, low);
				paths.down.bodies += box(x, top, width, height);
			} else {
				// Apart, so that no wick shows through the hole.
				paths.up.wicks += upright(middle, high, top) + upright(middle, top + height, low);
				if (width >= HOLLOW) {
					paths.up.hollow += box(x + 0.5, top + 0.5, width - 1, height - 1);
				} else paths.up.thin += box(x, top, width, height);
			}
		}

		if (maxVolume <= 0n || !candle.volume) continue;
		const share = Number(candle.volume) / Number(maxVolume);
		const height = Math.max(1, Math.round(share * volumeHeight));
		let bar = box(x, bottom - height, width, height);
		if (same) paths.volumeSame += bar;
		else if (!up) paths.volumeDown += bar;
		else {
			// The hole runs the other way round, so that filling leaves a ring.
			if (width >= HOLLOW && height >= HOLLOW) {
				bar += `M${x + 1},${bottom - height + 1}v${height - 2}h${width - 2}v${2 - height}z`;
			}
			paths.volumeUp += bar;
		}
	}
	return paths;
}
