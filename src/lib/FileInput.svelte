<script lang="ts">
	import type { HTMLInputAttributes } from 'svelte/elements';
	import { cn } from './cn.js';
	import { fieldAria, getField, invalidLook } from './field.js';

	interface Props extends Omit<HTMLInputAttributes, 'type' | 'value' | 'files'> {
		/** The chosen files. Bind it to read them, and assign `null` to clear the choice. */
		files?: FileList | null;
	}

	let { files = $bindable(), class: className, ...rest }: Props = $props();

	const field = getField();

	let input = $state<HTMLInputElement>();

	// The browser ignores a null assigned to its own `files`.
	$effect(() => {
		if (!files && input?.files?.length) input.value = '';
	});
</script>

<!-- Overflow is hidden so the browser's button takes the control's rounded corners. -->
<input
	type="file"
	bind:this={input}
	bind:files
	class={cn(
		'h-9 w-full overflow-hidden rounded-control border border-line bg-surface-raised pr-2.25 text-sm text-ink',
		'file:mr-2.25 file:h-full file:cursor-pointer file:border-0 file:border-r file:border-line file:bg-chrome file:px-3 file:text-sm file:font-medium file:text-ink',
		'disabled:cursor-not-allowed disabled:bg-surface-strong disabled:text-ink-faint disabled:file:cursor-not-allowed disabled:file:bg-surface-strong disabled:file:text-ink-faint',
		invalidLook,
		// The browser's button covers `invalidLook`'s inset ring, so it draws its own stretch of it.
		'aria-[invalid=true]:file:shadow-[inset_1px_1px_0_var(--color-red),inset_0_-1px_0_var(--color-red)]',
		className
	)}
	{...rest}
	{...fieldAria(field, rest)}
	required={rest.required ?? field?.required}
/>
