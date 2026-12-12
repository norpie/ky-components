<script lang="ts">
	import { Pager } from 'ky-components';

	const pages = 12;
	let page = $state(1);
</script>

<Pager
	{page}
	{pages}
	first={page > 1 ? () => (page = 1) : null}
	previous={page > 1 ? () => page-- : null}
	next={page < pages ? () => page++ : null}
/>
