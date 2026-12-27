<script lang="ts">
	import { TextAction } from 'ky-components';

	const columns = ['Rest', 'Hover', 'Pressed', 'Focus', 'Disabled', 'Busy'];
	const rows = [
		{ tone: 'accent', label: 'Show all' },
		{ tone: 'danger', label: 'Remove' }
	] as const;
</script>

<div class="overflow-x-auto pb-1">
	<table class="w-full min-w-xl table-fixed border-collapse">
		<thead>
			<tr class="border-b border-line">
				{#each columns as column (column)}
					<th scope="col" class="pb-3 text-sm font-normal text-ink-muted">{column}</th>
				{/each}
			</tr>
		</thead>
		<tbody>
			{#each rows as { tone, label } (tone)}
				<tr class="text-center">
					<td class="pt-4">
						<TextAction {tone}>{label}</TextAction>
					</td>
					<td class="pt-4">
						<TextAction {tone} data-show="hover">{label}</TextAction>
					</td>
					<td class="pt-4">
						<TextAction {tone} data-show="pressed">{label}</TextAction>
					</td>
					<td class="pt-4">
						<TextAction {tone} data-show="focus">{label}</TextAction>
					</td>
					<td class="pt-4">
						<TextAction {tone} disabled>{label}</TextAction>
					</td>
					<td class="relative pt-4">
						<TextAction {tone} busy>{label}</TextAction>
					</td>
				</tr>
			{/each}
		</tbody>
	</table>
</div>
