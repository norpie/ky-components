<script lang="ts">
	import { Button } from 'ky-components';

	const columns = ['Rest', 'Hover', 'Pressed', 'Focus', 'Disabled', 'Busy'];
	const rows = [
		{ variant: 'primary', name: 'Primary', use: 'The one main action on a page', label: 'Create' },
		{ variant: 'secondary', name: 'Secondary', use: 'Everything else', label: 'Export' },
		{ variant: 'ghost', name: 'Ghost', use: 'The way out and toolbars', label: 'Discard' },
		{ variant: 'buy', name: 'Buy', use: 'An order side', label: 'Buy' },
		{ variant: 'sell', name: 'Sell', use: 'An order side', label: 'Sell' },
		{ variant: 'warning', name: 'Warning', use: 'Goes ahead despite a risk', label: 'Stop' },
		{ variant: 'danger', name: 'Danger', use: 'Deletes or overwrites', label: 'Delete' },
		{ variant: 'danger-solid', name: 'Solid danger', use: 'Confirms a delete', label: 'Delete' }
	] as const;
</script>

<div class="overflow-x-auto">
	<table class="w-full min-w-xl table-fixed border-collapse">
		<thead>
			<tr class="border-b border-line">
				{#each columns as column (column)}
					<th scope="col" class="pb-3 text-sm font-normal text-ink-muted">{column}</th>
				{/each}
			</tr>
		</thead>
		{#each rows as { variant, name, use, label } (variant)}
			<tbody class="border-b border-line last:border-b-0">
				<tr>
					<th scope="rowgroup" colspan={columns.length} class="pt-4 text-left">
						<span class="text-base font-semibold">{name}</span>
						<span class="ml-3 text-sm font-normal text-ink-muted">{use}</span>
					</th>
				</tr>
				<tr class="text-center">
					<td class="py-4">
						<Button {variant} class="min-w-20">{label}</Button>
					</td>
					<td>
						<Button {variant} class="min-w-20" data-show="hover">{label}</Button>
					</td>
					<td>
						<Button {variant} class="min-w-20" data-show="pressed">{label}</Button>
					</td>
					<td>
						<Button {variant} class="min-w-20" data-show="focus">{label}</Button>
					</td>
					<td>
						<Button {variant} class="min-w-20" disabled>{label}</Button>
					</td>
					<td class="relative">
						<Button {variant} class="min-w-20" busy>{label}</Button>
					</td>
				</tr>
			</tbody>
		{/each}
	</table>
</div>
