import type { MapColor, MapFeature, MapLayer, WorldCamera } from './types.js';

const HIT_SLOP = 4;

/** What a canvas can use for a token. Custom properties hold `light-dark()`, which only an element resolves. */
export class TokenColors {
	private readonly cache = new Map<MapColor, string>();

	constructor(private readonly probe: HTMLElement) {}

	get(color: MapColor): string {
		let value = this.cache.get(color);
		if (!value) {
			this.probe.style.color = `var(--color-${color})`;
			value = getComputedStyle(this.probe).color;
			this.cache.set(color, value);
		}
		return value;
	}

	clear(): void {
		this.cache.clear();
	}
}

export function toScreen(camera: WorldCamera, width: number, height: number, x: number, z: number) {
	return [
		width / 2 + (x - camera.x) / camera.blocksPerPixel,
		height / 2 + (z - camera.z) / camera.blocksPerPixel
	] as const;
}

export function drawLayers(
	context: CanvasRenderingContext2D,
	layers: MapLayer[],
	camera: WorldCamera,
	width: number,
	height: number,
	colors: TokenColors,
	hovered: MapFeature | null
): void {
	context.clearRect(0, 0, width, height);
	for (const layer of layers) {
		if (layer.visible === false) continue;
		for (const feature of layer.features) {
			const colour = colors.get(feature.color);
			const lit = feature === hovered;
			context.strokeStyle = colour;
			context.fillStyle = colour;
			if (feature.kind === 'point') {
				const [sx, sy] = toScreen(camera, width, height, feature.x, feature.z);
				if (sx < -20 || sy < -20 || sx > width + 20 || sy > height + 20) continue;
				const radius = (feature.radius ?? 4) + (lit ? 2 : 0);
				context.beginPath();
				context.arc(sx, sy, radius, 0, Math.PI * 2);
				context.fill();
				context.lineWidth = 1.5;
				context.strokeStyle = colors.get('white');
				context.stroke();
			} else {
				context.beginPath();
				feature.points.forEach(([x, z], index) => {
					const [sx, sy] = toScreen(camera, width, height, x, z);
					if (index === 0) context.moveTo(sx, sy);
					else context.lineTo(sx, sy);
				});
				if (feature.kind === 'polygon') {
					context.closePath();
					context.globalAlpha = lit ? 0.35 : 0.18;
					context.fill();
					context.globalAlpha = 1;
					context.lineWidth = lit ? 2.5 : 1.5;
				} else {
					context.lineWidth = (feature.width ?? 2) + (lit ? 1.5 : 0);
					context.lineJoin = 'round';
					context.lineCap = 'round';
				}
				context.stroke();
			}
		}
	}
}

/** The feature under a CSS pixel: the topmost layer first, and points before lines before areas. */
export function featureAt(
	layers: MapLayer[],
	camera: WorldCamera,
	width: number,
	height: number,
	px: number,
	py: number
): { layer: MapLayer; feature: MapFeature } | null {
	for (const kind of ['point', 'line', 'polygon'] as const) {
		for (let l = layers.length - 1; l >= 0; l--) {
			const layer = layers[l];
			if (layer.visible === false) continue;
			for (let f = layer.features.length - 1; f >= 0; f--) {
				const feature = layer.features[f];
				if (feature.kind !== kind) continue;
				if (hits(feature, camera, width, height, px, py)) return { layer, feature };
			}
		}
	}
	return null;
}

function hits(
	feature: MapFeature,
	camera: WorldCamera,
	width: number,
	height: number,
	px: number,
	py: number
): boolean {
	if (feature.kind === 'point') {
		const [sx, sy] = toScreen(camera, width, height, feature.x, feature.z);
		return Math.hypot(sx - px, sy - py) <= (feature.radius ?? 4) + HIT_SLOP;
	}
	const screen = feature.points.map(([x, z]) => toScreen(camera, width, height, x, z));
	if (feature.kind === 'line') {
		const reach = (feature.width ?? 2) / 2 + HIT_SLOP;
		for (let i = 1; i < screen.length; i++) {
			if (segmentDistance(px, py, screen[i - 1], screen[i]) <= reach) return true;
		}
		return false;
	}
	let inside = false;
	for (let i = 0, j = screen.length - 1; i < screen.length; j = i++) {
		const [xi, yi] = screen[i];
		const [xj, yj] = screen[j];
		if (yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi) inside = !inside;
	}
	return inside;
}

function segmentDistance(
	px: number,
	py: number,
	[ax, ay]: readonly [number, number],
	[bx, by]: readonly [number, number]
): number {
	const dx = bx - ax;
	const dy = by - ay;
	const length = dx * dx + dy * dy;
	const t = length === 0 ? 0 : Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / length));
	return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}
