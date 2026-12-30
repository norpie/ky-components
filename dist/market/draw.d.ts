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
    up: {
        wicks: string;
        hollow: string;
        thin: string;
    };
    down: {
        wicks: string;
        bodies: string;
    };
    /** Close at the open: wick and a flat line. */
    same: string;
    volumeUp: string;
    volumeDown: string;
    volumeSame: string;
}
export declare function candlePaths(shown: Bucketed[], layout: CandleLayout): CandlePaths;
