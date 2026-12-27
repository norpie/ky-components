<script lang="ts">
	import { LoadState } from 'ky-components';
</script>

<div class="rounded-panel border border-line">
	<LoadState
		state="missing"
		as="h3"
		class="px-4"
		titles={{ missing: 'No such supplier' }}
		texts={{ missing: 'It may have been removed, or the link may be out of date.' }}
	/>
</div>
