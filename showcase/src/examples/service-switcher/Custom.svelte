<script lang="ts">
	import { ServiceSwitcher, type Service } from 'ky-components/ky';

	const services: Service[] = [
		{ id: 'docs', name: 'Docs', subdomain: 'docs' },
		{ id: 'status', name: 'Status', subdomain: 'status' }
	];
</script>

<ServiceSwitcher current="docs" {services} brand="" />
