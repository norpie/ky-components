/** A key for each item's row. Svelte throws on a repeated key, and a host's values can repeat. */
export function rowKeys(items: { value: string }[]): string[] {
	const seen = new Map<string, number>();
	return items.map(({ value }) => {
		const earlier = seen.get(value) ?? 0;
		seen.set(value, earlier + 1);
		return `${earlier}:${value}`;
	});
}
