/** FNV-1a over the UTF-16 code units. */
function hash(text: string): number {
	let h = 0x811c9dc5;
	for (let i = 0; i < text.length; i++) {
		h ^= text.charCodeAt(i);
		h = Math.imul(h, 0x01000193);
	}
	return h >>> 0;
}

/**
 * The fill a cover without a picture has, the same for the same title: one hue, a little darker
 * towards the foot where the title is. Its lightness is fixed in OKLCH, so that white text reads at
 * 4.5:1 or more at every hue.
 */
export function coverGradient(title: string): string {
	const hue = hash(title) % 360;
	return `linear-gradient(oklch(42% 0.085 ${hue}), oklch(32% 0.075 ${hue}))`;
}
