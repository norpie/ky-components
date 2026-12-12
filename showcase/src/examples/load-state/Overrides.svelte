<script lang="ts">
	import { LoadState } from 'ky-components';
</script>

<div class="rounded-panel border border-line">
	<LoadState
		state="missing"
		as="h3"
		titles={{ missing: 'No such supplier' }}
		texts={{ missing: 'It may have been removed, or the link may be out of date.' }}
	>
		<p>Unreachable</p>
	</LoadState>
</div>
