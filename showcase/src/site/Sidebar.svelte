<script lang="ts">
	import { Eyebrow, cn } from 'ky-components';
	import { docs, groups } from '../docs.js';
	import { router } from '../router.svelte.js';

	let { class: className }: { class?: string } = $props();

	const link = 'block rounded-control px-2 py-1 text-sm transition-colors';
</script>

<nav aria-label="Components" class={className}>
	<div class="flex flex-col gap-5 p-4">
		<a
			href="/"
			class={cn(
				link,
				router.path === '/' ? 'bg-purple-soft text-purple-ink' : 'text-ink-muted hover:text-ink'
			)}
		>
			Overview
		</a>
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
											? 'bg-purple-soft text-purple-ink'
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
