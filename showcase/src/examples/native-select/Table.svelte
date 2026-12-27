<script lang="ts">
	import { NativeSelect } from 'ky-components';

	const columns = ['Rest', 'Hover', 'Focus', 'Invalid', 'Disabled'];
	const sizes = ['md', 'sm'] as const;
	const items = [{ value: 'pine', label: 'Pine' }];
</script>

<div class="overflow-x-auto p-1">
	<div class="grid min-w-lg grid-cols-5 items-center gap-3 text-center">
		{#each columns as column (column)}
			<span class="text-sm text-ink-muted">{column}</span>
		{/each}
		{#each sizes as size (size)}
			<NativeSelect {size} {items} label="Rest {size}" />
			<NativeSelect {size} {items} label="Hover {size}" data-show="hover" />
			<NativeSelect {size} {items} label="Focus {size}" data-show="focus" />
			<NativeSelect {size} {items} label="Invalid {size}" aria-invalid="true" />
			<NativeSelect {size} {items} label="Disabled {size}" disabled />
		{/each}
	</div>
</div>
