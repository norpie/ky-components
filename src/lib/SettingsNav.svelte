<script lang="ts">
	import CaretRightIcon from 'phosphor-svelte/lib/CaretRightIcon';
	import { cn } from './cn.js';
	import type { SettingsGroup } from './types.js';

	interface Props {
		groups: SettingsGroup[];
		/** Accessible name of the navigation. */
		label?: string;
		class?: string;
	}

	let { groups, label = 'Settings', class: className }: Props = $props();

	const id = $props.id();

	let nav = $state<HTMLElement>();
	let width = $state(0);
	let asList = $state(false);

	// In the list no link is the current page, since the list is what shows. Only the list has carets.
	$effect(() => {
		void width;
		asList = !!nav?.querySelector('[data-caret]')?.getClientRects().length;
	});
</script>

<nav
	bind:this={nav}
	bind:clientWidth={width}
	aria-label={label}
	class={cn('@container min-w-0', className)}
>
	<div class="flex flex-col gap-6">
		{#each groups as group, index (index)}
			<div>
				{#if group.label}
					<p
						id="{id}-{index}"
						class="mb-1 px-3 text-xs font-medium wrap-anywhere text-ink-muted @2xs:px-4"
					>
						{group.label}
					</p>
				{/if}
				<ul aria-labelledby={group.label ? `${id}-${index}` : undefined}>
					{#each group.links as link, at (at)}
						{@const Icon = link.icon}
						<li>
							<a
								href={link.href}
								aria-current={link.active && !asList ? 'page' : undefined}
								class={cn(
									'flex min-h-8 min-w-0 items-center gap-3 rounded-control px-3 py-1 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus touch:min-h-touch',
									'@2xs:min-h-[52px] @2xs:gap-4 @2xs:rounded-none @2xs:px-4 @2xs:text-base @2xs:focus-visible:-outline-offset-2 touch:@2xs:min-h-[52px]',
									link.active
										? 'bg-accent-soft font-medium text-accent-ink @2xs:bg-transparent @2xs:font-normal @2xs:text-ink'
										: 'text-ink-muted hover:bg-surface-hover hover:text-ink active:bg-surface-active @2xs:text-ink'
								)}
							>
								{#if Icon}
									<span class="flex shrink-0 *:size-[18px] @2xs:*:size-[23px]" aria-hidden="true">
										<Icon weight="light" />
									</span>
								{/if}
								<span class="min-w-0 flex-1 wrap-anywhere">{link.label}</span>
								{#if link.count}
									<span
										class={cn(
											'shrink-0 text-xs font-normal tabular-nums',
											link.countTone === 'attention' ? 'text-amber' : 'text-ink-muted'
										)}
									>
										{link.count}
									</span>
								{/if}
								<span
									data-caret
									class="hidden shrink-0 text-ink-muted @2xs:flex"
									aria-hidden="true"
								>
									<CaretRightIcon size={16} weight="light" />
								</span>
							</a>
						</li>
					{/each}
				</ul>
			</div>
		{/each}
	</div>
</nav>
