<!-- What a tab of `Tabs` and of `LinkTabs` shows. -->
<script lang="ts">
	import type { Component } from 'svelte';
	import type { IconProps } from './types.js';

	interface Props {
		label: string;
		icon?: Component<IconProps>;
		badge?: string | number;
	}

	let { label, icon: Icon, badge }: Props = $props();
</script>

{#if Icon}
	<!-- The negative margin keeps the icon from making the line higher than one of text. -->
	<span aria-hidden="true" class="-my-0.5 mr-1.5 inline-block align-middle">
		<Icon size={17} weight="light" />
	</span>
{/if}
{label}
{#if badge !== undefined}
	<span class="ml-1.5 text-xs text-ink-muted tabular-nums">
		{badge}
	</span>
{/if}
