<script lang="ts">
	import { Eyebrow, SegmentedControl, cn, type SegmentedItem } from 'ky-components';
	import { docs, groups } from '../docs.js';
	import { libraryTheme, type LibraryTheme } from '../libraryTheme.svelte.js';
	import { router } from '../router.svelte.js';

	let { class: className }: { class?: string } = $props();

	const link = 'block rounded-control px-2 py-1 text-sm transition-colors';

	const pages = [
		{ href: '/', label: 'Overview' },
		{ href: '/guide', label: 'Composing pages' }
	];

	const themes: SegmentedItem[] = [
		{ value: 'ky', label: 'K/Y' },
		{ value: 'neutral', label: 'Neutral' }
	];
</script>

<nav aria-label="Components" class={className}>
	<div data-theme-picker class="px-4 pt-4">
		<SegmentedControl
			items={themes}
			bind:value={() => libraryTheme.current, (next) => libraryTheme.set(next as LibraryTheme)}
			label="Library theme"
		/>
	</div>
	<div class="flex flex-col gap-5 p-4">
		<ul>
			{#each pages as { href, label } (href)}
				<li>
					<a
						{href}
						aria-current={router.path === href ? 'page' : undefined}
						class={cn(
							link,
							router.path === href
								? 'bg-accent-soft text-accent-ink'
								: 'text-ink-muted hover:text-ink'
						)}
					>
						{label}
					</a>
				</li>
			{/each}
		</ul>
		{#each groups as group (group)}
			{@const items = docs.filter((doc) => doc.group === group)}
			{#if items.length > 0}
				<div>
					<Eyebrow class="px-2 pb-1">{group}</Eyebrow>
					<ul>
						{#each items as doc (doc.slug)}
							{@const href = `/components/${doc.slug}`}
							<li>
								<a
									{href}
									aria-current={router.path === href ? 'page' : undefined}
									class={cn(
										link,
										router.path === href
											? 'bg-accent-soft text-accent-ink'
											: 'text-ink-muted hover:text-ink'
									)}
								>
									{doc.name}
								</a>
							</li>
						{/each}
					</ul>
				</div>
			{/if}
		{/each}
	</div>
</nav>
