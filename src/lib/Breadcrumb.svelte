<script lang="ts">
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
						<svg
							viewBox="0 0 12 12"
							class="hidden size-2.75 shrink-0 stroke-ink-muted sm:block"
							fill="none"
							stroke-width="1.4"
							aria-hidden="true"
						>
							<path d="M4.5 3 7.5 6 4.5 9" />
						</svg>
					{/if}
					{#if last}
						<span class="truncate text-ink" aria-current="page">{crumb.label}</span>
					{:else if crumb.href}
						<a
							class="truncate rounded-control text-ink-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple"
							href={crumb.href}
						>
							{crumb.label}
						</a>
					{:else}
						<span class="truncate text-ink-muted">{crumb.label}</span>
					{/if}
				</li>
			{/each}
		</ol>
	</nav>
{/if}
