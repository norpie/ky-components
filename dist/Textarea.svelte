<script lang="ts">
	import type { HTMLTextareaAttributes } from 'svelte/elements';
	import { cn } from './cn.js';
	import { fieldAria, getField, invalidLook, textLook } from './field.js';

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
		textLook,
		'min-h-[max(--spacing(9),var(--touch-size,0px))] text-[length:var(--touch-text,var(--text-sm))] leading-[var(--text-sm--line-height)]',
		'w-full resize-y px-2.25 py-1.5 tabular-nums placeholder:text-ink-muted',
		'read-only:not-disabled:border-dashed read-only:not-disabled:bg-chrome',
		invalidLook,
		className
	)}
	{...rest}
	{...fieldAria(field, rest)}
	required={rest.required ?? field?.required}></textarea>
