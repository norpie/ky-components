<script lang="ts">
	import { Tabs } from 'bits-ui';
	import type { Snippet } from 'svelte';

	interface Props {
		/** Matches the TabItem this panel belongs to. */
		value: string;
		children: Snippet;
		class?: string;
	}

	let { value, children, class: className }: Props = $props();
</script>

<Tabs.Content {value} class={className}>
	{@render children()}
</Tabs.Content>
