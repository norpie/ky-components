<script lang="ts">
	import { Button, IconButton } from 'ky-components';
	import GearIcon from 'phosphor-svelte/lib/GearIcon';
</script>

<div class="flex flex-wrap items-center gap-6">
	<div class="flex items-center gap-2">
		<IconButton label="Small" icon={GearIcon} size="sm" />
		<IconButton label="Medium" icon={GearIcon} size="md" />
		<IconButton label="Large" icon={GearIcon} />
	</div>
	<div class="flex items-center gap-2">
		<Button>Save</Button>
		<IconButton label="Settings" icon={GearIcon} size="md" />
	</div>
</div>
