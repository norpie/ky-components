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

	const counts = {
		neutral: 'bg-surface-strong text-ink',
		attention: 'bg-amber-fill text-on-fill',
		critical: 'bg-red-fill text-on-fill'
	};
	const dots = { neutral: 'bg-ink', attention: 'bg-amber', critical: 'bg-red' };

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
			{@const tone = item.countTone ?? 'neutral'}
			<li class="flex min-w-0 flex-1">
				<a
					href={item.href}
					aria-current={item.active ? 'page' : undefined}
					aria-label={name(item)}
					onclick={item.onclick}
					class={cn(
						'relative flex h-[3.5rem] min-w-0 flex-1 flex-col items-center justify-center gap-0.5 -outline-offset-2 short:h-touch short:gap-0 short:@min-[30rem]:flex-row short:@min-[30rem]:gap-1',
						// The line lies on the bar's own top line.
						item.active
							? "text-accent-ink before:absolute before:-top-px before:left-1/2 before:h-0.5 before:w-10 before:-translate-x-1/2 before:bg-accent-ink before:content-['']"
							: 'text-ink-muted hover:text-ink active:text-ink'
					)}
				>
					<span
						class={cn(
							'relative flex size-[1.5rem] shrink-0 items-center justify-center',
							(item.count ?? 0) > 9 && 'short:@min-[30rem]:mr-3'
						)}
					>
						<Icon size="1.5rem" weight={item.active ? 'fill' : 'light'} />
						{#if item.count}
							<span
								class={cn(
									// Over the icon's top corner, with a gap of the bar's colour around it.
									'absolute top-[-0.25rem] left-[0.875rem] flex h-[1rem] min-w-[1rem] items-center justify-center rounded-[calc(var(--radius-control)-2px)] px-[0.1875rem] text-2xs leading-none font-medium tabular-nums ring-2 ring-chrome short:top-[-0.0625rem] short:@min-[30rem]:top-[-0.25rem]',
									counts[tone]
								)}
							>
								{item.count > 99 ? '99+' : item.count}
							</span>
						{:else if item.dot}
							<span
								class={cn(
									'absolute top-0 right-[-0.125rem] size-[0.5rem] rounded-full ring-2 ring-chrome',
									dots[tone]
								)}
							></span>
						{/if}
					</span>
					<span class="max-w-full min-w-0 truncate px-1 text-2xs">
						{item.label}
					</span>
				</a>
			</li>
		{/each}
	</ul>
</nav>
