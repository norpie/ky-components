<script lang="ts">
	import {
		Button,
		Checkbox,
		createDraft,
		IconButton,
		Input,
		Panel,
		SaveBar,
		SegmentedControl,
		Select,
		SettingRow,
		SettingsLayout,
		SettingsSection
	} from 'ky-components';
	import { CalendarBlankIcon, CheckCircleIcon, DotsThreeIcon } from 'phosphor-svelte';
	import { groups } from './nav.js';

	const profile = createDraft({ name: 'Robin Ashdown', email: 'robin@example.com' });
	let busy = $state(false);
	let failure = $state('');
	const emailError = $derived(
		/@[^@\s]+\.[^@\s]+$/.test(profile.value.email)
			? undefined
			: 'Add the part after the @, such as example.com.'
	);

	let appearance = $state('system');
	let language = $state('en');
	let weekStart = $state('monday');
	let calendar = $state('work');
	let sound = $state(true);
	let soundSaved = $state(false);
	let reopen = $state(false);
	let reopenSaved = $state(false);
	let tested = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;

	function save(event: SubmitEvent) {
		event.preventDefault();
		if (busy || emailError) return;
		// Taken before the request, so that what is typed while it runs stays a change.
		const sent = $state.snapshot(profile.value);
		busy = true;
		setTimeout(() => {
			busy = false;
			if (sent.name === 'fail') {
				failure = 'Could not reach the server. Your changes are still here.';
				return;
			}
			failure = '';
			profile.commit(sent);
		}, 1200);
	}

	function discard() {
		profile.reset();
		failure = '';
	}

	function saveAtOnce(mark: (saved: boolean) => void) {
		mark(false);
		clearTimeout(timer);
		timer = setTimeout(() => mark(true), 400);
	}
</script>

<SettingsLayout as="main" {groups} backHref="/examples/settings-layout/List">
	<form id="profile" novalidate onsubmit={save}>
		<SettingsSection title="Profile">
			<SettingRow label="Display name" description="Shown to others in this workspace" wide>
				<Input bind:value={profile.value.name} autocomplete="off" />
			</SettingRow>
			<SettingRow label="Email" description="For password resets only" error={emailError} wide>
				<Input type="email" bind:value={profile.value.email} autocomplete="off" />
			</SettingRow>
			<SettingRow label="Username" description="Only an admin can change it">robin</SettingRow>
		</SettingsSection>
	</form>

	<SettingsSection title="Signing in">
		<SettingRow label="Password" description="Last changed in March">
			<Button>Change password</Button>
		</SettingRow>
		<SettingRow label="Devices" description="Front desk computer, a phone and 2 more">
			<Button>Manage</Button>
		</SettingRow>
	</SettingsSection>

	<SettingsSection title="This device" description="Kept in this browser.">
		<SettingRow label="Theme" wide>
			<SegmentedControl
				label="Theme"
				items={[
					{ value: 'system', label: 'System' },
					{ value: 'light', label: 'Light' },
					{ value: 'dark', label: 'Dark' }
				]}
				bind:value={appearance}
			/>
		</SettingRow>
		<SettingRow label="Language">
			<Select
				items={[
					{ value: 'en', label: 'English' },
					{ value: 'sv', label: 'Swedish' }
				]}
				bind:value={language}
				class="w-40"
			/>
		</SettingRow>
		<SettingRow label="First day of the week">
			<Select
				items={[
					{ value: 'monday', label: 'Monday' },
					{ value: 'saturday', label: 'Saturday' },
					{ value: 'sunday', label: 'Sunday' }
				]}
				bind:value={weekStart}
				class="w-40"
			/>
		</SettingRow>
		<SettingRow
			label="Play a sound for new messages"
			description="While this window is in the background"
			saved={soundSaved}
		>
			<Checkbox bind:checked={sound} onclick={() => saveAtOnce((value) => (soundSaved = value))} />
		</SettingRow>
		<SettingRow label="Open the last page at start" saved={reopenSaved}>
			<Checkbox
				bind:checked={reopen}
				onclick={() => saveAtOnce((value) => (reopenSaved = value))}
			/>
		</SettingRow>
	</SettingsSection>

	<SettingsSection title="Connections">
		<Panel title="Calendar" description="Connected as robin@example.com" as="h3">
			{#snippet leading()}<CalendarBlankIcon size={32} weight="light" />{/snippet}
			{#snippet action()}<IconButton label="More for the calendar" icon={DotsThreeIcon} />{/snippet}
			{#snippet status()}
				{#if tested}
					<span class="flex items-center gap-1.5 text-xs text-green">
						<CheckCircleIcon size={17} weight="fill" /> The calendar answered in 0.3 s
					</span>
				{/if}
			{/snippet}
			{#snippet footer()}
				<Button onclick={() => (tested = true)}>Test connection</Button>
				<Button>Update now</Button>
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
			<SettingRow label="Last update" description="38 bookings, 3 overlap">Today, 14:20</SettingRow>
		</Panel>
	</SettingsSection>

	<SettingsSection title="Your data">
		<SettingRow label="Messages" description="1,204 sent and received since 2023">
			<Button>Export</Button>
		</SettingRow>
		<SettingRow label="Delete account" description="Removes your bookings, messages and drafts">
			<Button class="text-red">Delete account</Button>
		</SettingRow>
	</SettingsSection>

	<SaveBar
		dirty={profile.dirty}
		text="Unsaved changes to your profile"
		form="profile"
		{busy}
		error={failure}
		ondiscard={discard}
	/>
</SettingsLayout>
