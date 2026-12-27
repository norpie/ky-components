<script lang="ts">
	import CaretRightIcon from 'phosphor-svelte/lib/CaretRightIcon';
	import { cn } from './cn.js';
	import type { Crumb } from './types.js';

	interface Props {
		/** From the root down; the last is the current page. */
		crumbs: Crumb[];
		class?: string;
	}

	let { crumbs, class: className }: Props = $props();
</script>

{#if crumbs.length > 0}
	<nav aria-label="Breadcrumb" class={cn('min-w-0 text-sm', className)}>
		<ol class="flex min-w-0 items-center gap-1.5">
			{#each crumbs as crumb, index (index)}
				{@const last = index === crumbs.length - 1}
				<!-- Below sm only the current page shows, so a top bar keeps room for its actions. -->
				<li class={cn('flex min-w-0 items-center gap-1.5', !last && 'hidden sm:flex')}>
					{#if index > 0}
						<span class="hidden shrink-0 text-ink-muted sm:flex" aria-hidden="true">
							<CaretRightIcon size="0.875em" weight="light" />
						</span>
					{/if}
					{#if last}
						<span class="truncate text-ink" aria-current="page">{crumb.label}</span>
					{:else if crumb.href}
						<a
							class="flex min-w-0 items-center rounded-control text-ink-muted transition-[color] hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus touch:min-h-touch"
							href={crumb.href}
						>
							<span class="truncate">{crumb.label}</span>
						</a>
					{:else}
						<span class="truncate text-ink-muted">{crumb.label}</span>
					{/if}
				</li>
			{/each}
		</ol>
	</nav>
{/if}
