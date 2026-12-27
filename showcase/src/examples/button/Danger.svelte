<script lang="ts">
	import { Button } from 'ky-components';
</script>

<ul class="divide-y divide-line border-y border-line">
	<li class="flex flex-wrap items-center justify-between gap-3 py-3">
		<div>
			<p class="text-sm">Copper wire</p>
			<p class="text-xs text-ink-muted">640 in stock, listed at 2.35</p>
		</div>
		<div class="flex flex-wrap gap-3">
			<Button variant="sell">Sell</Button>
			<Button variant="danger">Delete listing</Button>
		</div>
	</li>
	<li class="flex flex-wrap items-center justify-between gap-3 py-3">
		<div>
			<p class="text-sm">Delete account</p>
			<p class="text-xs text-ink-muted">Removes your history and requests</p>
		</div>
		<Button variant="danger">Delete account</Button>
	</li>
</ul>
