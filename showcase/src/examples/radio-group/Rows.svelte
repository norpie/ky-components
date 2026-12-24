<script lang="ts">
	import { Link, Radio, RadioGroup } from 'ky-components';

	const formats = [
		{ value: 'full', name: 'Full', detail: 'Everything, including the history.' },
		{ value: 'short', name: 'Short', detail: 'The latest entry of each record.' }
	];

	let format = $state('full');
</script>

<RadioGroup bind:value={format} label="Format" class="w-full max-w-96 gap-0">
	{#each formats as { value, name, detail } (value)}
		<div class="flex items-start gap-3 border-t border-line py-2.25 first-of-type:border-t-0">
			<Radio {value} class="min-w-0 flex-1 items-start">
				<span class="block font-medium">{name}</span>
				<span class="block text-xs text-ink-muted">{detail}</span>
			</Radio>
			<Link href="#/radio-group" class="text-xs">Details</Link>
		</div>
	{/each}
</RadioGroup>
