<script lang="ts">
	import ArrowDownIcon from 'phosphor-svelte/lib/ArrowDownIcon';
	import { untrack, type Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../cn.js';
	import { isTextField, keepPlace, type Place } from './place.js';
	import { provideSelection } from './selection.js';
	import type { ChatPosition } from './types.js';

	interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
		/** The accessible name of the log. */
		label?: string;
		/**
		 * The rows, which must be its direct children. Each that has an `id` can be gone to, and holds
		 * the reader's place. Another chat needs another list: wrap it in `{#key chat.id}`. A row out of
		 * view isn't drawn, which also cuts what hangs out of one in view: give a row that has such a
		 * thing `class="[content-visibility:visible]"`.
		 */
		children: Snippet;
		/**
		 * The window scrolls, and the list is as tall as its rows. Not for a list in `AppShell`, whose
		 * main area scrolls: give it that area's height, and it scrolls by itself.
		 */
		page?: boolean;
		/** Keeps a reader who is at the end there as the list grows. */
		follow?: boolean;
		/** The id of the message selected on a touch screen. */
		selected?: string;
		atEnd?: boolean;
		/**
		 * Asks for older messages, as the reader nears the top. With a promise it isn't asked again until
		 * that settles: then at once if no older row came, a little later each time, and after a
		 * rejection when the reader next scrolls there. Leave it out once there are none left.
		 */
		onolder?: () => void | Promise<unknown>;
		/**
		 * Read out when it changes. The list itself is silent, or a growing reply would be read again
		 * with each word: say here that a reply has begun, and then its text once it is done.
		 */
		announcement?: string;
		/** The name of the button that goes to the end. */
		endLabel?: string;
		/** Written on that button once there is something new below. */
		newLabel?: string;
		endButton?: boolean;
		class?: string;
		contentClass?: string;
		endClass?: string;
	}

	let {
		label = 'Messages',
		children,
		page = false,
		follow = true,
		selected = $bindable(),
		atEnd = $bindable(),
		onolder,
		announcement,
		endLabel = 'To the end',
		newLabel = 'New below',
		endButton = true,
		class: className,
		contentClass,
		endClass,
		...rest
	}: Props = $props();

	let scroller = $state<HTMLElement>();
	let content = $state<HTMLElement>();
	let fresh = $state(false);
	let kept: Place | undefined;

	provideSelection({
		get selected() {
			return selected;
		},
		select: (id) => (selected = id)
	});

	$effect(() => {
		if (!scroller || !content) return;
		const options = {
			content,
			scroller: page ? undefined : scroller,
			follow: () => follow,
			onchange: (state: { atEnd: boolean; fresh: boolean }) => {
				atEnd = state.atEnd;
				fresh = state.fresh;
			},
			onolder: () => onolder
		};
		// What it reads while starting must not start it over.
		const place = untrack(() => keepPlace(options));
		kept = place;
		return () => {
			place.destroy();
			kept = undefined;
		};
	});

	/**
	 * Goes to the end, and follows it again. Call it when the reader sends something, right after
	 * adding the row: the list goes on to the new end once that is drawn. With `follow={false}` it
	 * goes to the end as it is then: call it after a `tick()`, and a last row that turns out higher
	 * once it is in view still ends below.
	 */
	export function toEnd() {
		kept?.toEnd();
	}

	/** Goes to the row with this id and marks it for a moment. False if it isn't there. */
	export function toMessage(id: string, options: { align?: 'start' | 'center' } = {}): boolean {
		return kept?.toMessage(id, options) ?? false;
	}

	/** Where the reader is, for `restore`. */
	export function position(): ChatPosition | undefined {
		return kept?.position();
	}

	/** Goes back to a `position`. False if its row isn't there. */
	export function restore(position: ChatPosition): boolean {
		return kept?.restore(position) ?? false;
	}

	// A press would take the focus from the box being written in, and close a phone's keyboard.
	function stayInField(event: MouseEvent) {
		if (isTextField(document.activeElement)) event.preventDefault();
	}

	function press() {
		toEnd();
		// The button leaves, and the focus would go with it. Someone writing keeps the box they write in.
		if (!isTextField(document.activeElement)) scroller?.focus({ preventScroll: true });
	}
</script>

<div {...rest} class={cn('relative flex min-h-0 flex-col', className)}>
	<!-- A box that scrolls takes the keyboard's focus. On a page it only takes it from the button. -->
	<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
	<div
		bind:this={scroller}
		role="log"
		aria-live="off"
		aria-label={label}
		tabindex={page ? -1 : 0}
		class={cn(
			'[overflow-anchor:none]',
			!page && 'min-h-0 flex-1 overflow-y-auto overscroll-contain -outline-offset-2'
		)}
	>
		<div
			bind:this={content}
			class={cn(
				'mx-auto w-full max-w-chat px-(--chat-inset) py-3 [--chat-inset:--spacing(4)] [overflow-anchor:none]',
				'[:where(&>*)]:[contain-intrinsic-size:auto_6rem] [:where(&>*)]:[content-visibility:auto]',
				contentClass
			)}
		>
			{@render children()}
		</div>
	</div>
	<div role="status" class="sr-only top-0 left-0">{announcement}</div>
	{#if endButton && atEnd === false}
		<div
			class={cn(
				'pointer-events-none flex justify-center',
				page
					? 'sticky bottom-[calc(var(--bottom-bar-height,0px)+--spacing(3))] z-10 h-0 items-end'
					: 'absolute inset-x-0 bottom-3'
			)}
		>
			<button
				type="button"
				aria-label={fresh ? undefined : endLabel}
				title={fresh ? undefined : endLabel}
				class={cn(
					'pointer-events-auto flex h-[max(--spacing(8.25),var(--touch-size,0px))] min-w-[max(--spacing(8.25),var(--touch-size,0px))] items-center justify-center gap-1.5 rounded-full border border-line bg-surface-raised text-sm font-medium text-ink shadow-panel transition-[opacity,background-color] duration-fast hover:bg-surface-hover active:bg-surface-active starting:opacity-0',
					fresh && 'px-3.5',
					endClass
				)}
				onmousedown={stayInField}
				onclick={press}
			>
				<ArrowDownIcon size={16} weight="light" aria-hidden="true" />
				{#if fresh}{newLabel}{/if}
			</button>
		</div>
	{/if}
</div>
