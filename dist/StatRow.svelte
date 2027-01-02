<script lang="ts">
	import { Tooltip } from 'bits-ui';
	import InfoIcon from 'phosphor-svelte/lib/InfoIcon';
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
	<!-- Each cell draws the line in the gap on its left, and the clip cuts off the one of the cell
	     that begins a line. -->
	<dl class={cn('flex flex-wrap gap-4 overflow-x-clip md:gap-x-10', className)}>
		{#each stats as stat (stat.label)}
			<!-- Without a `min-w-0` a cell keeps to its longest word, and wraps to the next line sooner
			     than break it. -->
			<div
				class="relative max-w-full grow basis-2/5 wrap-break-word md:basis-0 md:before:absolute md:before:inset-y-0 md:before:-left-5 md:before:w-0 md:before:border-l md:before:border-line md:last:pr-5"
			>
				<!-- The padding holds the info button's focus ring inside the clip. -->
				<dt class="flex items-center gap-1 pr-1 text-2xs text-ink-muted">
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
								class="relative flex cursor-pointer items-center rounded-full text-ink-muted transition-[color] duration-fast hover:text-ink touch:after:absolute touch:after:top-1/2 touch:after:left-1/2 touch:after:size-touch touch:after:-translate-1/2"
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
								<InfoIcon weight="light" class="size-3.25 shrink-0" aria-hidden="true" />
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
