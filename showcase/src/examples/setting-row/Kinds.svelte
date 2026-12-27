<script lang="ts">
	import {
		Button,
		Checkbox,
		Input,
		SegmentedControl,
		Select,
		SettingRow,
		Textarea
	} from 'ky-components';

	let name = $state('Robin Ashdown');
	let email = $state('robin@');
	let about = $state('Works mostly in the mornings.');
	let size = $state('medium');
	let calendar = $state('work');
	let sound = $state(false);
	let saved = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;

	const error = $derived(
		/@[^@\s]+\.[^@\s]+$/.test(email) ? undefined : 'Add the part after the @, such as example.com.'
	);

	function save() {
		saved = false;
		clearTimeout(timer);
		timer = setTimeout(() => (saved = true), 400);
	}
</script>

<div class="w-full">
	<SettingRow label="Display name" description="Shown to others in this workspace" wide>
		<Input bind:value={name} />
	</SettingRow>
	<SettingRow label="Email" description="For password resets only" {error} wide>
		<Input type="email" bind:value={email} />
	</SettingRow>
	<SettingRow label="About" wide>
		<Textarea bind:value={about} />
	</SettingRow>
	<SettingRow label="Text size" wide>
		<SegmentedControl
			label="Text size"
			items={[
				{ value: 'small', label: 'Small' },
				{ value: 'medium', label: 'Medium' },
				{ value: 'large', label: 'Large' }
			]}
			bind:value={size}
		/>
	</SettingRow>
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
	<SettingRow label="Play a sound for new messages" description="Saved at once" {saved}>
		<Checkbox bind:checked={sound} onclick={save} />
	</SettingRow>
	<SettingRow label="Username" description="Only an admin can change it">robin</SettingRow>
	<SettingRow label="Devices" description="Front desk computer, a phone and 2 more">
		<Button>Manage</Button>
	</SettingRow>
</div>
