import type { MapColor, MapFeature, MapLayer, WorldCamera } from './types.js';

const HIT_SLOP = 4;

// Lines and outlines sit on a pale halo and points inside a dark ring, so each reads on
// forest, water, sand and snow alike, whatever its own colour.
const CASING = 'rgb(255 255 255 / 80%)';
const CASING_EXTRA = 3;
const POINT_RING = 'rgb(0 0 0 / 55%)';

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

interface Bounds {
	minX: number;
	minZ: number;
	maxX: number;
	maxZ: number;
}

/** A layer's polygons as one world-space path per colour, built once per features array. */
interface Prepared {
	areas: Map<MapColor, Path2D>;
	bounds: Map<MapFeature, Bounds>;
}

const prepared = new WeakMap<MapFeature[], Prepared>();

function prepare(features: MapFeature[]): Prepared {
	let cached = prepared.get(features);
	if (cached) return cached;
	cached = { areas: new Map(), bounds: new Map() };
	for (const feature of features) {
		if (feature.kind === 'point') continue;
		let minX = Infinity;
		let minZ = Infinity;
		let maxX = -Infinity;
		let maxZ = -Infinity;
		for (const [x, z] of feature.points) {
			minX = Math.min(minX, x);
			minZ = Math.min(minZ, z);
			maxX = Math.max(maxX, x);
			maxZ = Math.max(maxZ, z);
		}
		cached.bounds.set(feature, { minX, minZ, maxX, maxZ });
		if (feature.kind !== 'polygon' || feature.points.length < 3) continue;
		let path = cached.areas.get(feature.color);
		if (!path) {
			path = new Path2D();
			cached.areas.set(feature.color, path);
		}
		trace(path, feature.points);
		path.closePath();
	}
	prepared.set(features, cached);
	return cached;
}

function trace(path: Path2D | CanvasRenderingContext2D, points: [number, number][]): void {
	points.forEach(([x, z], index) => {
		if (index === 0) path.moveTo(x, z);
		else path.lineTo(x, z);
	});
}

/** Maps world blocks onto the canvas, on top of whatever device-pixel scale it already has. */
function toWorld(
	context: CanvasRenderingContext2D,
	camera: WorldCamera,
	width: number,
	height: number
): void {
	const scale = 1 / camera.blocksPerPixel;
	context.transform(
		scale,
		0,
		0,
		scale,
		width / 2 - camera.x * scale,
		height / 2 - camera.z * scale
	);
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
	const view = {
		minX: camera.x - (width / 2 + 20) * camera.blocksPerPixel,
		maxX: camera.x + (width / 2 + 20) * camera.blocksPerPixel,
		minZ: camera.z - (height / 2 + 20) * camera.blocksPerPixel,
		maxZ: camera.z + (height / 2 + 20) * camera.blocksPerPixel
	};
	const visible = (box: Bounds | undefined) =>
		!box ||
		(box.maxX >= view.minX &&
			box.minX <= view.maxX &&
			box.maxZ >= view.minZ &&
			box.minZ <= view.maxZ);

	for (const layer of layers) {
		if (layer.visible === false) continue;
		const { areas, bounds } = prepare(layer.features);

		// One fill and one stroke per colour, which is what keeps thousands of polygons smooth.
		context.save();
		toWorld(context, camera, width, height);
		context.lineWidth = 1.5 * camera.blocksPerPixel;
		for (const [color, path] of areas) {
			const colour = colors.get(color);
			context.fillStyle = colour;
			context.globalAlpha = 0.18;
			context.fill(path);
			context.globalAlpha = 1;
			context.lineWidth = (1.5 + CASING_EXTRA) * camera.blocksPerPixel;
			context.strokeStyle = CASING;
			context.stroke(path);
			context.lineWidth = 1.5 * camera.blocksPerPixel;
			context.strokeStyle = colour;
			context.stroke(path);
		}
		if (hovered?.kind === 'polygon' && bounds.has(hovered)) {
			const colour = colors.get(hovered.color);
			context.fillStyle = colour;
			context.strokeStyle = colour;
			context.beginPath();
			trace(context, hovered.points);
			context.closePath();
			context.globalAlpha = 0.35;
			context.fill();
			context.globalAlpha = 1;
			context.lineWidth = (2.5 + CASING_EXTRA) * camera.blocksPerPixel;
			context.strokeStyle = CASING;
			context.stroke();
			context.lineWidth = 2.5 * camera.blocksPerPixel;
			context.strokeStyle = colour;
			context.stroke();
		}
		context.restore();

		for (const feature of layer.features) {
			if (feature.kind !== 'line' || !visible(bounds.get(feature))) continue;
			const lit = feature === hovered;
			context.beginPath();
			feature.points.forEach(([x, z], index) => {
				const [sx, sy] = toScreen(camera, width, height, x, z);
				if (index === 0) context.moveTo(sx, sy);
				else context.lineTo(sx, sy);
			});
			const lineWidth = (feature.width ?? 2) + (lit ? 1.5 : 0);
			context.lineJoin = 'round';
			context.lineCap = 'round';
			context.lineWidth = lineWidth + CASING_EXTRA;
			context.strokeStyle = CASING;
			context.stroke();
			context.lineWidth = lineWidth;
			context.strokeStyle = colors.get(feature.color);
			context.stroke();
		}

		for (const feature of layer.features) {
			if (feature.kind !== 'point') continue;
			const [sx, sy] = toScreen(camera, width, height, feature.x, feature.z);
			if (sx < -20 || sy < -20 || sx > width + 20 || sy > height + 20) continue;
			const radius = (feature.radius ?? 4) + (feature === hovered ? 2 : 0);
			context.fillStyle = colors.get(feature.color);
			context.beginPath();
			context.arc(sx, sy, radius, 0, Math.PI * 2);
			context.lineWidth = 1.5 + CASING_EXTRA;
			context.strokeStyle = POINT_RING;
			context.stroke();
			context.fill();
			context.lineWidth = 1.5;
			context.strokeStyle = colors.get('white');
			context.stroke();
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
	const worldX = camera.x + (px - width / 2) * camera.blocksPerPixel;
	const worldZ = camera.z + (py - height / 2) * camera.blocksPerPixel;
	const reach = (HIT_SLOP + 8) * camera.blocksPerPixel;
	for (const kind of ['point', 'line', 'polygon'] as const) {
		for (let l = layers.length - 1; l >= 0; l--) {
			const layer = layers[l];
			if (layer.visible === false) continue;
			const { bounds } = prepare(layer.features);
			for (let f = layer.features.length - 1; f >= 0; f--) {
				const feature = layer.features[f];
				if (feature.kind !== kind) continue;
				if (feature.kind !== 'point' && !near(bounds.get(feature), worldX, worldZ, reach)) continue;
				if (hits(feature, camera, width, height, px, py)) return { layer, feature };
			}
		}
	}
	return null;
}

function near(box: Bounds | undefined, x: number, z: number, reach: number): boolean {
	return (
		!box ||
		(x >= box.minX - reach &&
			x <= box.maxX + reach &&
			z >= box.minZ - reach &&
			z <= box.maxZ + reach)
	);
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
