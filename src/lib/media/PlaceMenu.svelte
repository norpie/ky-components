<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../cn.js';

	interface Props extends HTMLAttributes<HTMLElement> {
		/** `PlaceMenuGroup`s. */
		children: Snippet;
	}

	let { children, class: className, ...rest }: Props = $props();
</script>

<!--
@component
Everywhere there is to go, in groups: two columns where it is wide, one where it is narrow. It is
made for a `PlacePill`'s menu.
-->

<nav aria-label="Menu" {...rest} class={cn('@container min-w-0 p-2', className)}>
	<div
		class="@lg:columns-2 @lg:gap-6 @lg:[column-rule:1px_solid_var(--color-line)] @lg:[&>*]:mb-3 [&>*+*]:mt-3 @lg:[&>*+*]:mt-0"
	>
		{@render children()}
	</div>
</nav>
