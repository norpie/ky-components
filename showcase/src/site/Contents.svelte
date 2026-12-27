<script lang="ts">
	import { cn, Eyebrow } from 'ky-components';

	interface Heading {
		id: string;
		label: string;
		level: 2 | 3;
	}

	interface Props {
		/** The element holding the page's headings. */
		article: HTMLElement | undefined;
		/** Changes with the page, so the list is read again. */
		path: string;
	}

	let { article, path }: Props = $props();

	let headings = $state<Heading[]>([]);
	let active = $state('');

	// Those inside an example belong to it, not to the page.
	const find = (page: HTMLElement) =>
		[...page.querySelectorAll<HTMLElement>('h2[id], h3[id]')].filter(
			(heading) => !heading.closest('[data-example]')
		);

	const main = () => document.getElementById('main');

	function collect() {
		if (!article) return;
		headings = find(article).map((h) => ({
			id: h.id,
			label: h.dataset.contentsLabel ?? h.textContent?.trim() ?? h.id,
			level: h.tagName === 'H2' ? 2 : 3
		}));
		track();
	}

	// The current section is the last heading above a line a little below the top of `#main`.
	function track() {
		const scroller = main();
		if (!article || !scroller) return;
		const line = scroller.getBoundingClientRect().top + 80;
		const atEnd = scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 2;
		let current = '';
		let last = '';
		for (const h of find(article)) {
			if (h.getBoundingClientRect().top <= line) current = h.id;
			last = h.id;
		}
		active = atEnd ? last : current;
	}

	$effect(() => {
		void path;
		if (!article) return;
		collect();
		const observer = new MutationObserver(collect);
		observer.observe(article, { childList: true, subtree: true });
		const scroller = main();
		scroller?.addEventListener('scroll', track, { passive: true });
		return () => {
			observer.disconnect();
			scroller?.removeEventListener('scroll', track);
		};
	});
</script>

{#if headings.length >= 3}
	<aside
		class="sticky top-8 hidden max-h-[calc(100dvh-8rem)] w-52 shrink-0 self-start overflow-y-auto xl:block"
	>
		<nav aria-label="On this page">
			<Eyebrow class="mb-2">On this page</Eyebrow>
			<ul class="flex flex-col gap-1.5 border-l border-line">
				{#each headings as heading (heading.id)}
					<li>
						<a
							href="#{heading.id}"
							aria-current={active === heading.id ? 'location' : undefined}
							class={cn(
								'block py-0.5 text-xs text-ink-muted hover:text-ink',
								heading.level === 3 ? 'pl-5' : 'pl-3',
								active === heading.id && 'text-accent-ink hover:text-accent-ink'
							)}
						>
							{heading.label}
						</a>
					</li>
				{/each}
			</ul>
		</nav>
	</aside>
{/if}
