<script lang="ts">
	import type { HTMLInputAttributes } from 'svelte/elements';
	import { cn } from './cn.js';
	import { fieldAria, getField, invalidLook, textLook, textSizes } from './field.js';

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
		textLook,
		textSizes.md,
		'w-full overflow-hidden pr-2.25',
		'file:mr-2.25 file:h-full file:cursor-pointer file:border-0 file:border-r file:border-line file:bg-chrome file:px-3 file:text-sm file:font-medium file:text-ink',
		'file:transition-[background-color] file:duration-fast',
		// A press anywhere on the input opens the dialog, so all of it lights the button.
		'enabled:hover:file:bg-surface-hover enabled:active:file:bg-surface-active',
		'disabled:file:cursor-not-allowed disabled:file:bg-disabled disabled:file:text-ink-faint',
		invalidLook,
		// The browser's button covers `invalidLook`'s inset ring, so it draws its own stretch of it.
		'aria-[invalid=true]:file:shadow-[inset_1px_1px_0_var(--color-red),inset_0_-1px_0_var(--color-red)]',
		className
	)}
	{...rest}
	{...fieldAria(field, rest)}
	required={rest.required ?? field?.required}
/>
