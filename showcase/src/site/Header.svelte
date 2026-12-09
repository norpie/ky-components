<script lang="ts">
	import { MonitorIcon, MoonIcon, SunIcon } from 'phosphor-svelte';
	import { SegmentedControl, TextAction, theme, themes, type SegmentedItem } from 'ky-components';
	import { router } from '../router.svelte.js';

	let { menuOpen = $bindable(false) }: { menuOpen?: boolean } = $props();

	const items: SegmentedItem[] = [
		{ value: 'system', label: 'System', icon: MonitorIcon },
		{ value: 'dark', label: 'Dark', icon: MoonIcon },
		{ value: 'light', label: 'Light', icon: SunIcon }
	];

	let scheme = $state<string>(theme.current);

	$effect(() => {
		theme.set(scheme as (typeof themes)[number]);
	});
</script>

<header class="flex h-12 shrink-0 items-center gap-4 border-b border-line bg-chrome px-4">
	<TextAction class="md:hidden" aria-expanded={menuOpen} onclick={() => (menuOpen = !menuOpen)}>
		Pages
	</TextAction>
	<a href="/" class="text-base font-semibold text-ink">
		<span class="text-purple-ink">K/Y</span>
		Components
	</a>
	<nav class="ml-auto flex items-center gap-4">
		<a
			href="/tokens"
			class={router.path === '/tokens'
				? 'text-sm text-purple-ink'
				: 'text-sm text-ink-muted transition-colors hover:text-ink'}
		>
			Tokens
		</a>
		<SegmentedControl {items} bind:value={scheme} label="Colour scheme" />
	</nav>
</header>
