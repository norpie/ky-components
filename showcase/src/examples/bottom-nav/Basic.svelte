<script lang="ts">
	import { BottomNav, type BottomNavItem } from 'ky-components/mobile';
	import CalendarBlankIcon from 'phosphor-svelte/lib/CalendarBlankIcon';
	import DotsThreeIcon from 'phosphor-svelte/lib/DotsThreeIcon';
	import PlantIcon from 'phosphor-svelte/lib/PlantIcon';
	import ShoppingCartIcon from 'phosphor-svelte/lib/ShoppingCartIcon';
	import TrayIcon from 'phosphor-svelte/lib/TrayIcon';

	const places: Omit<BottomNavItem, 'href' | 'active' | 'onclick'>[] = [
		{ label: 'Today', icon: CalendarBlankIcon },
		{ label: 'Inbox', icon: TrayIcon, count: 128, countLabel: 'unread letters' },
		{ label: 'Shopping', icon: ShoppingCartIcon, count: 3, countTone: 'attention' },
		{ label: 'Allotment committee', icon: PlantIcon, dot: 'New messages' },
		{ label: 'More', icon: DotsThreeIcon }
	];
	let current = $state('Today');

	const items = $derived(
		places.map((place) => ({
			...place,
			href: `#${place.label.toLowerCase().replaceAll(' ', '-')}`,
			active: place.label === current,
			// This frame has nowhere to go to.
			onclick: (event: MouseEvent) => {
				event.preventDefault();
				current = place.label;
			}
		}))
	);
</script>

<div
	class="flex h-80 w-[24.375rem] max-w-full flex-col overflow-hidden rounded-panel border border-line"
>
	<div class="min-h-0 flex-1 p-4">
		<h3 class="text-base font-semibold">{current}</h3>
	</div>
	<BottomNav {items} label="Example" class="md:block" />
</div>
