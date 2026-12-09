<script lang="ts">
	import { ServiceSwitcher, type KyService } from 'ky-components';

	const services: KyService[] = [
		{ id: 'docs', name: 'Docs', subdomain: 'docs' },
		{ id: 'status', name: 'Status', subdomain: 'status' }
	];
</script>

<ServiceSwitcher current="docs" {services} />
