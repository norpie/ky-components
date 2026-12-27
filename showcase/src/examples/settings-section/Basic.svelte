<script lang="ts">
	import { Button, Panel, Select, SettingRow, SettingsSection, StatusBadge } from 'ky-components';

	let calendar = $state('work');
	let tested = $state('');
</script>

<div class="flex w-full flex-col gap-9">
	<SettingsSection title="Signing in" description="How you get into this account.">
		<SettingRow label="Password" description="Last changed in March">
			<Button>Change password</Button>
		</SettingRow>
		<SettingRow label="Devices" description="Front desk computer, a phone and 2 more">
			<Button>Manage</Button>
		</SettingRow>
	</SettingsSection>

	<SettingsSection title="Connections">
		<Panel title="Calendar" description="Connected as robin@example.com" as="h3">
			{#snippet action()}<StatusBadge tone="good">On</StatusBadge>{/snippet}
			{#snippet status()}{tested}{/snippet}
			{#snippet footer()}
				<Button onclick={() => (tested = 'The calendar answered in 0.3 s.')}>
					Test connection
				</Button>
			{/snippet}
			<SettingRow label="Add bookings to" description="New bookings appear there">
				<Select
					items={[
						{ value: 'work', label: 'Work' },
						{ value: 'private', label: 'Private' }
					]}
					bind:value={calendar}
					class="w-40"
				/>
			</SettingRow>
		</Panel>
	</SettingsSection>
</div>
