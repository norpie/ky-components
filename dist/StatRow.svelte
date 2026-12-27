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

	/** The label of the stat whose detail is showing. */
	let opened = $state<string>();

	// bits-ui opens a tooltip on hover and focus and closes it on a press, so a tap would never
	// show one. Set while a finger or pen is down: whether its tap opens the detail or closes it.
	let tapOpens: boolean | undefined;
</script>

<TooltipProvider>
	<dl class={cn('grid grid-cols-2 gap-4 md:flex md:gap-0 md:divide-x md:divide-line', className)}>
		{#each stats as stat (stat.label)}
			<div class="min-w-0 flex-1 md:px-5 md:first:pl-0">
				<dt class="flex items-center gap-1 text-2xs text-ink-muted">
					{stat.label}
					{#if stat.detail}
						<Tooltip.Root
							delayDuration={200}
							bind:open={
								() => opened === stat.label,
								(open) => {
									if (open) opened = stat.label;
									else if (opened === stat.label) opened = undefined;
								}
							}
						>
							<Tooltip.Trigger
								class="flex cursor-pointer items-center rounded-full text-ink-muted transition-colors hover:text-ink"
								aria-label="About {stat.label}"
								onpointerdown={(event) => {
									tapOpens = event.pointerType === 'mouse' ? undefined : opened !== stat.label;
								}}
								onclick={(event) => {
									if (tapOpens === undefined) return;
									// Keeps bits-ui from closing it.
									event.preventDefault();
									opened = tapOpens ? stat.label : undefined;
									tapOpens = undefined;
								}}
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
						class={cn('mt-1 font-mono text-xl wrap-anywhere text-ink tabular-nums', stat.tone)}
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
