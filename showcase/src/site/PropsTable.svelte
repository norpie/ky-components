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
		<Table resizable={false} label="{component} props" class="max-w-full overflow-x-auto">
			<thead>
				<tr>
					<Th>Prop</Th>
					<Th>Type</Th>
					<Th>Default</Th>
					<Th>Description</Th>
				</tr>
			</thead>
			<tbody class="align-top">
				{#each entry.props as prop (prop.name)}
					<tr>
						<Td class="font-mono text-xs text-ink">
							{prop.name}
							{#if !prop.optional}<StatusBadge tone="warning" class="ml-1">
									required
								</StatusBadge>{/if}
							{#if prop.bindable}<StatusBadge tone="good" class="ml-1">bindable</StatusBadge>{/if}
						</Td>
						<Td class="max-w-72 font-mono text-xs break-words whitespace-normal">{prop.type}</Td>
						<Td class="font-mono text-xs whitespace-nowrap">{prop.default ?? ''}</Td>
						<Td class="min-w-0 text-xs"><Prose text={prop.doc} /></Td>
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
