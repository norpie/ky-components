<script lang="ts">
	import { LinkTabs, type LinkTabItem } from 'ky-components';
	import { on } from 'svelte/events';

	const items: LinkTabItem[] = [
		{ href: '#open', label: 'Open orders', badge: 2 },
		{ href: '#history', label: 'History' },
		{ href: '#returns', label: 'Returns', badge: 0 }
	];
	let current = $state('#open');

	const stay = (node: HTMLElement) =>
		on(node, 'click', (event) => {
			const link = (event.target as Element).closest('a');
			if (!link || event.ctrlKey || event.metaKey || event.shiftKey) return;
			event.preventDefault();
			current = link.getAttribute('href') ?? current;
		});
</script>

<div {@attach stay}>
	<LinkTabs {items} {current} label="Orders" />
</div>
