function split(seconds: number) {
	const whole = Math.max(0, Math.floor(seconds || 0));
	return { h: Math.floor(whole / 3600), m: Math.floor((whole % 3600) / 60), s: whole % 60 };
}

const two = (n: number) => String(n).padStart(2, '0');

/** "1:05", or "1:02:05" from an hour on. */
export function clock(seconds: number): string {
	const { h, m, s } = split(seconds);
	return h ? `${h}:${two(m)}:${two(s)}` : `${m}:${two(s)}`;
}

/** "1 minute 5 seconds", for a screen reader. */
export function spoken(seconds: number): string {
	const { h, m, s } = split(seconds);
	const words = (n: number, unit: string) => (n ? `${n} ${unit}${n === 1 ? '' : 's'}` : '');
	return (
		[words(h, 'hour'), words(m, 'minute'), words(s, 'second')].filter(Boolean).join(' ') ||
		'0 seconds'
	);
}

/** The index of the last of `items` that has started by `time`, or -1. */
export function startedBy(items: { start?: number }[], time: number): number {
	for (let i = items.length - 1; i >= 0; i--) {
		const { start } = items[i];
		if (start !== undefined && start <= time) return i;
	}
	return -1;
}
