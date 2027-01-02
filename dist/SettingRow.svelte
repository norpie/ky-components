<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from './cn.js';
	import { setField } from './field.js';
	import SavedMark from './SavedMark.svelte';

	interface Props {
		/** What the setting is called. It names the row's control. */
		label: string;
		/** A muted line under the label. It describes the control. */
		description?: string;
		/** Why the value can't be saved, shown under the control. It marks the control invalid. */
		error?: string | null;
		/**
		 * For a control that saves at once: turning `true` shows "Saved" beside it for two seconds.
		 * Pass it from the start, as `false`, so that the region that announces it is already there.
		 */
		saved?: boolean;
		/** For a text field or a set of segments: it gets a wider place, and on a phone its own line. */
		wide?: boolean;
		/**
		 * The control: a field, a checkbox, a button, or a value as plain text, which is drawn muted.
		 * A dialog that a button opens goes beside the row, since the row names the fields inside it.
		 */
		children: Snippet;
		class?: string;
	}

	let {
		label,
		description,
		error,
		saved,
		wide = false,
		children,
		class: className
	}: Props = $props();

	const id = $props.id();
	const labelId = `${id}-label`;
	const descriptionId = `${id}-description`;
	const errorId = `${id}-error`;

	setField({
		get label() {
			return label;
		},
		get labelledby() {
			return labelId;
		},
		get describedby() {
			return (
				[description && descriptionId, error && errorId].filter(Boolean).join(' ') || undefined
			);
		},
		get invalid() {
			return error ? true : undefined;
		},
		get required() {
			return undefined;
		}
	});

	// What a `<label for>` can point at and a click on it may focus or toggle. Buttons are left out, so
	// that a click on the text never presses one.
	const fields =
		'input:not([type=hidden], [aria-hidden=true]), textarea, select, [role=switch], [role=checkbox], [role=combobox]';

	let controlId = $state<string>();
	// A set of segments or radios takes the row's label as its own name, so the row is no group as well.
	let group = $state.raw<HTMLElement | null>(null);

	// `Input` and `Textarea` take no name from a field, so the row finds the control and labels it.
	function findControl(box: HTMLElement) {
		function find() {
			const found = box.querySelector<HTMLElement>(fields);
			if (found && !found.id) found.id = `${id}-control`;
			controlId = found?.id;
			group = found ? null : box.querySelector<HTMLElement>(`[aria-labelledby~="${labelId}"]`);
		}
		const observer = new MutationObserver(find);
		observer.observe(box, { childList: true, subtree: true });
		find();
		return () => observer.disconnect();
	}

	// As a click on a native label does, but without choosing anything.
	function focusGroupOnClick(text: HTMLElement) {
		const focus = () => {
			const stop = group?.querySelector<HTMLElement>('[tabindex="0"]');
			stop?.focus({ focusVisible: true } as FocusOptions);
		};
		text.addEventListener('click', focus);
		return () => text.removeEventListener('click', focus);
	}
</script>

<div
	data-setting-row
	role={controlId || group ? undefined : 'group'}
	aria-labelledby={controlId || group ? undefined : labelId}
	class={cn('@container min-w-0 border-t border-line', className)}
>
	<div
		class={cn(
			'flex min-h-15 gap-x-6 gap-y-2 py-2.5',
			wide
				? 'flex-col justify-center @md:flex-row @md:items-center @md:justify-between'
				: 'flex-wrap items-center'
		)}
	>
		<div class={cn('min-w-0', wide ? '@md:flex-1' : 'flex-[1_1_9rem]')}>
			<svelte:element
				this={controlId ? 'label' : 'p'}
				id={labelId}
				for={controlId}
				{@attach focusGroupOnClick}
				class="block text-sm wrap-anywhere text-ink"
			>
				{label}
			</svelte:element>
			{#if description}
				<p id={descriptionId} class="text-xs wrap-anywhere text-ink-muted">{description}</p>
			{/if}
		</div>
		<!-- A field reached by Tab is scrolled clear of a save bar. -->
		<div
			{@attach findControl}
			class={cn(
				'min-w-0 text-sm wrap-anywhere text-ink-muted **:scroll-mb-[calc(var(--bottom-bar-height,0px)+1rem)]',
				wide ? '@md:w-64 @md:min-w-fit @md:shrink-0' : 'ml-auto max-w-full'
			)}
		>
			<div
				class={cn(
					'relative flex items-center justify-end',
					wide && '@max-md:[&>:not([role=status])]:w-full @max-md:[&>[role=group]>button]:flex-1'
				)}
			>
				{#if saved !== undefined}
					<!-- Out of the flow, so that nothing moves when it shows. Over a control that fills the
					     row, it stands above its right end. -->
					<SavedMark
						{saved}
						class={cn(
							'absolute right-full mr-3 whitespace-nowrap',
							wide && '@max-md:right-0 @max-md:bottom-full @max-md:mr-0 @max-md:mb-1'
						)}
					/>
				{/if}
				{@render children()}
			</div>
			<!-- Of the width of the control above, so that a long message doesn't widen a text field's
			     place. -->
			<div aria-live="polite" class={cn(wide ? 'contain-inline-size' : 'max-w-64')}>
				{#if error}
					<p id={errorId} class="mt-1.5 text-xs wrap-anywhere text-red">{error}</p>
				{/if}
			</div>
		</div>
	</div>
</div>
