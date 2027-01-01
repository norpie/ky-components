<script lang="ts">
	import { onMount, untrack } from 'svelte';
	import { confirmQueue, type Question } from './confirm.svelte.js';
	import ConfirmDialog from './ConfirmDialog.svelte';

	interface Props {
		/** Whether Back answers a question with no, on a phone or a touch screen. */
		history?: boolean;
	}

	let { history: useHistory = true }: Props = $props();

	// From one answer to the next question, so that a double tap doesn't answer both.
	const between = 500;

	const id = Symbol();
	let shown = $state.raw<Question>();
	let open = $state(false);
	let answered = -between;

	onMount(() => confirmQueue.host(id));

	// A question waits at least a task, so that the menu that asked it has closed first and the focus
	// comes back to the menu's trigger.
	$effect(() => {
		const next = confirmQueue.first(id);
		if (!next || next === untrack(() => shown)) return;
		const timer = setTimeout(
			() => {
				shown = next;
				open = true;
			},
			Math.max(0, answered + between - performance.now())
		);
		return () => clearTimeout(timer);
	});

	function answer(confirmed: boolean) {
		open = false;
		answered = performance.now();
		if (shown) confirmQueue.answer(shown, confirmed);
	}
</script>

{#if shown}
	{#key shown}
		<ConfirmDialog
			{...shown.options.attributes}
			bind:open={
				() => open,
				(next) => {
					if (!next) answer(false);
				}
			}
			title={shown.options.title}
			description={shown.options.description}
			variant={shown.options.variant ?? 'danger'}
			focus="cancel"
			history={useHistory}
			confirmLabel={shown.options.confirmLabel}
			cancelLabel={shown.options.cancelLabel}
			onconfirm={() => answer(true)}
		/>
	{/key}
{/if}
