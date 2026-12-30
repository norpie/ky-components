<script lang="ts">
	import type { Component } from 'svelte';
	import MenuRadioGroup from './MenuRadioGroup.svelte';
	import MenuRadioItem from './MenuRadioItem.svelte';
	import { theme, themes, type Theme } from './theme.svelte.js';
	import type { IconProps } from './types.js';

	interface Props {
		/** The group's heading. An empty string draws none. */
		label?: string;
		/** Drawn before each choice's name. The package has no icons of its own. */
		icons?: Partial<Record<Theme, Component<IconProps>>>;
		class?: string;
	}

	let { label = 'Theme', icons, class: className }: Props = $props();

	const names: Record<Theme, string> = { system: 'System', dark: 'Dark', light: 'Light' };
</script>

<MenuRadioGroup
	bind:value={() => theme.current, (next) => theme.set(next as Theme)}
	{label}
	class={className}
>
	{#each themes as choice (choice)}
		{@const Icon = icons?.[choice]}
		<MenuRadioItem value={choice}>
			<span class="flex min-w-0 items-center gap-3 in-data-sheet:gap-4">
				{#if Icon}
					<span class="shrink-0" aria-hidden="true">
						<Icon size="1.15em" weight="light" />
					</span>
				{/if}
				<span class="min-w-0">{names[choice]}</span>
			</span>
		</MenuRadioItem>
	{/each}
</MenuRadioGroup>
