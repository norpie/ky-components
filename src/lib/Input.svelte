<script lang="ts">
	import type { HTMLInputAttributes } from 'svelte/elements';
	import { cn } from './cn.js';
	import { fieldAria, getField, invalidLook, textLook, textSizes } from './field.js';

	interface Props extends Omit<HTMLInputAttributes, 'size'> {
		value?: string;
		/** A number is the native attribute, a width in characters. */
		size?: 'sm' | 'md' | number;
	}

	let { value = $bindable(), size = 'md', class: className, ...rest }: Props = $props();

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
		textLook,
		size === 'sm' ? [textSizes.sm, 'px-2'] : [textSizes.md, 'px-2.25'],
		'w-full tabular-nums placeholder:text-ink-muted',
		'read-only:not-disabled:border-dashed read-only:not-disabled:bg-chrome',
		invalidLook,
		className
	)}
	{...rest}
	size={typeof size === 'number' ? size : undefined}
	{...fieldAria(field, rest)}
	required={rest.required ?? field?.required}
/>
