<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from './cn.js';
	import { setField } from './field.js';

	interface Props {
		label: string;
		/** Unit or denomination, shown under the label: "$ / unit", "kg". */
		hint?: string;
		/** A message shown under the control, for example a validation error. It marks the control invalid and describes it. */
		error?: string | null;
		/** Shows a required mark after the label and marks the control required. */
		required?: boolean;
		/** Hides the label visually. It still names the control. The required mark is hidden with it. */
		hideLabel?: boolean;
		children: Snippet;
		class?: string;
	}

	let {
		label,
		hint,
		error,
		required = false,
		hideLabel = false,
		children,
		class: className
	}: Props = $props();

	const id = $props.id();
	const labelId = `${id}-label`;
	const hintId = `${id}-hint`;
	const errorId = `${id}-error`;

	setField({
		get label() {
			return label;
		},
		get labelledby() {
			return hint ? `${labelId} ${hintId}` : labelId;
		},
		get describedby() {
			return error ? errorId : undefined;
		},
		get invalid() {
			return error ? true : undefined;
		},
		get required() {
			return required ? true : undefined;
		}
	});
</script>

<!-- The control is wrapped rather than paired by id: implicit association cannot go stale
     when a screen copies a field and forgets to change the id. The message sits outside the
     label so it stays out of the control's name. -->
<div class={cn('relative grid min-w-0 gap-1.5 text-sm text-ink', className)}>
	<label class="contents">
		<span
			id={labelId}
			class={hideLabel ? 'sr-only top-0 left-0' : 'min-w-0 font-medium wrap-anywhere'}
		>
			{label}{#if required}<span aria-hidden="true" class="text-red">&nbsp;*</span>{/if}
		</span>
		{#if hint}
			<span id={hintId} class="min-w-0 text-xs font-normal wrap-anywhere text-ink-muted">
				{hint}
			</span>
		{/if}
		{@render children()}
	</label>
	<div aria-live="polite" class="contents">
		{#if error}<p id={errorId} class="min-w-0 text-xs wrap-anywhere text-red">{error}</p>{/if}
	</div>
</div>
