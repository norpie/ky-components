<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { AriaRole, HTMLAttributes } from 'svelte/elements';
	import { cn } from './cn.js';

	type Tone = 'info' | 'warning' | 'error';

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
		/** The icon's accessible name. Defaults to "Information", "Warning" or "Error". */
		toneLabel?: string;
		/**
		 * The role of the message, without the actions. By default an error is an `alert`, read at once
		 * when it appears, and the other tones are a `status`, read when the screen reader is idle.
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
		info: 'border-line-strong bg-neutral-soft',
		warning: 'border-amber/40 bg-amber-soft',
		error: 'border-red/40 bg-red-soft'
	};
	const icons: Record<Tone, string> = {
		info: 'text-ink-muted',
		warning: 'text-amber',
		error: 'text-red'
	};
	const labels: Record<Tone, string> = {
		info: 'Information',
		warning: 'Warning',
		error: 'Error'
	};
</script>

{#if !given || message}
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
			<svg
				class={cn('mt-px size-4.5 shrink-0', icons[tone])}
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="1.5"
				stroke-linecap="round"
				stroke-linejoin="round"
				role="img"
				aria-label={toneLabel ?? labels[tone]}
			>
				{#if tone === 'info'}
					<circle cx="12" cy="12" r="9" />
					<path d="M12 11v5.5M12 7.5v.3" />
				{:else if tone === 'warning'}
					<path d="M12 3.5 21.5 20h-19z" />
					<path d="M12 10v4.5M12 17.2v.3" />
				{:else}
					<path d="M8.3 3h7.4L21 8.3v7.4L15.7 21H8.3L3 15.7V8.3z" />
					<path d="M12 7.5v5.5M12 16.2v.3" />
				{/if}
			</svg>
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
