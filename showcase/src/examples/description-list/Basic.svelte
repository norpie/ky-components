<script lang="ts">
	import { DescriptionList, StatusBadge, type DescriptionItem } from 'ky-components';

	const items: DescriptionItem[] = $derived([
		{ label: 'Name', value: 'Steel bolts' },
		{ label: 'In stock', value: '1,312', numeric: true },
		{ label: 'Status', value: status },
		{ label: 'Supplier', value: supplier },
		{ label: 'Serial', value: 'SB-4f1c9a7e02d84b6f9c35e8a1b7d2604f1c9a7e02d84b6f9c35e8a1b7d2604f' },
		{ label: 'Notes', value: 'Keep dry.\nCount again after the next delivery.' },
		{ label: 'Replaced by', value: null }
	]);
</script>

{#snippet status()}<StatusBadge tone="good">Active</StatusBadge>{/snippet}
{#snippet supplier()}
	<a href="#northwind" class="text-link underline-offset-2 hover:underline">Northwind</a>
{/snippet}

<DescriptionList {items} />
