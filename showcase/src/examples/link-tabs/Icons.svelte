<script lang="ts">
	import { LinkTabs, type LinkTabItem } from 'ky-components';
	import AddressBookIcon from 'phosphor-svelte/lib/AddressBookIcon';
	import NoteIcon from 'phosphor-svelte/lib/NoteIcon';
	import ReceiptIcon from 'phosphor-svelte/lib/ReceiptIcon';
	import SquaresFourIcon from 'phosphor-svelte/lib/SquaresFourIcon';
	import TruckIcon from 'phosphor-svelte/lib/TruckIcon';
	import { on } from 'svelte/events';

	const items: LinkTabItem[] = [
		{ href: '#overview', label: 'Overview', icon: SquaresFourIcon },
		{ href: '#deliveries', label: 'Deliveries', icon: TruckIcon, badge: 2 },
		{ href: '#invoices', label: 'Invoices', icon: ReceiptIcon, badge: 5 },
		{ href: '#contacts', label: 'Contacts', icon: AddressBookIcon },
		{ href: '#notes', label: 'Notes', icon: NoteIcon }
	];
	let current = $state('#overview');

	const stay = (node: HTMLElement) =>
		on(node, 'click', (event) => {
			const link = (event.target as Element).closest('a');
			if (!link || event.ctrlKey || event.metaKey || event.shiftKey) return;
			event.preventDefault();
			current = link.getAttribute('href') ?? current;
		});
</script>

<div {@attach stay}>
	<LinkTabs {items} {current} label="Supplier records" />
</div>
