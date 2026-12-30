<script lang="ts">
	import type { IconProps } from '../types.js';

	let { size }: IconProps = $props();
</script>

<!--
@component
A turning arrow, clockwise, with its head at the top so that the middle is free for a number.
Phosphor's arrows have theirs at the side, in the number's way.
-->

<svg
	width={size}
	height={size}
	viewBox="0 0 32 32"
	fill="none"
	stroke="currentColor"
	stroke-width="1.5"
	stroke-linecap="round"
	stroke-linejoin="round"
>
	<path d="M24.5 8.5A12 12 0 1 1 16 5" />
	<path d="M13 2l3 3-3 3" />
</svg>
