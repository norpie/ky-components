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

<header class="flex h-12 shrink-0 items-center gap-4 border-b border-line bg-chrome px-4">
	<TextAction class="md:hidden" aria-expanded={menuOpen} onclick={() => (menuOpen = !menuOpen)}>
		Pages
	</TextAction>
	<a href="/" class="text-base font-semibold text-ink">
		<span class="text-accent-ink">K/Y</span>
		<span class="max-md:sr-only">Components</span>
	</a>
	<nav class="ml-auto flex items-center gap-4">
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
