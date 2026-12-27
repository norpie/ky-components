/** A key for each item's row. Svelte throws on a repeated key, and a host's values can repeat. */
export declare function rowKeys(items: {
    value: string;
}[]): string[];
