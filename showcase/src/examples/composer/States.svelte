<script lang="ts">
	import { Composer } from 'ky-components/chat';

	let blocked = $state('Could the tenors come ten minutes early?');
	let failed = $state('The programme is ready for printing.');
	const nothing = () => {};
</script>

<div class="grid w-120 max-w-full gap-6">
	<Composer label="Empty message" placeholder="Nothing typed yet" onsend={nothing} />
	<Composer
		label="Blocked message"
		bind:value={blocked}
		blocked="You can post again after the concert, at 21:00."
		onsend={nothing}
	/>
	<Composer label="Message being sent" value="Two rye loaves, please." sending onsend={nothing} />
	<Composer
		label="Disabled message"
		value="You are offline. This text can still be selected and copied."
		disabled
		blocked="Offline. The message is kept until you are back."
		onsend={nothing}
	/>
	<Composer
		label="Message that failed"
		bind:value={failed}
		error="The message was not sent. Check your connection and try again."
		onsend={nothing}
	/>
</div>
