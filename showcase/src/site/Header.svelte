<script lang="ts">
	import { MonitorIcon, MoonIcon, SunIcon } from 'phosphor-svelte';
	import {
		SegmentedControl,
		TextAction,
		theme,
		type SegmentedItem,
		type Theme
	} from 'ky-components';
	import { router } from '../router.svelte.js';

	let { menuOpen = $bindable(false) }: { menuOpen?: boolean } = $props();

	const items: SegmentedItem[] = [
		{ value: 'system', label: 'System', icon: MonitorIcon },
		{ value: 'dark', label: 'Dark', icon: MoonIcon },
		{ value: 'light', label: 'Light', icon: SunIcon }
	];
</script>

<header
	class="flex h-12 shrink-0 items-center gap-4 border-b border-line bg-chrome px-4 max-[20rem]:gap-2 max-[20rem]:px-3"
>
	<TextAction class="md:hidden" aria-expanded={menuOpen} onclick={() => (menuOpen = !menuOpen)}>
		Pages
	</TextAction>
	<a href="/" class="text-base font-semibold whitespace-nowrap text-ink max-[20rem]:hidden">
		<span class="text-accent-ink">K/Y</span>
		<span class="max-md:sr-only max-md:top-0 max-md:left-0">Components</span>
	</a>
	<nav class="ml-auto flex items-center gap-4 max-[20rem]:gap-2">
		<a
			href="/tokens"
			class={router.path === '/tokens'
				? 'text-sm text-accent-ink'
				: 'text-sm text-ink-muted transition-colors hover:text-ink'}
		>
			Tokens
		</a>
		<SegmentedControl
			{items}
			bind:value={() => theme.current, (next) => theme.set(next as Theme)}
			label="Colour scheme"
		/>
	</nav>
</header>
