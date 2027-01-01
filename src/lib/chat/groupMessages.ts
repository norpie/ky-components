/**
 * Marks where each run of consecutive messages with the same key starts and ends, for a
 * `Message`'s `first`. `by` gives the key, such as the speaker's name, and keys are compared with
 * `Object.is`.
 */
export function groupMessages<T>(
	items: T[],
	by: (item: T) => unknown
): { item: T; first: boolean; last: boolean }[] {
	const keys = items.map(by);
	return items.map((item, i) => ({
		item,
		first: i === 0 || !Object.is(keys[i], keys[i - 1]),
		last: i === items.length - 1 || !Object.is(keys[i], keys[i + 1])
	}));
}
