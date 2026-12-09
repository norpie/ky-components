<script lang="ts">
	import { Select } from 'bits-ui';
	import { cn } from './cn.js';

	interface Props {
		items: { value: string; label: string; disabled?: boolean }[];
		value?: string;
		/** Whether the list is showing. */
		open?: boolean;
		/**
		 * The accessible name, for a select that is not wrapped in a `Field`. A `Field` is a
		 * `<label>` and a trigger is a `<button>`, which is labelable, so a select inside one
		 * is already named and leaves this unset.
		 */
		label?: string;
		placeholder?: string;
		disabled?: boolean;
		class?: string;
		contentClass?: string;
	}

	let {
		items,
		value = $bindable(''),
		open = $bindable(false),
		label,
		placeholder = 'Select',
		disabled = false,
		class: className,
		contentClass
	}: Props = $props();

	let selected = $derived(items.find((item) => item.value === value));
</script>

<!-- bits-ui rather than a native `<select>`. The user agent draws its own arrow and its own
     option list, so on the activity screen the two primary controls were the only chrome on
     the page the design did not decide. `items` is passed to the root as well as rendered,
     which is what gives the closed trigger the same typeahead a native select has. -->
<Select.Root type="single" bind:value bind:open {items} {disabled}>
	<Select.Trigger
		aria-label={label}
		class={cn(
			'group inline-flex h-9 min-w-0 items-center justify-between gap-2 rounded-control border border-line bg-surface-raised px-2 text-sm text-ink',
			'hover:border-line-strong disabled:cursor-not-allowed disabled:bg-surface-strong disabled:text-ink-faint',
			className
		)}
	>
		<span class="min-w-0 truncate">{selected?.label ?? placeholder}</span>
		<!-- Drawn here rather than taken as a prop: this package depends on no icon set, and
		     the one caret it needs is not a reason to start. -->
		<svg
			viewBox="0 0 12 12"
			class="size-3 shrink-0 stroke-ink-muted group-disabled:stroke-ink-faint"
			fill="none"
			stroke-width="1.4"
			aria-hidden="true"
		>
			<path d="M3 4.75 6 7.75 9 4.75" />
		</svg>
	</Select.Trigger>
	<Select.Portal>
		<Select.Content
			sideOffset={5}
			class={cn(
				'z-70 max-h-64 min-w-[var(--bits-floating-anchor-width)] overflow-hidden rounded-panel border border-line-strong bg-surface-raised p-1 shadow-panel',
				contentClass
			)}
		>
			<Select.Viewport class="grid gap-0.5">
				{#each items as item (item.value)}
					<Select.Item
						value={item.value}
						label={item.label}
						disabled={item.disabled}
						class="cursor-pointer rounded-control px-2 py-1.75 text-sm text-ink-muted data-disabled:cursor-not-allowed data-disabled:text-ink-faint data-highlighted:bg-purple-soft data-highlighted:text-ink data-[state=checked]:text-ink"
					>
						{item.label}
					</Select.Item>
				{/each}
			</Select.Viewport>
		</Select.Content>
	</Select.Portal>
</Select.Root>
