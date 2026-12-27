<script lang="ts">
	import { Button, TextAction, toast } from 'ky-components';

	const all = ['Flour', 'Butter', 'Cinnamon'];
	let items = $state([...all]);

	const add = (name: string) =>
		(items = all.filter((item) => item === name || items.includes(item)));

	function remove(name: string) {
		items = items.filter((item) => item !== name);
		toast.success(`${name} removed`, {
			duration: 10_000,
			action: { label: 'Undo', onclick: () => add(name) }
		});
	}
</script>

<ul class="w-72 max-w-full divide-y divide-line">
	{#each all as name (name)}
		{@const listed = items.includes(name)}
		<li class="flex items-center justify-between gap-3 py-2 text-sm">
			<span class={listed ? 'text-ink' : 'text-ink-muted line-through'}>{name}</span>
			{#if listed}
				<TextAction tone="danger" onclick={() => remove(name)}>Remove</TextAction>
			{:else}
				<TextAction onclick={() => add(name)}>Add again</TextAction>
			{/if}
		</li>
	{/each}
</ul>
<Button
	class="mt-4"
	onclick={() =>
		toast.error('The list could not be sent, because the connection was lost halfway through.', {
			title: 'Not sent',
			action: { label: 'Try again', onclick: () => toast.success('List sent') }
		})}
>
	Send the list
</Button>
