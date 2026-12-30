<script lang="ts">
	import { IconButton } from 'ky-components';
	import ArrowClockwiseIcon from 'phosphor-svelte/lib/ArrowClockwiseIcon';
	import { KySpinner } from 'ky-components/ky';

	let loading = $state(false);
	let settled = $state(true);
	let timer: ReturnType<typeof setTimeout>;

	function reload() {
		loading = true;
		settled = false;
		timer = setTimeout(() => (loading = false), 2000);
	}

	$effect(() => () => clearTimeout(timer));
</script>

<div class="flex items-center gap-2 border-b border-line py-1.5 pr-1.5 pl-4">
	<KySpinner {loading} onsettled={() => (settled = true)} class="h-5" />
	<span class="min-w-0 truncate text-base font-semibold">K/Y Exchange</span>
	<IconButton
		label="Reload"
		icon={ArrowClockwiseIcon}
		class="ml-auto"
		disabled={!settled}
		onclick={reload}
	/>
</div>
