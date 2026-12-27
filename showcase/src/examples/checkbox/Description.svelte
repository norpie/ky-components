<script lang="ts">
	import { Checkbox, Field } from 'ky-components';
</script>

<div class="flex max-w-72 flex-col gap-4">
	<Checkbox label="Weekly summary" description="One email on Monday with the week before." />
	<Checkbox label="Tell me when an order is filled, cancelled or has been open for a week" />
	<Field label="Emails" hint="Sent to your account's address." error="Choose at least one.">
		<Checkbox label="Product news" description="A few times a year." />
	</Field>
	<div class="flex gap-6">
		<Checkbox aria-label="First row" />
		<Checkbox aria-label="Second row" />
	</div>
</div>
