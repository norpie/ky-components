<script lang="ts">
	import { Donut, type Slice } from 'ky-components/charts';

	const one: Slice[] = [{ id: 'rain', label: 'Rain', value: 12 }];
	const tiny: Slice[] = [
		{ id: 'sun', label: 'Sunshine', value: 9970 },
		{ id: 'hail', label: 'Hail', value: 30 }
	];
	const format = (value: number) => `${value} h`;
</script>

<div class="flex flex-wrap justify-center gap-6">
	<Donut slices={one} label="One slice" {format} class="size-32" />
	<Donut slices={[]} label="No slices" {format} class="size-32" />
	<Donut slices={tiny} label="A tiny slice" {format} class="size-32" />
</div>
