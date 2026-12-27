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
 * The gradient a cover without a picture has, the same for the same title. Its lightness is fixed in
 * OKLCH, so that white text reads at 4.5:1 or more at every hue.
 */
export function coverGradient(title: string): string {
	const h = hash(title);
	const hue = h % 360;
	const second = (hue + 30 + ((h >>> 9) % 40)) % 360;
	return `linear-gradient(160deg, oklch(48% 0.1 ${hue}), oklch(31% 0.08 ${second}))`;
}
