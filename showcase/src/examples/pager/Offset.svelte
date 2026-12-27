<script lang="ts">
	import { Button, Pager } from 'ky-components';

	const limit = 11;
	let total = $state<number | null>(214);
	let offset = $state(0);
</script>

<div class="flex flex-col gap-3">
	<div class="flex flex-wrap gap-2">
		<Button size="sm" onclick={() => (total = 214)}>214 rows</Button>
		<Button size="sm" onclick={() => (total = 20)}>20 rows</Button>
		<Button size="sm" onclick={() => (total = 8)}>8 rows</Button>
		<Button size="sm" onclick={() => (total = null)}>Not known</Button>
		<Button size="sm" onclick={() => (offset = 990)}>Ask for row 991</Button>
	</div>
	<Pager {offset} {limit} {total} onpage={(next) => (offset = next)} />
</div>
