<script lang="ts">
	import { Donut, type Slice } from 'ky-components/charts';

	const slices: Slice[] = [
		{ id: 'tomatoes', label: 'Tomatoes', value: 58, href: '#tomatoes' },
		{ id: 'peppers', label: 'Peppers', value: 27, href: '#peppers' },
		{ id: 'herbs', label: 'Herbs', value: 15, href: '#herbs' }
	];
</script>

<Donut
	{slices}
	label="Water used by bed"
	format={(value) => `${value} L`}
	class="mx-auto size-40"
/>
