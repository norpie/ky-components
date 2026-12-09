<script lang="ts">
	import { Pager } from 'ky-components';
</script>

<div class="flex flex-col gap-3">
	<Pager label="On the first page" next="#after-20" />
	<Pager label="In the middle" first="#start" next="#after-40" />
	<Pager label="On the last page" first="#start" />
</div>
