<script lang="ts">
	import CheckCircleIcon from 'phosphor-svelte/lib/CheckCircleIcon';
	import InfoIcon from 'phosphor-svelte/lib/InfoIcon';
	import WarningIcon from 'phosphor-svelte/lib/WarningIcon';
	import WarningOctagonIcon from 'phosphor-svelte/lib/WarningOctagonIcon';
	import type { Snippet } from 'svelte';
	import type { AriaRole, HTMLAttributes } from 'svelte/elements';
	import { cn } from './cn.js';

	type Tone = 'info' | 'success' | 'warning' | 'error';

	interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'role'> {
		tone?: Tone;
		title?: string;
		/**
		 * The message as text. When the prop is passed, the alert is drawn only while the message is
		 * not empty: `undefined`, `null` and `''` draw nothing, whatever else the alert has.
		 */
		message?: string | null;
		/** The message. After `message`, if both are given. */
		children?: Snippet;
		/** Buttons or links beside the message, under it when the row is too narrow. */
		actions?: Snippet;
		/** The icon's accessible name. Defaults to "Information", "Success", "Warning" or "Error". */
		toneLabel?: string;
		/**
		 * The role of the message, without the actions. By default an error is an `alert`, read at once
		 * when it appears, and the other tones are a `status`, read when the screen reader is idle.
		 * `note` is not read by itself, which suits a text that changes often, such as a countdown.
		 */
		role?: AriaRole;
	}

	let {
		tone = 'info',
		title,
		children,
		actions,
		toneLabel,
		role,
		class: className,
		...rest
	}: Props = $props();

	// `message` stays in `rest`, which tells a message passed as `undefined` from none passed.
	const given = $derived('message' in rest);
	const { message, ...attributes } = $derived(rest);

	const boxes: Record<Tone, string> = {
		info: 'border-line-strong',
		success: 'border-green/50',
		warning: 'border-amber/50',
		error: 'border-red/50'
	};
	const colours: Record<Tone, string> = {
		info: 'text-ink-muted',
		success: 'text-green',
		warning: 'text-amber',
		error: 'text-red'
	};
	const icons = {
		info: InfoIcon,
		success: CheckCircleIcon,
		warning: WarningIcon,
		error: WarningOctagonIcon
	};
	const labels: Record<Tone, string> = {
		info: 'Information',
		success: 'Success',
		warning: 'Warning',
		error: 'Error'
	};
</script>

{#if !given || message}
	{@const Icon = icons[tone]}
	<div
		{...attributes}
		class={cn(
			'flex flex-wrap items-center gap-x-4 gap-y-3 rounded-panel border p-3 text-sm text-ink',
			boxes[tone],
			className
		)}
	>
		<!-- The actions sit outside this element so that their labels aren't announced with the message. -->
		<div
			role={role ?? (tone === 'error' ? 'alert' : 'status')}
			class="flex min-w-0 flex-1 basis-60 items-start gap-2.5"
		>
			<Icon
				class={cn('mt-px size-4.5 shrink-0', colours[tone])}
				weight="light"
				aria-label={toneLabel ?? labels[tone]}
			/>
			<div class="min-w-0 wrap-anywhere">
				{#if title}<p class="font-medium">{title}</p>{/if}
				{#if message}<div>{message}</div>{/if}
				{#if children}<div>{@render children()}</div>{/if}
			</div>
		</div>
		{#if actions}
			<!-- `:empty` doesn't match the whitespace between two blocks that draw nothing. Without an element
			     the margin cancels the row's gap, and the indent gives it back to a snippet of plain text. -->
			<div class="flex flex-wrap items-center gap-2 not-has-[*]:-ml-4 not-has-[*]:indent-4">
				{@render actions()}
			</div>
		{/if}
	</div>
{/if}
