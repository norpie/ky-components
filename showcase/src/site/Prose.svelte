<script lang="ts">
	let { text }: { text: string } = $props();

	// The inline markdown the doc comments use: **bold**, `code` and [text](url).
	type Part =
		| { kind: 'text'; value: string }
		| { kind: 'bold' | 'code'; value: string }
		| { kind: 'link'; value: string; href: string };

	function parse(source: string): Part[] {
		const parts: Part[] = [];
		const pattern = /\*\*([^*]+)\*\*|`([^`]+)`|\[([^\]]+)\]\(([^)\s]+)\)/g;
		let last = 0;
		for (const match of source.matchAll(pattern)) {
			if (match.index > last) parts.push({ kind: 'text', value: source.slice(last, match.index) });
			if (match[1] !== undefined) parts.push({ kind: 'bold', value: match[1] });
			else if (match[2] !== undefined) parts.push({ kind: 'code', value: match[2] });
			else parts.push({ kind: 'link', value: match[3], href: match[4] });
			last = match.index + match[0].length;
		}
		if (last < source.length) parts.push({ kind: 'text', value: source.slice(last) });
		return parts;
	}

	let parts = $derived(parse(text));
</script>

<!-- prettier-ignore -->
{#each parts as part, i (i)}{#if part.kind === 'code'}<code class={['font-mono text-xs text-ink', part.value.length > 16 ? 'wrap-anywhere' : 'whitespace-nowrap']}>{part.value}</code>{:else if part.kind === 'bold'}<strong class="font-medium text-ink">{part.value}</strong>{:else if part.kind === 'link'}<a href={part.href} class="text-link hover:underline">{part.value}</a>{:else}{part.value}{/if}{/each}
