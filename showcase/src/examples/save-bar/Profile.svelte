<script lang="ts">
	import {
		createDraft,
		Field,
		Input,
		Page,
		PageHeader,
		SaveBar,
		Section,
		Textarea
	} from 'ky-components';

	const draft = createDraft({
		name: 'Mara Visser',
		title: 'Quartermaster',
		email: 'mara@example.com',
		phone: '',
		street: '14 Harbour Road',
		city: 'Northport',
		about: 'Looks after the north depot.'
	});

	let busy = $state(false);
	let error = $state('');

	function save(event: SubmitEvent) {
		event.preventDefault();
		if (busy) return;
		// Taken before the request, so that what is typed while it runs stays a change.
		const sent = $state.snapshot(draft.value);
		busy = true;
		setTimeout(() => {
			busy = false;
			if (sent.name === 'fail') {
				error = 'Could not reach the server. Your changes are still here.';
				return;
			}
			error = '';
			draft.commit(sent);
		}, 1500);
	}

	function discard() {
		draft.reset();
		error = '';
	}
</script>

<Page as="main" width="narrow">
	<PageHeader title="Profile" summary="How others see you." />
	<form id="profile-form" class="flex flex-col gap-8" onsubmit={save}>
		<Section title="About you" as="h2">
			<div class="flex flex-col gap-3">
				<Field label="Name"><Input bind:value={draft.value.name} /></Field>
				<Field label="Job title"><Input bind:value={draft.value.title} /></Field>
				<Field label="About"><Textarea bind:value={draft.value.about} /></Field>
			</div>
		</Section>
		<Section title="Contact" as="h2">
			<div class="flex flex-col gap-3">
				<Field label="Email"><Input type="email" bind:value={draft.value.email} /></Field>
				<Field label="Phone"><Input type="tel" bind:value={draft.value.phone} /></Field>
				<Field label="Street"><Input bind:value={draft.value.street} /></Field>
				<Field label="City"><Input bind:value={draft.value.city} /></Field>
			</div>
		</Section>
	</form>
	<SaveBar
		dirty={draft.dirty}
		text="Unsaved changes to your profile"
		form="profile-form"
		{busy}
		{error}
		ondiscard={discard}
	/>
</Page>
