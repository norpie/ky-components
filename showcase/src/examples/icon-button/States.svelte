<script lang="ts">
	import { IconButton } from 'ky-components';
	import BellIcon from 'phosphor-svelte/lib/BellIcon';

	const columns = ['Rest', 'Hover', 'Pressed', 'Focus', 'Disabled', 'Busy'];
	const rows = [
		{ name: 'Ghost', active: false },
		{ name: 'Selected', active: true }
	];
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
		{#each rows as { name, active } (name)}
			<tbody class="border-b border-line last:border-b-0">
				<tr>
					<th scope="rowgroup" colspan={columns.length} class="pt-4 text-left text-base">{name}</th>
				</tr>
				<tr class="text-center">
					<td class="py-4">
						<IconButton label="Alerts" icon={BellIcon} {active} />
					</td>
					<td>
						<IconButton label="Alerts" icon={BellIcon} {active} data-show="hover" />
					</td>
					<td>
						<IconButton label="Alerts" icon={BellIcon} {active} data-show="pressed" />
					</td>
					<td>
						<IconButton label="Alerts" icon={BellIcon} {active} data-show="focus" />
					</td>
					<td>
						<IconButton label="Alerts" icon={BellIcon} {active} disabled />
					</td>
					<td class="relative">
						<IconButton label="Alerts" icon={BellIcon} {active} busy />
					</td>
				</tr>
			</tbody>
		{/each}
	</table>
</div>
