<script lang="ts">
	import { EmptyState, Link } from 'ky-components';
	import { SplitView } from 'ky-components/mobile';

	const recipes = [
		{ slug: 'lentil-stew', name: 'Lentil stew', note: 'Freezes well. Forty minutes, one pot.' },
		{ slug: 'flatbread', name: 'Flatbread', note: 'Four things and a hot pan.' },
		{ slug: 'plum-crumble', name: 'Plum crumble', note: 'Better with the plums on the turn.' }
	];

	const at = (hash: string) => recipes.find((item) => `#${item.slug}` === hash);

	// The address says what is open. Here it is the hash; in an app it is the route.
	let address = $state(location.hash);
	const recipe = $derived(at(address));
	// What was open last, so that it is still there while the pane slides out.
	let shown = $state(at(location.hash) ?? recipes[0]);

	// This site's router takes the links over, so no `hashchange` comes.
	function follow() {
		address = location.hash;
		shown = at(address) ?? shown;
	}

	// To the list's address. Going back would leave the page where the detail's address was opened directly.
	function leave() {
		history.replaceState(history.state, '', location.pathname);
		follow();
	}
</script>

<svelte:window onpopstate={follow} onclick={follow} />

<div class="h-dvh">
	<SplitView
		open={!!recipe}
		onclose={leave}
		history={false}
		listLabel="Recipes"
		detailLabel="Recipe"
		title={shown.name}
		detailKey={shown.slug}
	>
		{#snippet list()}
			<ul class="divide-y divide-line">
				{#each recipes as item (item.slug)}
					<li class="px-4 py-3">
						<Link href="#{item.slug}">{item.name}</Link>
					</li>
				{/each}
			</ul>
		{/snippet}
		{#snippet detail()}
			<article class="flex flex-col gap-2 p-4">
				<h2 class="text-lg font-semibold">{shown.name}</h2>
				<p class="max-w-prose">{shown.note}</p>
			</article>
		{/snippet}
		{#snippet empty()}
			<div class="p-4">
				<EmptyState>Choose a recipe.</EmptyState>
			</div>
		{/snippet}
	</SplitView>
</div>
