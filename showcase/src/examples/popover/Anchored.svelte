<script lang="ts">
	import { Button, Popover } from 'ky-components';

	const items = ['Steel bolts', 'Copper wire', 'Glass panes'];

	let open = $state(false);
	let anchor = $state<HTMLElement | null>(null);
	let item = $state('');

	function show(event: MouseEvent, next: string) {
		anchor = event.currentTarget as HTMLElement;
		item = next;
		open = true;
	}
</script>

<ul class="grid max-w-72 gap-2">
	{#each items as name (name)}
		<li class="flex items-center justify-between gap-3 text-sm">
			<span class="min-w-0">{name}</span>
			<Button size="sm" aria-haspopup="dialog" onclick={(event) => show(event, name)}>
				Details
			</Button>
		</li>
	{/each}
</ul>

<Popover bind:open {anchor} label={item}>
	<div class="grid w-56 gap-1 p-4 text-sm in-data-sheet:w-auto">
		<p class="font-medium">{item}</p>
		<p class="text-ink-muted">Stored in the main warehouse.</p>
	</div>
</Popover>
