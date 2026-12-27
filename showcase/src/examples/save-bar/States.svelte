<script lang="ts">
	import { SaveBar } from 'ky-components';

	const nothing = () => {};
</script>

<!-- Each box holds its own bar, which on a phone would otherwise be docked to the window. -->
<div class="flex flex-col gap-4">
	<div class="[contain:layout]">
		<SaveBar dirty text="Unsaved changes to your profile" ondiscard={nothing} />
	</div>
	<div class="[contain:layout]">
		<SaveBar dirty busy text="Saving your profile" shortText="Saving" ondiscard={nothing} />
	</div>
	<div class="[contain:layout]">
		<SaveBar
			dirty
			error="Could not reach the server. Your changes are still here."
			ondiscard={nothing}
		/>
	</div>
</div>
