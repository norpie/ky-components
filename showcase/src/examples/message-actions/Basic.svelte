<script lang="ts">
	import { IconButton, MenuItem, MenuSeparator } from 'ky-components';
	import { Message, MessageActions } from 'ky-components/chat';
	import ArrowsClockwiseIcon from 'phosphor-svelte/lib/ArrowsClockwiseIcon';
	import CopyIcon from 'phosphor-svelte/lib/CopyIcon';
	import PencilSimpleIcon from 'phosphor-svelte/lib/PencilSimpleIcon';

	let last = $state('');
	const done = (what: string) => (last = what);
</script>

<div class="w-full max-w-chat">
	<Message own name="You" {actions}>When should the dahlias come out of the ground?</Message>
	<Message name="Rosa" {actions}>
		After the first frost has blackened the leaves. Lift them on a dry day and let the soil fall off
		before they go into the crates.
	</Message>
	<p class="mt-2 text-sm text-ink-muted" role="status">{last}</p>
</div>

{#snippet actions()}
	<MessageActions>
		<IconButton size="sm" icon={CopyIcon} label="Copy" onclick={() => done('Copied')} />
		<IconButton size="sm" icon={PencilSimpleIcon} label="Edit" onclick={() => done('Editing')} />
		<IconButton size="sm" icon={ArrowsClockwiseIcon} label="Redo" onclick={() => done('Redone')} />
		{#snippet more()}
			<MenuItem onSelect={() => done('Pinned')}>Pin</MenuItem>
			<MenuItem onSelect={() => done('Link copied')}>Copy link</MenuItem>
			<MenuSeparator />
			<MenuItem onSelect={() => done('Deleted')}>Delete</MenuItem>
		{/snippet}
	</MessageActions>
{/snippet}
