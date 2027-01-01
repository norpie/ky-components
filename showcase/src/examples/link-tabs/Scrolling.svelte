<script lang="ts">
	import { Button, LinkTabs, type LinkTabItem } from 'ky-components';
	import { on } from 'svelte/events';

	const items: LinkTabItem[] = [
		{ href: '#vegetables', label: 'Vegetables', badge: 4 },
		{ href: '#fruit', label: 'Fruit' },
		{ href: '#bakery', label: 'Bread and bakery' },
		{ href: '#dairy', label: 'Milk, eggs and cheese' },
		{ href: '#cupboard', label: 'Store cupboard' },
		{ href: '#cleaning', label: 'Cleaning' },
		{ href: '#garden', label: 'Garden' }
	];
	let current = $state('#vegetables');

	const stay = (node: HTMLElement) =>
		on(node, 'click', (event) => {
			const link = (event.target as Element).closest('a');
			if (!link || event.ctrlKey || event.metaKey || event.shiftKey) return;
			event.preventDefault();
			current = link.getAttribute('href') ?? current;
		});
</script>

<div {@attach stay}>
	<LinkTabs {items} {current} label="Aisles" class="max-w-96" />
</div>
<Button class="mt-3" onclick={() => (current = '#garden')}>Open the last aisle</Button>
