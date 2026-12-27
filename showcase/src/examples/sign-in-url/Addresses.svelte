<script lang="ts">
	import { Button } from 'ky-components';
	import { signInUrl, signOutUrl } from 'ky-components/ky';

	const bi = new URL('https://bi.example.test/reports?q=café&page=2#übersicht');

	const cases = [
		{ name: 'Derived from the page', page: bi },
		{
			name: 'With the origin given',
			page: new URL('https://shop.example/basket'),
			origin: 'https://login.example.test/'
		},
		{ name: 'On an IP address', page: new URL('http://127.0.0.1:5175/settings') }
	];
</script>

<div class="flex flex-col gap-5">
	<ul class="flex flex-col gap-4 font-mono text-xs break-all">
		{#each cases as { name, page, origin } (name)}
			<li>
				<div class="font-sans text-sm text-ink">{name}</div>
				<div class="text-ink">{page.href}</div>
				<div class="text-ink-muted">sign in: {signInUrl(page, origin) ?? 'null'}</div>
				<div class="text-ink-muted">sign out: {signOutUrl(page, origin) ?? 'null'}</div>
			</li>
		{/each}
	</ul>

	<!-- A real page leaves the submit to the browser; it is stopped here to stay on the site. -->
	<form method="post" action={signOutUrl(bi)} onsubmit={(event) => event.preventDefault()}>
		<input type="hidden" name="return" value="{bi.origin}/" />
		<Button type="submit" variant="secondary">Sign out</Button>
	</form>
</div>
