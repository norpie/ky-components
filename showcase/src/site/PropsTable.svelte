<script lang="ts">
	import Prose from './Prose.svelte';
	import kyProps from 'virtual:ky-props';
	import { StatusBadge, Table, Td, Th } from 'ky-components';

	let { component }: { component: string } = $props();

	let entry = $derived(kyProps[component]);
</script>

{#if !entry}
	<p class="text-sm text-red">No props found for {component}.</p>
{:else if 'error' in entry}
	<p class="text-sm text-red">Could not read the props of {component}: {entry.error}</p>
{:else}
	{#if entry.props.length > 0}
		<!-- The columns are the same in every table on a page, and the table scrolls rather than
		     crush them on a narrow screen. -->
		<Table
			resizable={false}
			label="{component} props"
			class="max-w-full overflow-x-auto [&_table]:min-w-[44rem] [&_table]:table-fixed"
		>
			<colgroup>
				<col class="w-[22%]" />
				<col class="w-[26%]" />
				<col class="w-[14%]" />
				<col class="w-[38%]" />
			</colgroup>
			<thead>
				<tr>
					<Th class="text-ink">Prop</Th>
					<Th class="text-ink">Type</Th>
					<Th class="text-ink">Default</Th>
					<Th class="text-ink">Description</Th>
				</tr>
			</thead>
			<tbody class="align-top">
				{#each entry.props as prop (prop.name)}
					<tr>
						<Td class="font-mono text-xs break-words text-ink">
							{prop.name}
							{#if !prop.optional || prop.bindable}
								<span class="mt-1 flex flex-wrap gap-1 font-sans">
									{#if !prop.optional}<StatusBadge>required</StatusBadge>{/if}
									{#if prop.bindable}<StatusBadge>bindable</StatusBadge>{/if}
								</span>
							{/if}
						</Td>
						<Td class="font-mono text-xs break-words whitespace-normal">{prop.type}</Td>
						<Td class="font-mono text-xs break-words whitespace-normal">{prop.default ?? ''}</Td>
						<Td class="min-w-0 text-xs break-words whitespace-normal"><Prose text={prop.doc} /></Td>
					</tr>
				{/each}
			</tbody>
		</Table>
	{/if}
	{#if entry.extends.length > 0}
		<p class="mt-3 text-sm text-ink-muted">
			Also takes every attribute of
			{#each entry.extends as name, i (name)}{i > 0 ? ', ' : ''}
				<code class="font-mono text-xs">{name}</code>{/each}.
		</p>
	{/if}
{/if}
