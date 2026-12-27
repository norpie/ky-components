<script lang="ts">
	const layout = `<script lang="ts">
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import { backStack } from 'ky-components';
	import { onMount } from 'svelte';

	onMount(() =>
		backStack.configure({
			push: (state) => goto('', { shallow: true, state: { ...page.state, ...state } })
		})
	);
<${'/'}script>

// SvelteKit 2 imports \`pushState\` from '$app/navigation' instead:
push: (state) => pushState('', { ...page.state, ...state })`;
</script>

<pre class="overflow-x-auto font-mono text-sm">{layout}</pre>
