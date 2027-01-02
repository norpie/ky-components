<script lang="ts">
	import { Field, Slider, TabPanel, Tabs, type TabItem } from 'ky-components';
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
	let width = $state(900);
</script>

<Field label="Width of the box" hint="At most {width} px" class="mb-4 max-w-72">
	<Slider bind:value={width} min={280} max={900} step={10} />
</Field>
<div style:max-width="{width}px">
	<Tabs {items} bind:value label="Project" iconOnly="narrow">
		{#each items as item (item.value)}
			<TabPanel value={item.value} class="pt-3 text-sm text-ink-muted">
				{item.label} of the project.
			</TabPanel>
		{/each}
	</Tabs>
</div>
