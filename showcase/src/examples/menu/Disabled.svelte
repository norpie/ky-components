<script lang="ts">
	import { Menu, MenuItem } from 'ky-components';
</script>

<div class="flex items-center gap-3">
	<Menu disabled>
		{#snippet trigger()}Export{/snippet}
		<MenuItem>As a table</MenuItem>
	</Menu>
	<Menu disabled variant="ghost">
		{#snippet trigger()}Share{/snippet}
		<MenuItem>By link</MenuItem>
	</Menu>
</div>
