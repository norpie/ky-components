<script lang="ts">
	import type { IconProps } from './types.js';

	let { size = 24 }: IconProps = $props();
</script>

<svg
	width={size}
	height={size}
	viewBox="0 0 24 24"
	fill="none"
	stroke="currentColor"
	stroke-width="1.5"
	stroke-linecap="round"
	stroke-linejoin="round"
	aria-hidden="true"
>
	<path d="M4 12.5l5 5L20 6.5" />
</svg>
