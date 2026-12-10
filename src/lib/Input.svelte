<script lang="ts">
	import type { HTMLInputAttributes } from 'svelte/elements';
	import { cn } from './cn.js';
	import { fieldAria, getField, invalidLook } from './field.js';

	interface Props extends HTMLInputAttributes {
		value?: string;
	}

	let { value = $bindable(), class: className, ...rest }: Props = $props();

	const field = getField();

	let input: HTMLInputElement | undefined;
	let typed: { text: string; number: number | null } | undefined;

	// Svelte reads a number, or null, from a `number` or `range` input, and `value` is a string.
	// It also compares what it wrote with what it reads back and rewrites the input when they
	// differ, which would lose a half-typed "1.0", so it gets its own number back.
	function read() {
		return typed && typed.text === value ? typed.number : (value ?? '');
	}

	function write(next: string | number | null) {
		if (typeof next === 'string') {
			typed = undefined;
			value = next;
			return;
		}
		let text = '';
		if (next !== null) text = input && Number(input.value) === next ? input.value : String(next);
		typed = { text, number: next };
		value = text;
	}
</script>

<input
	bind:this={input}
	bind:value={read, write}
	class={cn(
		'h-9 w-full rounded-control border border-line bg-surface-raised px-2.25 text-sm text-ink tabular-nums placeholder:text-ink-muted',
		'read-only:not-disabled:border-dashed read-only:not-disabled:bg-chrome disabled:cursor-not-allowed disabled:bg-surface-strong disabled:text-ink-faint',
		invalidLook,
		className
	)}
	{...rest}
	{...fieldAria(field, rest)}
	required={rest.required ?? field?.required}
/>
