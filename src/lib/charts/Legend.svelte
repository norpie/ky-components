<script lang="ts">
	interface Props {
		items: { id: string; label: string; colour: string }[];
		/** The text of the dashed reference line. */
		reference?: string;
		/** The series kept in front, the others dimmed. */
		pressed?: string | null;
		/** Called with the series under the mouse, and with `null` when it leaves. */
		onhover: (id: string | null) => void;
	}

	let { items, reference, pressed = $bindable(null), onhover }: Props = $props();
</script>

<ul class="mt-2 flex flex-wrap items-center gap-x-1 gap-y-0.5">
	{#each items as item (item.id)}
		<li class="min-w-0">
			<button
				type="button"
				aria-pressed={pressed === item.id}
				class="flex min-h-[max(--spacing(6),var(--touch-size,0px))] max-w-full items-center gap-1.5 rounded-control px-1.5 text-left text-xs text-ink-muted hover:bg-surface-hover hover:text-ink aria-pressed:text-ink"
				onclick={() => (pressed = pressed === item.id ? null : item.id)}
				onpointerenter={(event) => {
					if (event.pointerType === 'mouse') onhover(item.id);
				}}
				onpointerleave={() => onhover(null)}
			>
				<span
					aria-hidden="true"
					class="h-0.5 w-4 shrink-0 rounded-full forced-color-adjust-none"
					style:background={item.colour}
				></span>
				<span class="min-w-0 wrap-anywhere">{item.label}</span>
			</button>
		</li>
	{/each}
	{#if reference}
		<li class="flex min-h-6 min-w-0 items-center gap-1.5 px-1.5 text-xs text-ink-muted">
			<span aria-hidden="true" class="w-4 shrink-0 border-t border-dashed border-ink-faint"></span>
			<span class="min-w-0 wrap-anywhere">{reference}</span>
		</li>
	{/if}
</ul>
