<script lang="ts">
	import { CircleHalfIcon, MonitorIcon, MoonIcon, SunIcon } from 'phosphor-svelte';
	import {
		AppShell,
		Breadcrumb,
		Menu,
		MenuRadioGroup,
		MenuRadioItem,
		MenuSeparator,
		SidebarBrand,
		ThemeMenuGroup,
		TooltipProvider,
		type Crumb,
		type SidebarGroup
	} from 'ky-components';
	import Lockup from './brand/Lockup.svelte';
	import wordmark from './brand/components-two-line.svg?raw';
	import { docBySlug, docs, groups as docGroups } from './docs.js';
	import { libraryTheme, type LibraryTheme } from './libraryTheme.svelte.js';
	import { navigate, router, startRouter } from './router.svelte.js';
	import ComponentPage from './site/ComponentPage.svelte';
	import ExamplePage from './site/ExamplePage.svelte';
	import Guide from './site/Guide.svelte';
	import Contents from './site/Contents.svelte';
	import Home from './site/Home.svelte';
	import NotFound from './site/NotFound.svelte';
	import Tokens from './site/Tokens.svelte';

	$effect(startRouter);

	const pages = [
		{ href: '/', label: 'Overview' },
		{ href: '/guide', label: 'Composing pages' },
		{ href: '/tokens', label: 'Tokens' }
	];

	const schemeIcons = { system: MonitorIcon, dark: MoonIcon, light: SunIcon };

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

	let groups = $derived<SidebarGroup[]>([
		{ links: pages.map((page) => ({ ...page, active: router.path === page.href })) },
		...docGroups.map((group) => ({
			label: group,
			links: docs
				.filter((item) => item.group === group)
				.map((item) => {
					const href = `/components/${item.slug}`;
					return { href, label: item.name, active: router.path === href };
				})
		}))
	]);

	let crumbs = $derived<Crumb[]>(
		doc ? [{ label: doc.group }, { label: doc.name }] : [{ label: title ?? 'Not found' }]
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
		<AppShell {groups} bind:open={menuOpen} label="Pages" menuLabel="Pages">
			{#snippet corner()}
				<SidebarBrand href="/" aria-label="K/Y Components, overview">
					<Lockup svg={wordmark} />
				</SidebarBrand>
			{/snippet}
			{#snippet breadcrumb()}
				<Breadcrumb {crumbs} />
			{/snippet}
			{#snippet account()}
				<Menu
					label="Appearance"
					title="Appearance"
					variant="ghost"
					square
					class="text-ink-muted hover:text-ink data-[state=open]:text-ink"
				>
					{#snippet trigger()}
						<CircleHalfIcon size="1.25em" weight="light" />
					{/snippet}
					<MenuRadioGroup
						label="Library theme"
						bind:value={
							() => libraryTheme.current, (next) => libraryTheme.set(next as LibraryTheme)
						}
					>
						<MenuRadioItem value="ky">K/Y</MenuRadioItem>
						<MenuRadioItem value="neutral">Neutral</MenuRadioItem>
					</MenuRadioGroup>
					<MenuSeparator />
					<ThemeMenuGroup label="Colour scheme" icons={schemeIcons} />
				</Menu>
			{/snippet}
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
		</AppShell>
	{/if}
</TooltipProvider>
