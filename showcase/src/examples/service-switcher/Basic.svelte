<script lang="ts">
	import { ServiceSwitcher, type Service } from 'ky-components/ky';

	const services: Service[] = [
		{ id: 'crm', name: 'CRM', subdomain: 'crm' },
		{ id: 'billing', name: 'Billing', subdomain: 'billing' },
		{ id: 'support', name: 'Support', subdomain: 'support' }
	];
</script>

<ServiceSwitcher current="crm" {services} brand="Acme" />
