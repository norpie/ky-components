<script lang="ts">
	import { RadioGroup } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { SvelteSet } from 'svelte/reactivity';
	import { cn } from './cn.js';
	import { fieldAria, getField } from './field.js';
	import { setRadioGroup, type RadioEntry } from './radio.js';

	interface Props extends Omit<
		HTMLAttributes<HTMLDivElement>,
		'children' | 'class' | 'id' | 'role'
	> {
		id?: string;
		/** The `value` of the chosen radio. Unset or `null` is none. */
		value?: string | null;
		/** Names the group. Inside a `Field` the field's label and hint name it instead. */
		label?: string;
		/** The choice is submitted with the form under this name. Nothing is while none is chosen. */
		name?: string;
		/** Blocks a form submit while none is chosen. Defaults to the `Field`'s `required`. */
		required?: boolean;
		disabled?: boolean;
		/** `Radio`s, at any depth. */
		children: Snippet;
		class?: string;
	}

	let {
		value = $bindable(),
		label,
		name,
		required,
		disabled = false,
		children,
		class: className,
		...rest
	}: Props = $props();

	const field = getField();
	const uid = $props.id();

	let isRequired = $derived(required ?? field?.required ?? false);
	let chosen = $derived(value !== undefined && value !== null);
	let aria = $derived(fieldAria(field, rest));
	let root = $state<HTMLElement | null>(null);

	// bits-ui's own tab stop is lost when the radio holding it is removed, or its value has no radio.
	const radios = new SvelteSet<RadioEntry>();
	let focused = $state<string>();
	let tabStop = $derived.by(() => {
		const ordered = [...radios].sort((a, b) =>
			a.element.compareDocumentPosition(b.element) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1
		);
		return (
			ordered.find((radio) => radio.id === focused) ??
			ordered.find((radio) => radio.value === value) ??
			ordered[0]
		)?.id;
	});

	setRadioGroup({
		register(radio) {
			radios.add(radio);
			return () => radios.delete(radio);
		},
		get tabStop() {
			return tabStop;
		},
		get invalid() {
			const invalid = aria['aria-invalid'];
			return Boolean(invalid) && invalid !== 'false';
		},
		focused(id) {
			focused = id;
		}
	});

	function onreset(event: Event) {
		if (event.target === root?.closest('form') && !event.defaultPrevented) value = undefined;
	}
</script>

<svelte:document {onreset} />

<!-- bits-ui reports nothing chosen as '', so its values carry a prefix that keeps a radio whose
     value is '' apart from that. -->
<RadioGroup.Root
	bind:ref={root}
	bind:value={
		() => (value === undefined || value === null ? '' : `=${value}`),
		(next) => (value = next.slice(1))
	}
	{...rest}
	{...aria}
	aria-label={rest['aria-label'] ?? label}
	aria-labelledby={rest['aria-labelledby'] ?? (rest['aria-label'] ? undefined : field?.labelledby)}
	required={isRequired}
	{disabled}
	class={cn('relative flex min-w-0 flex-col gap-2', className)}
>
	{#if field}
		<!-- The field's <label> belongs to the first labelable element inside it. Without this one
		     that is the first radio, which a click on any radio's text would choose. -->
		<output hidden></output>
	{/if}
	{@render children()}
	<!-- bits-ui's own input submits an empty value when nothing is chosen, so it gets no `name`. -->
	{#if name && chosen && !disabled}
		<input type="hidden" {name} {value} />
	{/if}
	{#if isRequired && !chosen && !disabled}
		<input
			type="radio"
			name={uid}
			required
			tabindex="-1"
			aria-hidden="true"
			class="sr-only top-0 left-0"
			onfocus={() => [...radios].find((radio) => radio.id === tabStop)?.element.focus()}
		/>
	{/if}
</RadioGroup.Root>
