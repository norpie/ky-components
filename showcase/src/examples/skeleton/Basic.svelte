<script lang="ts">
	import { Skeleton } from 'ky-components';
</script>

<div class="flex max-w-72 flex-col gap-3">
	<Skeleton />
	<Skeleton class="h-4 w-2/3" />
	<div class="flex items-center gap-3">
		<Skeleton class="size-10 rounded-full" />
		<Skeleton class="h-3 w-24" />
	</div>
	<Skeleton class="h-3" style="width: 40%" />
</div>
