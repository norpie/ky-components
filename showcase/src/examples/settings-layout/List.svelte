<script lang="ts">
	import { Button, SettingRow, SettingsLayout, SettingsSection } from 'ky-components';
	import { groups } from './nav.js';
</script>

<SettingsLayout as="main" {groups} list>
	<SettingsSection title="Signing in">
		<SettingRow label="Password" description="Last changed in March">
			<Button>Change password</Button>
		</SettingRow>
	</SettingsSection>
</SettingsLayout>
