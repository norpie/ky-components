<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from './cn.js';
	import {
		isPassedOn,
		linkedRow,
		pressRow,
		ringRow,
		rowClass,
		trackPress,
		unringRow
	} from './row.js';

	interface Props extends HTMLAttributes<HTMLTableRowElement> {
		/** The cells. */
		children?: Snippet;
		/** Tinted until it is unset, and marked with `data-selected`. */
		selected?: boolean;
		/**
		 * The row that a link led to. When it turns true, or is at mount, the row is scrolled to the
		 * middle, takes the focus and is tinted for three seconds.
		 */
		linked?: boolean;
		/**
		 * A press anywhere in the row, but on a control or selected text, presses its first link, with
		 * the modifier keys held. The focus ring of that link goes round the row.
		 */
		pressable?: boolean;
	}

	let {
		children,
		selected = false,
		linked = false,
		pressable = false,
		tabindex,
		onclick,
		onfocusin,
		onfocusout,
		class: className,
		...rest
	}: Props = $props();

	// Kept once it was linked: taking `tabindex` away from a focused row would drop its focus.
	let wasLinked = false;
	const focusable = $derived.by(() => {
		if (linked) wasLinked = true;
		return wasLinked;
	});

	type RowEvent<E> = E & { currentTarget: EventTarget & HTMLTableRowElement };

	function click(event: RowEvent<MouseEvent>) {
		if (isPassedOn(event)) return;
		onclick?.(event);
		if (pressable) pressRow(event);
	}
</script>

<tr
	{...rest}
	tabindex={tabindex ?? (focusable ? -1 : undefined)}
	data-selected={selected || undefined}
	class={cn(rowClass({ selected, pressable, hover: true }), className)}
	onclick={click}
	onfocusin={(event) => {
		if (pressable) ringRow(event);
		onfocusin?.(event);
	}}
	onfocusout={(event) => {
		unringRow(event);
		onfocusout?.(event);
	}}
	{@attach linkedRow(linked)}
	{@attach trackPress}
>
	{@render children?.()}
</tr>
