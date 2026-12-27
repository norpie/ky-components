<script lang="ts">
	import { Checkbox, SavedMark } from 'ky-components';

	let sound = $state(false);
	let saved = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;

	function save() {
		saved = false;
		clearTimeout(timer);
		timer = setTimeout(() => (saved = true), 400);
	}
</script>

<div class="flex items-center justify-end gap-3">
	<SavedMark {saved} />
	<Checkbox bind:checked={sound} label="Play a sound for new messages" onclick={save} />
</div>
