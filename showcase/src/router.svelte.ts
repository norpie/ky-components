import { SvelteURL } from 'svelte/reactivity';

let path = $state(location.pathname);
let hash = location.hash;

export const router = {
	get path(): string {
		return path;
	}
};

// The site scrolls `#main`; an example on a page of its own scrolls the window.
function scrollTarget(hash: string) {
	const main = document.getElementById('main');
	const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
	if (target) target.scrollIntoView();
	else {
		main?.scrollTo(0, 0);
		window.scrollTo(0, 0);
	}
}

export function navigate(href: string, replace = false) {
	const url = new SvelteURL(href, location.href);
	if (replace) history.replaceState(null, '', url);
	else history.pushState(null, '', url);
	path = url.pathname;
	hash = url.hash;
	scrollTarget(url.hash);
}

/** Turns same-origin link clicks into navigations and follows back/forward. Returns a cleanup. */
export function startRouter(): () => void {
	const onClick = (event: MouseEvent) => {
		if (event.defaultPrevented || event.button !== 0) return;
		if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
		const anchor = (event.target as Element | null)?.closest('a');
		if (!anchor?.href || (anchor.target && anchor.target !== '_self')) return;
		if (anchor.hasAttribute('download')) return;
		const url = new SvelteURL(anchor.href);
		if (url.origin !== location.origin) return;
		event.preventDefault();
		navigate(url.pathname + url.search + url.hash);
	};
	const onPop = () => {
		// The history entry of an overlay has the address of the page it opened on.
		if (location.pathname === path && location.hash === hash) return;
		path = location.pathname;
		hash = location.hash;
		scrollTarget(hash);
	};
	document.addEventListener('click', onClick);
	window.addEventListener('popstate', onPop);
	return () => {
		document.removeEventListener('click', onClick);
		window.removeEventListener('popstate', onPop);
	};
}
