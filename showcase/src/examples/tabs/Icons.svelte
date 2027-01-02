<script lang="ts">
	import { TabPanel, Tabs, type TabItem } from 'ky-components';
	import ChatCircleIcon from 'phosphor-svelte/lib/ChatCircleIcon';
	import FilesIcon from 'phosphor-svelte/lib/FilesIcon';
	import GearIcon from 'phosphor-svelte/lib/GearIcon';
	import NoteIcon from 'phosphor-svelte/lib/NoteIcon';
	import SquaresFourIcon from 'phosphor-svelte/lib/SquaresFourIcon';
	import UsersIcon from 'phosphor-svelte/lib/UsersIcon';
	import ClockCounterClockwiseIcon from 'phosphor-svelte/lib/ClockCounterClockwiseIcon';

	const items: TabItem[] = [
		{ value: 'overview', label: 'Overview', icon: SquaresFourIcon },
		{ value: 'files', label: 'Files', icon: FilesIcon, badge: 2 },
		{ value: 'people', label: 'People', icon: UsersIcon },
		{ value: 'history', label: 'History', icon: ClockCounterClockwiseIcon },
		{ value: 'notes', label: 'Notes', icon: NoteIcon, badge: 3 },
		{ value: 'chat', label: 'Chat', icon: ChatCircleIcon },
		{ value: 'setup', label: 'Setup', icon: GearIcon }
	];
	let value = $state('overview');
</script>

<Tabs {items} bind:value label="Project">
	{#each items as item (item.value)}
		<TabPanel value={item.value} class="pt-3 text-sm text-ink-muted">
			{item.label} of the project.
		</TabPanel>
	{/each}
</Tabs>
