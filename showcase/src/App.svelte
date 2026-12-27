<script lang="ts">
	import { cn, TooltipProvider } from 'ky-components';
	import { docBySlug } from './docs.js';
	import { navigate, router, startRouter } from './router.svelte.js';
	import ComponentPage from './site/ComponentPage.svelte';
	import ExamplePage from './site/ExamplePage.svelte';
	import Guide from './site/Guide.svelte';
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

	// An example that is a whole screen, shown without the site around it. Empty where the address
	// names none.
	let screen = $derived.by(() => {
		if (!router.path.startsWith('/examples/')) return undefined;
		const [, , slug = '', file = '', ...rest] = router.path.replace(/\/$/, '').split('/');
		const owner = docBySlug(slug);
		const example = owner?.examples.find((item) => item.file === file && item.page);
		return owner && example && rest.length === 0
			? { slug, file, title: `${owner.name}: ${example.title}` }
			: { slug: undefined, file: undefined, title: undefined };
	});

	let title = $derived(
		screen
			? screen.title
			: router.path === '/'
				? 'Overview'
				: router.path === '/tokens'
					? 'Tokens'
					: router.path === '/guide'
						? 'Composing pages'
						: doc?.name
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
	{#if screen}
		{#key router.path}<ExamplePage slug={screen.slug} file={screen.file} />{/key}
	{:else}
		<div class="flex h-dvh flex-col">
			<Header bind:menuOpen />
			<div class="flex min-h-0 flex-1">
				<Sidebar
					class={cn(
						'w-56 shrink-0 overflow-y-auto border-r border-line bg-chrome',
						menuOpen ? 'block' : 'hidden md:block'
					)}
				/>
				<main id="main" class="relative min-w-0 flex-1 overflow-y-auto">
					<div class="mx-auto flex max-w-6xl gap-10 px-6 py-8">
						<article bind:this={article} class="mx-auto max-w-4xl min-w-0 flex-1">
							{#if router.path === '/'}
								<Home />
							{:else if router.path === '/tokens'}
								<Tokens />
							{:else if router.path === '/guide'}
								<Guide />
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
	{/if}
</TooltipProvider>
