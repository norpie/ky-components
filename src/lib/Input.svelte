<script lang="ts">
	import type { HTMLInputAttributes } from 'svelte/elements';
	import { cn } from './cn.js';
	import { fieldAria, getField, invalidLook } from './field.js';

	interface Props extends HTMLInputAttributes {
		value?: string;
	}

	let { value = $bindable(), class: className, ...rest }: Props = $props();

	const field = getField();
</script>

<input
	bind:value={() => value ?? '', (next) => (value = next)}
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
