<script lang="ts">
	import { Button, IconButton, Menu, MenuItem } from 'ky-components';
	import { Composer } from 'ky-components/chat';
	import { CalendarBlankIcon, CaretDownIcon, ListChecksIcon } from 'phosphor-svelte';

	let draft = $state('');
	let running = $state(true);
	let asking = $state(false);
	let last = $state('Nothing yet.');

	function send(how: string) {
		last = `${how}: ${draft.trim()}`;
		draft = '';
		running = true;
	}
</script>

<div class="grid w-120 max-w-full gap-3">
	<p class="text-sm wrap-break-word text-ink-muted">{last}</p>
	<Composer
		bind:value={draft}
		onsend={() => send('Sent')}
		{running}
		sendWhileRunning
		onstop={() => (asking = true)}
		placeholder="Write to the bakery"
	>
		{#snippet above()}
			{#if asking && running}
				<div
					class="flex flex-wrap items-center justify-between gap-2 rounded-panel border border-line p-2 pl-3 text-sm"
				>
					<span>Stop sending the weekly order?</span>
					<span class="flex gap-2">
						<Button size="sm" onclick={() => (asking = false)}>Keep going</Button>
						<Button
							size="sm"
							variant="danger"
							onclick={() => {
								running = false;
								asking = false;
							}}
						>
							Stop
						</Button>
					</span>
				</div>
			{/if}
		{/snippet}
		{#snippet before()}
			<IconButton
				size="md"
				label="Add a list"
				icon={ListChecksIcon}
				onclick={() => (draft += '\n- ')}
			/>
		{/snippet}
		{#snippet after()}
			<IconButton
				size="md"
				label="Add a date"
				icon={CalendarBlankIcon}
				onclick={() => (draft += ' on Friday')}
			/>
		{/snippet}
		{#snippet end()}
			<Menu variant="ghost" square label="More ways to send" title="Send">
				{#snippet trigger()}<CaretDownIcon size={16} weight="light" />{/snippet}
				<MenuItem onSelect={() => send('Held until morning')}>Send tomorrow morning</MenuItem>
				<MenuItem onSelect={() => send('Sent quietly')}>Send without a sound</MenuItem>
			</Menu>
		{/snippet}
	</Composer>
</div>
