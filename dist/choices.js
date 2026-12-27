/** A key for each item's row. Svelte throws on a repeated key, and a host's values can repeat. */
export function rowKeys(items) {
    const seen = new Map();
    return items.map(({ value }) => {
        const earlier = seen.get(value) ?? 0;
        seen.set(value, earlier + 1);
        return `${earlier}:${value}`;
    });
}
