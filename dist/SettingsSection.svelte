<script lang="ts">
	import type { Snippet } from 'svelte';
	import Section from './Section.svelte';

	interface Props {
		title: string;
		/** Muted text under the title. */
		description?: string;
		/**
		 * The heading's id. It also names the section after the heading, which makes it a landmark, so
		 * set it only for a section a reader would want to jump to.
		 */
		titleId?: string;
		/** Rendered opposite the title: buttons, a text action. */
		actions?: Snippet;
		/** `SettingRow`s, or a `Panel` for something with its own status. */
		children: Snippet;
		/** The title's heading level. */
		as?: 'h2' | 'h3' | 'h4';
		class?: string;
	}

	let {
		title,
		description,
		titleId,
		actions,
		children,
		as = 'h2',
		class: className
	}: Props = $props();
</script>

<Section {title} {description} {titleId} {actions} {as} class={className}>
	{@render children()}
</Section>
