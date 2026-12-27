<script lang="ts">
	import { EmptyResults } from 'ky-components';

	let cleared = $state('');
</script>

<EmptyResults what="matters" as="h4" onclearfilters={() => (cleared = 'filters')} />
<div class="border-t border-line">
	<EmptyResults
		what="matters"
		as="h4"
		query="Harbourleaserenewalandboundarywallbetweenthenorthyardandthesouthyard"
		onclearquery={() => (cleared = 'search')}
	/>
</div>
<p class="text-xs text-ink-muted" role="status">{cleared && `Cleared the ${cleared}.`}</p>
