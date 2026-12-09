<script lang="ts">
	import { serviceUrl, services, type PageLocation } from 'ky-components';

	const pages: PageLocation[] = [
		{ protocol: 'https:', hostname: 'assets.ky.test', port: '' },
		{ protocol: 'http:', hostname: 'bi.example.com', port: '8080' },
		{ protocol: 'http:', hostname: '127.0.0.1', port: '5175' }
	];
</script>

<ul class="flex flex-col gap-3 font-mono text-xs">
	{#each pages as page (page.hostname)}
		<li>
			<div class="text-ink">{page.protocol}//{page.hostname}{page.port && ':' + page.port}</div>
			{#each services as service (service.id)}
				<div class="text-ink-muted">{service.id}: {serviceUrl(service, page) ?? 'null'}</div>
			{/each}
		</li>
	{/each}
</ul>
