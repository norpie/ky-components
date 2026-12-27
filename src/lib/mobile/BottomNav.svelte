<script lang="ts">
	import { trackBottomBar } from '../bottomBar.js';
	import { cn } from '../cn.js';
	import { keyboardUp } from './keyboardUp.js';
	import type { BottomNavItem } from './types.js';

	interface Props {
		/** The destinations, two to five. */
		items: BottomNavItem[];
		/** Names the navigation for a screen reader. */
		label?: string;
		/** On the `nav`. It is hidden from `md` up, which `md:block` undoes. */
		class?: string;
	}

	let { items, label = 'Main', class: className }: Props = $props();

	const tones = {
		neutral: 'bg-ink-muted text-canvas',
		attention: 'bg-amber-fill text-on-fill'
	};

	// Keeps a count or dot and its ring inside the bar's top line in every form.
	const markTop = 'top-[-0.125rem] short:top-0 short:@min-[30rem]:top-[-0.125rem]';

	let up = $state(false);

	$effect(() => keyboardUp((now) => (up = now)));

	function name({ label, count, countLabel, dot }: BottomNavItem): string | undefined {
		const extra = count ? [count, countLabel].filter(Boolean).join(' ') : dot;
		return extra ? `${label}, ${extra}` : undefined;
	}
</script>

<nav
	aria-label={label}
	{@attach trackBottomBar}
	class={cn(
		'sticky bottom-0 z-5 shrink-0 border-t border-line bg-chrome pr-safe-right pb-safe-bottom pl-safe-left md:hidden',
		// For a page that scrolls as a whole, whose fields would otherwise be left under the bar by Tab.
		'[:root:has(&)]:scroll-pb-[calc(var(--bottom-bar-height,0px)+1rem)]',
		className,
		// A `SaveBar` lies over it there, and its links would still take the focus.
		'max-md:[:root:has([data-save-bar])_&]:hidden',
		up && 'hidden!'
	)}
>
	<ul class="@container flex">
		{#each items as item, index (index)}
			{@const Icon = item.icon}
			{@const tone = tones[item.countTone ?? 'neutral']}
			<li class="flex min-w-0 flex-1">
				<a
					href={item.href}
					aria-current={item.active ? 'page' : undefined}
					aria-label={name(item)}
					onclick={item.onclick}
					class={cn(
						'flex h-[3.5rem] min-w-0 flex-1 flex-col items-center justify-center -outline-offset-2 short:h-touch short:@min-[30rem]:flex-row short:@min-[30rem]:gap-1',
						item.active
							? 'text-accent-ink'
							: 'text-ink-muted hover:bg-surface-hover active:bg-surface-active'
					)}
				>
					<span
						class={cn(
							'relative flex h-[1.875rem] w-[3.5rem] shrink-0 items-center justify-center rounded-control',
							'short:h-[1.5rem] short:@min-[30rem]:h-[1.875rem] short:@min-[30rem]:w-[2rem]',
							(item.count ?? 0) > 9 && 'short:@min-[30rem]:mr-3',
							item.active && 'bg-accent-soft'
						)}
					>
						<Icon size="1.5rem" weight={item.active ? 'fill' : 'light'} />
						{#if item.count}
							<span
								class={cn(
									'absolute left-[calc(50%+0.1875rem)] flex h-[1.125rem] min-w-[1.125rem] items-center justify-center rounded-full px-1 text-2xs leading-none tabular-nums ring-2 ring-chrome',
									markTop,
									tone
								)}
							>
								{item.count > 99 ? '99+' : item.count}
							</span>
						{:else if item.dot}
							<span
								class={cn(
									'absolute left-[calc(50%+0.5rem)] size-[0.5rem] rounded-full ring-2 ring-chrome',
									markTop,
									tone
								)}
							></span>
						{/if}
					</span>
					<span
						class={cn('max-w-full min-w-0 truncate px-1 text-2xs', item.active && 'font-medium')}
					>
						{item.label}
					</span>
				</a>
			</li>
		{/each}
	</ul>
</nav>
