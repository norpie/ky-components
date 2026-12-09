<script lang="ts">
	import { cn, TooltipProvider } from 'ky-components';
	import { docBySlug } from './docs.js';
	import { navigate, router, startRouter } from './router.svelte.js';
	import ComponentPage from './site/ComponentPage.svelte';
	import Header from './site/Header.svelte';
	import Contents from './site/Contents.svelte';
	import Home from './site/Home.svelte';
	import NotFound from './site/NotFound.svelte';
	import Sidebar from './site/Sidebar.svelte';
	import Tokens from './site/Tokens.svelte';

	$effect(startRouter);

	let menuOpen = $state(false);
	let article = $state<HTMLElement>();

	let doc = $derived.by(() => {
		const match = /^\/components\/([^/]+)\/?$/.exec(router.path);
		return match ? docBySlug(match[1]) : undefined;
	});

	let title = $derived(
		router.path === '/' ? 'Overview' : router.path === '/tokens' ? 'Tokens' : doc?.name
	);

	$effect(() => {
		document.title = title ? `${title} · K/Y Components` : 'Not found · K/Y Components';
		menuOpen = false;
	});

	// A path with a trailing slash is the same page; keep the address bar canonical.
	$effect(() => {
		if (router.path.length > 1 && router.path.endsWith('/')) {
			navigate(router.path.replace(/\/+$/, ''), true);
		}
	});
</script>

<TooltipProvider>
	<div class="flex h-dvh flex-col">
		<Header bind:menuOpen />
		<div class="flex min-h-0 flex-1">
			<Sidebar
				class={cn(
					'w-56 shrink-0 overflow-y-auto border-r border-line bg-surface',
					menuOpen ? 'block' : 'hidden md:block'
				)}
			/>
			<main id="main" class="min-w-0 flex-1 overflow-y-auto">
				<div class="mx-auto flex max-w-6xl gap-10 px-6 py-8">
					<article bind:this={article} class="mx-auto max-w-4xl min-w-0 flex-1">
						{#if router.path === '/'}
							<Home />
						{:else if router.path === '/tokens'}
							<Tokens />
						{:else if doc}
							{#key doc.slug}<ComponentPage {doc} />{/key}
						{:else}
							<NotFound />
						{/if}
					</article>
					<Contents {article} path={router.path} />
				</div>
			</main>
		</div>
	</div>
</TooltipProvider>
