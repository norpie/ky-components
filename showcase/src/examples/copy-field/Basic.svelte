<script lang="ts">
	import { CopyField, Field } from 'ky-components';
</script>

<div class="flex w-96 max-w-full flex-col gap-4">
	<Field label="Payment reference" hint="Put it in the memo of the bank transfer">
		<CopyField value="KY-7Q4M2XRA" />
	</Field>
	<Field label="Deposit memo">
		<CopyField value="KY deposit 7Q4M2XRA for member account 000412, exchange wallet" />
	</Field>
</div>
