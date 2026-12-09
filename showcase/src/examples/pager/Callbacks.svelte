<script lang="ts">
	import { Pager } from 'ky-components';

	const pages = ['Bolts, nuts, washers', 'Cable, wire, rope', 'Paint, primer'];

	let page = $state(0);
	let busy = $state(false);

	async function go(to: number) {
		busy = true;
		await new Promise((resolve) => setTimeout(resolve, 700));
		page = to;
		busy = false;
	}
</script>

<div class="flex flex-col gap-3">
	<p role="status" class="text-sm text-ink">{busy ? 'Loading…' : pages[page]}</p>
	<Pager
		{busy}
		first={page > 0 ? () => go(0) : null}
		next={page < pages.length - 1 ? () => go(page + 1) : null}
	/>
</div>
