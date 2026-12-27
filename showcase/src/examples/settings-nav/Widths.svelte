<script lang="ts">
	import { SettingsNav, type SettingsGroup } from 'ky-components';
	import { BuildingsIcon, CreditCardIcon, SlidersHorizontalIcon, UsersIcon } from 'phosphor-svelte';

	const groups: SettingsGroup[] = [
		{
			links: [{ href: '#general', label: 'General', icon: SlidersHorizontalIcon, active: true }]
		},
		{
			label: 'Workspace',
			links: [
				{
					href: '#billing',
					label: 'Billing',
					icon: CreditCardIcon,
					count: '1 unpaid',
					countTone: 'attention'
				},
				{ href: '#locations', label: 'Locations', icon: BuildingsIcon, count: 0 },
				{ href: '#members', label: 'Members', icon: UsersIcon, count: 4 }
			]
		}
	];
</script>

<div class="flex w-full flex-wrap items-start justify-center gap-8">
	<SettingsNav {groups} label="Settings, as a rail" class="w-52" />
	<SettingsNav {groups} label="Settings, as a list" class="w-full max-w-90 min-w-0" />
</div>
