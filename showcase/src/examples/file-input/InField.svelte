<script lang="ts">
	import { Field, FileInput } from 'ky-components';

	let files = $state<FileList | null>(null);
</script>

<div class="max-w-96">
	<Field
		label="Attachment"
		hint="One file, up to 5 MB"
		required
		error={files?.length ? null : 'Choose a file to attach.'}
	>
		<FileInput bind:files name="attachment" />
	</Field>
</div>
