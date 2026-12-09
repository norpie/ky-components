<script lang="ts">
	import { WorldMap, type MapLayer, type WorldCamera } from 'ky-components';

	let camera = $state<WorldCamera>({ x: 0, z: 0, blocksPerPixel: 2 });
	let hovered = $state('none');

	const layers: MapLayer[] = [
		{
			id: 'shops',
			features: [
				{ id: 'a', kind: 'point', x: -120, z: 60, color: 'amber', label: 'Shop A', radius: 5 },
				{ id: 'b', kind: 'point', x: 160, z: -90, color: 'purple', label: 'Stop B', radius: 5 }
			]
		},
		{
			id: 'routes',
			features: [
				{
					id: 'route',
					kind: 'line',
					color: 'green',
					label: 'Route',
					width: 2,
					points: [
						[-120, 60],
						[0, 0],
						[160, -90]
					]
				},
				{
					id: 'zone',
					kind: 'polygon',
					color: 'red',
					label: 'Zone',
					points: [
						[-300, -250],
						[-180, -250],
						[-180, -150],
						[-300, -150]
					]
				}
			]
		}
	];
</script>

<WorldMap
	tiles="/map-tiles/overview"
	bind:camera
	{layers}
	onhover={(hit) => (hovered = hit?.feature.label ?? 'none')}
	label="Overview"
	class="h-96 rounded-panel"
/>
<p class="mt-3 text-xs text-ink-muted">
	Hovering: {hovered}. Camera: {Math.round(camera.x)}, {Math.round(camera.z)}.
</p>
