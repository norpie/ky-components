<script lang="ts">
	import { Tooltip } from 'bits-ui';
	import { cn } from './cn.js';
	import TooltipProvider from './TooltipProvider.svelte';
	import type { Stat } from './types.js';

	interface Props {
		/** Keyed by `label`, so each label appears once. */
		stats: Stat[];
		class?: string;
	}

	let { stats, class: className }: Props = $props();
</script>

<TooltipProvider>
	<dl class={cn('grid grid-cols-2 gap-4 md:flex md:gap-0 md:divide-x md:divide-line', className)}>
		{#each stats as stat (stat.label)}
			<div class="min-w-0 flex-1 md:px-5 md:first:pl-0">
				<dt class="flex items-center gap-1 text-2xs text-ink-muted">
					{stat.label}
					{#if stat.detail}
						<Tooltip.Root delayDuration={200}>
							<Tooltip.Trigger
								class="flex cursor-pointer items-center rounded-full text-ink-muted transition-colors hover:text-ink"
								aria-label="About {stat.label}"
							>
								<svg
									viewBox="0 0 16 16"
									class="size-3.25 shrink-0"
									fill="none"
									stroke="currentColor"
									stroke-width="1.1"
									aria-hidden="true"
								>
									<circle cx="8" cy="8" r="6.5" />
									<path d="M8 7.25V11.25" stroke-linecap="round" />
									<circle cx="8" cy="5" r="0.4" fill="currentColor" />
								</svg>
							</Tooltip.Trigger>
							<Tooltip.Portal>
								<Tooltip.Content
									side="bottom"
									sideOffset={6}
									class="z-70 max-w-72 rounded-panel border border-line-strong bg-surface-raised p-2 text-2xs text-ink shadow-panel"
								>
									{stat.detail}
								</Tooltip.Content>
							</Tooltip.Portal>
						</Tooltip.Root>
					{/if}
				</dt>
				<dd class="m-0">
					<div
						class={cn('mt-1 font-mono text-xl text-ink tabular-nums', stat.tone)}
						title={stat.exact ?? undefined}
					>
						{stat.value}
					</div>
					{#if stat.warn}
						<div class="line-clamp-2 text-2xs text-amber" title={stat.warn}>{stat.warn}</div>
					{:else if stat.note}
						<div class="line-clamp-2 text-2xs text-ink-muted" title={stat.note}>{stat.note}</div>
					{/if}
				</dd>
			</div>
		{/each}
	</dl>
</TooltipProvider>
