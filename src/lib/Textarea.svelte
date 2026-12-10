<script lang="ts">
	import type { HTMLTextareaAttributes } from 'svelte/elements';
	import { cn } from './cn.js';
	import { fieldAria, getField, invalidLook } from './field.js';

	interface Props extends HTMLTextareaAttributes {
		value?: string;
	}

	let { value = $bindable(), rows = 3, class: className, ...rest }: Props = $props();

	const field = getField();
</script>

<textarea
	bind:value={() => value ?? '', (next) => (value = next)}
	{rows}
	class={cn(
		'min-h-9 w-full resize-y rounded-control border border-line bg-surface-raised px-2.25 py-1.5 text-sm text-ink tabular-nums placeholder:text-ink-muted',
		'read-only:not-disabled:border-dashed read-only:not-disabled:bg-chrome disabled:cursor-not-allowed disabled:bg-surface-strong disabled:text-ink-faint',
		invalidLook,
		className
	)}
	{...rest}
	{...fieldAria(field, rest)}
	required={rest.required ?? field?.required}></textarea>
