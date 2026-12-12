<script lang="ts">
	import { Alert, AppShell, Breadcrumb, SidebarToggle } from 'ky-components';
	import { HouseIcon, TrayIcon } from 'phosphor-svelte';
	import type { SidebarGroup } from 'ky-components';

	const groups: SidebarGroup[] = [
		{
			links: [
				{ href: '#home', label: 'Home', icon: HouseIcon, active: true },
				{ href: '#inbox', label: 'Inbox', icon: TrayIcon }
			]
		}
	];
</script>

<AppShell {groups} class="h-120 overflow-hidden rounded-panel border border-line">
	{#snippet sidebarFooter()}
		<SidebarToggle />
	{/snippet}
	{#snippet breadcrumb()}
		<Breadcrumb crumbs={[{ label: 'Home', href: '#home' }, { label: 'Overview' }]} />
	{/snippet}
	{#snippet banner()}
		<Alert tone="warning" class="rounded-none border-x-0 border-t-0">
			Maintenance starts at 22:00 and the data may be out of date until then.
		</Alert>
	{/snippet}
	<div class="p-6 text-sm text-ink-muted">Page content sits here.</div>
</AppShell>
