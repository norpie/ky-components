<script lang="ts">
	import { LinkTabs, type LinkTabItem } from 'ky-components';
	import { on } from 'svelte/events';

	const items: LinkTabItem[] = [
		{ href: '#overview', label: 'Overview' },
		{ href: '#deliveries', label: 'Deliveries' },
		{ href: '#invoices', label: 'Invoices' }
	];
	let current = $state('#overview');

	// An app's router follows the link. The example only moves the marker.
	const stay = (node: HTMLElement) =>
		on(node, 'click', (event) => {
			const link = (event.target as Element).closest('a');
			if (!link || event.ctrlKey || event.metaKey || event.shiftKey) return;
			event.preventDefault();
			current = link.getAttribute('href') ?? current;
		});
</script>

<div {@attach stay}>
	<LinkTabs {items} {current} label="Supplier" />
	<p class="mt-3 text-sm text-ink-muted">Open: {current.slice(1)}</p>
</div>
