<script lang="ts">
	import { RowItem, RowList, TextAction } from 'ky-components';
	import { FileTextIcon, ImageIcon } from 'phosphor-svelte';
</script>

<RowList aria-label="Files" class="border-y border-line">
	<RowItem title="Delivery note, January" href="#delivery-note" meta={['PDF', '2 pages']}>
		{#snippet leading()}
			<FileTextIcon size={24} weight="light" class="text-ink-muted" aria-hidden="true" />
		{/snippet}
	</RowItem>
	<RowItem
		title="Photographs of the damage to the north side of the loading ramp, taken before the repair"
		href="#photographs"
		meta={['JPEG', '14 pictures', 'Added 4 Jan by the depot manager', '38 MB in all']}
		target="_blank"
		pressable
	>
		{#snippet leading()}
			<ImageIcon size={24} weight="light" class="text-ink-muted" aria-hidden="true" />
		{/snippet}
		{#snippet action()}
			<TextAction>Download</TextAction>
		{/snippet}
	</RowItem>
	<RowItem title="Notes without a file" href="#notes" meta={['Edited 2 Jan']} />
</RowList>
