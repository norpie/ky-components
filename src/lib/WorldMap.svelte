<script lang="ts">
	import { onMount } from 'svelte';
	import { cn } from './cn.js';
	import type { MapFeature, MapLayer, WorldCamera } from './types.js';
	import { LowresRenderer } from './worldMapGl.js';
	import { TokenColors, drawLayers, featureAt } from './worldMapLayers.js';

	interface Props {
		/**
		 * Where one unpacked map package is served, without a trailing slash:
		 * `/map-tiles/overview`. Its `manifest.json`, `settings.json` and `lowres/` are
		 * read from under it.
		 */
		tiles: string;
		camera?: WorldCamera;
		layers?: MapLayer[];
		onhover?: (hit: { layer: MapLayer; feature: MapFeature } | null) => void;
		onselect?: (hit: { layer: MapLayer; feature: MapFeature }) => void;
		class?: string;
		/** The accessible name. */
		label?: string;
	}

	let {
		tiles,
		camera = $bindable({ x: 0, z: 0, blocksPerPixel: 4 }),
		layers = [],
		onhover,
		onselect,
		class: className,
		label = 'World map'
	}: Props = $props();

	const MIN_BLOCKS_PER_PIXEL = 0.125;
	const MAX_BLOCKS_PER_PIXEL = 64;
	/** Pointer travel past this is a pan rather than a click. */
	const CLICK_SLOP = 3;
	const KEY_PAN = 64;

	let container: HTMLDivElement;
	let terrain: HTMLCanvasElement;
	let overlay: HTMLCanvasElement;
	let probe: HTMLSpanElement;
	let width = $state(0);
	let height = $state(0);
	let hovered = $state.raw<{ layer: MapLayer; feature: MapFeature } | null>(null);
	let cursor = $state({ x: 0, y: 0 });
	let failed = $state(false);

	let renderer: LowresRenderer | null = null;
	let colors: TokenColors | null = null;
	let frame = 0;
	let drag: { id: number; x: number; y: number; moved: boolean } | null = null;

	function redraw() {
		if (frame) return;
		frame = requestAnimationFrame(() => {
			frame = 0;
			if (!width || !height) return;
			renderer?.draw(camera, width, height);
			const context = overlay.getContext('2d');
			if (context && colors) {
				context.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
				drawLayers(context, layers, camera, width, height, colors, hovered?.feature ?? null);
			}
		});
	}

	onMount(() => {
		colors = new TokenColors(probe);
		const gl = terrain.getContext('webgl2', { antialias: false, premultipliedAlpha: false });
		if (!gl) {
			failed = true;
			return;
		}

		const resize = new ResizeObserver(([entry]) => {
			width = entry.contentRect.width;
			height = entry.contentRect.height;
			for (const canvas of [terrain, overlay]) {
				canvas.width = Math.round(width * devicePixelRatio);
				canvas.height = Math.round(height * devicePixelRatio);
			}
			redraw();
		});
		resize.observe(container);

		// A theme switch changes what every token resolves to.
		const retheme = () => {
			colors?.clear();
			redraw();
		};
		const scheme = matchMedia('(prefers-color-scheme: dark)');
		scheme.addEventListener('change', retheme);
		const attributes = new MutationObserver(retheme);
		attributes.observe(document.documentElement, { attributeFilter: ['data-theme'] });

		return () => {
			resize.disconnect();
			scheme.removeEventListener('change', retheme);
			attributes.disconnect();
			cancelAnimationFrame(frame);
		};
	});

	$effect(() => {
		if (failed || !terrain) return;
		const gl = terrain.getContext('webgl2');
		if (!gl) return;
		const current = new LowresRenderer(gl, tiles, redraw);
		renderer = current;
		redraw();
		return () => {
			current.dispose();
			if (renderer === current) renderer = null;
		};
	});

	$effect(() => {
		void camera.x;
		void camera.z;
		void camera.blocksPerPixel;
		void layers;
		void hovered;
		redraw();
	});

	function local(event: PointerEvent | WheelEvent) {
		const rect = container.getBoundingClientRect();
		return { x: event.clientX - rect.left, y: event.clientY - rect.top };
	}

	function zoomAt(factor: number, px: number, py: number) {
		const next = Math.min(
			MAX_BLOCKS_PER_PIXEL,
			Math.max(MIN_BLOCKS_PER_PIXEL, camera.blocksPerPixel * factor)
		);
		const worldX = camera.x + (px - width / 2) * camera.blocksPerPixel;
		const worldZ = camera.z + (py - height / 2) * camera.blocksPerPixel;
		camera = {
			x: worldX - (px - width / 2) * next,
			z: worldZ - (py - height / 2) * next,
			blocksPerPixel: next
		};
	}

	function updateHover(px: number, py: number) {
		const hit = featureAt(layers, camera, width, height, px, py);
		if (hit?.feature !== hovered?.feature) {
			hovered = hit;
			onhover?.(hit);
		}
	}

	function pointerdown(event: PointerEvent) {
		if (event.button !== 0) return;
		container.setPointerCapture(event.pointerId);
		const at = local(event);
		drag = { id: event.pointerId, x: at.x, y: at.y, moved: false };
	}

	function pointermove(event: PointerEvent) {
		const at = local(event);
		cursor = at;
		if (drag && drag.id === event.pointerId) {
			const dx = at.x - drag.x;
			const dy = at.y - drag.y;
			if (!drag.moved && Math.hypot(dx, dy) < CLICK_SLOP) return;
			drag.moved = true;
			camera = {
				...camera,
				x: camera.x - dx * camera.blocksPerPixel,
				z: camera.z - dy * camera.blocksPerPixel
			};
			drag.x = at.x;
			drag.y = at.y;
			return;
		}
		updateHover(at.x, at.y);
	}

	function pointerup(event: PointerEvent) {
		if (!drag || drag.id !== event.pointerId) return;
		const clicked = !drag.moved;
		drag = null;
		if (!clicked) return;
		const at = local(event);
		const hit = featureAt(layers, camera, width, height, at.x, at.y);
		if (hit) onselect?.(hit);
	}

	function pointerleave() {
		if (drag) return;
		if (hovered) onhover?.(null);
		hovered = null;
	}

	function wheel(event: WheelEvent) {
		event.preventDefault();
		const at = local(event);
		zoomAt(Math.pow(1.0015, event.deltaY), at.x, at.y);
	}

	function keydown(event: KeyboardEvent) {
		const step = KEY_PAN * camera.blocksPerPixel;
		const moves: Record<string, [number, number]> = {
			ArrowLeft: [-step, 0],
			ArrowRight: [step, 0],
			ArrowUp: [0, -step],
			ArrowDown: [0, step]
		};
		if (event.key in moves) {
			const [dx, dz] = moves[event.key];
			camera = { ...camera, x: camera.x + dx, z: camera.z + dz };
		} else if (event.key === '+' || event.key === '=') {
			zoomAt(0.8, width / 2, height / 2);
		} else if (event.key === '-') {
			zoomAt(1.25, width / 2, height / 2);
		} else {
			return;
		}
		event.preventDefault();
	}
</script>

<!-- The map takes the caller's size: it fills whatever box `class` gives it. -->
<!-- An application region is how a pannable map takes arrow keys; the linter treats the role as
     non-interactive regardless. -->
<!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions -->
<div
	bind:this={container}
	class={cn(
		'relative overflow-hidden bg-canvas select-none focus-visible:outline-2 focus-visible:outline-purple',
		hovered ? 'cursor-pointer' : 'cursor-grab',
		className
	)}
	role="application"
	aria-label={label}
	tabindex="0"
	onpointerdown={pointerdown}
	onpointermove={pointermove}
	onpointerup={pointerup}
	onpointercancel={pointerup}
	onpointerleave={pointerleave}
	onwheel={wheel}
	onkeydown={keydown}
>
	<canvas bind:this={terrain} class="absolute inset-0 size-full"></canvas>
	<canvas bind:this={overlay} class="absolute inset-0 size-full"></canvas>
	<span bind:this={probe} class="hidden" aria-hidden="true"></span>
	{#if failed}
		<p class="absolute inset-0 grid place-items-center text-sm text-ink-muted">
			This browser cannot draw the map (no WebGL2).
		</p>
	{/if}
	{#if hovered?.feature.label}
		<div
			class="pointer-events-none absolute z-10 max-w-64 rounded-panel bg-surface-raised px-2 py-1 text-xs text-ink shadow-panel"
			style:left="{cursor.x + 12}px"
			style:top="{cursor.y + 12}px"
		>
			{hovered.feature.label}
		</div>
	{/if}
</div>
