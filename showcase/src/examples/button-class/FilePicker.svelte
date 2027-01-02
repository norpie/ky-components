<script lang="ts">
	import { buttonClass, cn } from 'ky-components';
	import ImageIcon from 'phosphor-svelte/lib/ImageIcon';

	let chosen = $state<string>();
</script>

<div class="flex flex-col gap-3">
	<div class="flex flex-wrap items-center gap-3">
		<label class={cn(buttonClass({ variant: 'primary' }), 'relative gap-2')}>
			<ImageIcon weight="light" size={16} aria-hidden="true" />
			Choose a picture
			<input
				type="file"
				accept="image/*"
				class="sr-only top-0 left-0"
				onchange={(event) => (chosen = event.currentTarget.files?.[0]?.name)}
			/>
		</label>
		<span class="min-w-0 text-sm wrap-anywhere text-ink-muted">{chosen ?? 'No file chosen'}</span>
	</div>
	<div class="flex flex-wrap gap-3">
		<label class={cn(buttonClass({ variant: 'primary' }), 'relative gap-2')} data-show="focus">
			<ImageIcon weight="light" size={16} aria-hidden="true" />
			Choose a picture
			<input type="file" accept="image/*" class="sr-only top-0 left-0" />
		</label>
		<label class={cn(buttonClass({ variant: 'primary', disabled: true }), 'relative gap-2')}>
			<ImageIcon weight="light" size={16} aria-hidden="true" />
			Choose a picture
			<input type="file" accept="image/*" class="sr-only top-0 left-0" disabled />
		</label>
	</div>
</div>
