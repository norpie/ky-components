import type { WorldCamera } from './types.js';

/**
 * BlueMap v5.18 lowres tiles drawn with WebGL2, ported from the `map_lowres` shaders.
 *
 * A tile's PNG is 501×1002: colour on top, and below it red holds block light while green
 * and blue hold height. The metadata half has to reach the shader byte for byte, which is
 * why tiles are decoded with colour-space conversion and premultiplication off.
 */

const TILE_BLOCKS = 500;
const LOD_FACTOR = 5;
const LOD_COUNT = 3;
/** Textures kept on the GPU. Each is 501×1002 RGBA, about 2 MB. */
const MAX_TEXTURES = 128;
const MAX_IN_FLIGHT = 8;
/** BlueMap's camera field of view, which turns a zoom into the distance its shaders fade by. */
const FOV_RADIANS = (75 * Math.PI) / 180;

interface Manifest {
	minX: number;
	minZ: number;
	maxX: number;
	maxZ: number;
}

interface Settings {
	sunlight: number;
	ambient: number;
	voidColor: [number, number, number];
}

type Tile = { state: 'loading' } | { state: 'missing' } | { state: 'ready'; texture: WebGLTexture };

const VERTEX = `#version 300 es
in vec2 a_corner;
uniform vec2 u_origin;
uniform float u_scale;
uniform vec2 u_center;
uniform float u_bpp;
uniform vec2 u_viewport;
out vec2 v_local;
void main() {
	vec2 local = mix(vec2(0.5), vec2(501.5), a_corner);
	vec2 screen = (u_origin + local * u_scale - u_center) / u_bpp / (u_viewport * 0.5);
	gl_Position = vec4(screen.x, -screen.y, 0.0, 1.0);
	v_local = local;
}`;

function fragment(lod: number): string {
	return `#version 300 es
precision highp float;
#define BLUE_MAP_LOD ${lod}.0
#define BLUE_MAP_LOD_SCALE ${LOD_FACTOR ** (lod - 1)}.0
uniform sampler2D u_tile;
uniform vec4 u_scene; // distance, sunlight strength, ambient light
uniform vec3 u_void;
in vec2 v_local;
out vec4 fragColor;

float metaToHeight(vec4 meta) {
	float value = meta.g * 65280.0 + meta.b * 255.0;
	return value >= 32768.0 ? -(65535.0 - value) : value;
}
float metaToLight(vec4 meta) { return meta.r * 255.0; }
vec4 colorAt(vec2 pos) {
	return texelFetch(u_tile, ivec2(int(clamp(floor(pos.x), 0.0, 500.0)), int(clamp(floor(pos.y), 0.0, 500.0))), 0);
}
vec4 metaAt(vec2 pos) {
	return texelFetch(u_tile, ivec2(int(clamp(floor(pos.x), 0.0, 500.0)), int(clamp(floor(pos.y), 0.0, 500.0)) + 501), 0);
}

void main() {
	float distance = u_scene.x;
	vec2 pos = v_local;
	vec4 color = colorAt(pos);
	if (distance < 800.0 && color.a == 0.0) discard;

	vec4 meta = metaAt(pos);
	float height = metaToHeight(meta);
	if (BLUE_MAP_LOD > 1.0 && distance - height < 10.0 * BLUE_MAP_LOD_SCALE * BLUE_MAP_LOD) discard;
	float heightX = metaToHeight(metaAt(pos + vec2(1.0, 0.0)));
	float heightZ = metaToHeight(metaAt(pos + vec2(0.0, 1.0)));
	float heightDiff = ((height - heightX) + (height - heightZ)) / BLUE_MAP_LOD_SCALE;
	float shade = clamp(heightDiff * 0.06, -0.2, 0.04);

	float ao = 0.0;
	float aoStrength = 0.0;
	float distFac = smoothstep(200.0, 600.0, distance);
	if (BLUE_MAP_LOD == 1.0) {
		aoStrength = 1.0 - distFac;
		if (aoStrength > 0.0) {
			const float r = 3.0;
			const float stepSize = 0.2;
			const float amount = stepSize / r * 0.1;
			for (float vx = -r; vx <= r; vx++) {
				for (float vz = -r; vz <= r; vz++) {
					if (height - metaToHeight(metaAt(pos + vec2(vx, vz) * stepSize)) < 0.0) ao -= amount;
				}
			}
		}
	}
	color.rgb += mix(shade, shade * 0.3 + ao, aoStrength);
	float light = mix(metaToLight(meta), 15.0, u_scene.y);
	color.rgb *= mix(u_scene.z, 1.0, light / 15.0);

	vec3 adjustedVoid = u_void * max(u_scene.y * u_scene.y, u_scene.z);
	fragColor = vec4(mix(adjustedVoid, color.rgb, color.a), 1.0);
}`;
}

/** BlueMap splits each coordinate's digits into directories: 12 is `1/2`, -3 is `-3`. */
function pathNumber(value: number): string {
	return (value < 0 ? '-' : '') + String(Math.abs(value)).split('').join('/');
}

export function tileBlocks(lod: number): number {
	return TILE_BLOCKS * LOD_FACTOR ** (lod - 1);
}

/**
 * Finer layers are drawn over coarser ones while they are worth their texels: LOD 1 holds
 * a block per texel and LOD 2 five, so each stops being drawn once a screen pixel covers
 * more than about two and a half of them.
 */
function lodsFor(blocksPerPixel: number): number[] {
	const lods = [3];
	if (blocksPerPixel < 12.5) lods.push(2);
	if (blocksPerPixel < 2.5) lods.push(1);
	return lods;
}

export class LowresRenderer {
	private readonly programs = new Map<number, WebGLProgram>();
	private readonly corners: WebGLBuffer;
	private readonly vao: WebGLVertexArrayObject;
	private readonly tiles = new Map<string, Tile>();
	private readonly queue: { key: string; lod: number; x: number; z: number }[] = [];
	private inFlight = 0;
	private manifest: Manifest | null = null;
	private settings: Settings = { sunlight: 1, ambient: 0.1, voidColor: [0, 0, 0] };
	private disposed = false;

	constructor(
		private readonly gl: WebGL2RenderingContext,
		private readonly base: string,
		private readonly changed: () => void
	) {
		for (let lod = 1; lod <= LOD_COUNT; lod++) this.programs.set(lod, this.program(fragment(lod)));
		this.corners = gl.createBuffer()!;
		gl.bindBuffer(gl.ARRAY_BUFFER, this.corners);
		gl.bufferData(
			gl.ARRAY_BUFFER,
			new Float32Array([0, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1, 1]),
			gl.STATIC_DRAW
		);
		this.vao = gl.createVertexArray()!;
		gl.bindVertexArray(this.vao);
		gl.enableVertexAttribArray(0);
		gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
		gl.bindVertexArray(null);
		void this.loadPackage();
	}

	/** The package's world bounds, once its manifest has loaded. */
	bounds(): Manifest | null {
		return this.manifest;
	}

	draw(camera: WorldCamera, width: number, height: number): void {
		const gl = this.gl;
		gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
		const [r, g, b] = this.settings.voidColor;
		gl.clearColor(r, g, b, 1);
		gl.clear(gl.COLOR_BUFFER_BIT);
		if (!this.manifest) return;

		const distance = (camera.blocksPerPixel * height) / (2 * Math.tan(FOV_RADIANS / 2));
		const halfWidth = (width / 2) * camera.blocksPerPixel;
		const halfHeight = (height / 2) * camera.blocksPerPixel;
		const wanted = new Set<string>();

		gl.bindVertexArray(this.vao);
		for (const lod of lodsFor(camera.blocksPerPixel)) {
			const program = this.programs.get(lod)!;
			gl.useProgram(program);
			const scale = LOD_FACTOR ** (lod - 1);
			const size = tileBlocks(lod);
			const minX = Math.max(camera.x - halfWidth, this.manifest.minX);
			const maxX = Math.min(camera.x + halfWidth, this.manifest.maxX);
			const minZ = Math.max(camera.z - halfHeight, this.manifest.minZ);
			const maxZ = Math.min(camera.z + halfHeight, this.manifest.maxZ);

			gl.uniform2f(gl.getUniformLocation(program, 'u_center'), camera.x, camera.z);
			gl.uniform1f(gl.getUniformLocation(program, 'u_bpp'), camera.blocksPerPixel);
			gl.uniform2f(gl.getUniformLocation(program, 'u_viewport'), width, height);
			gl.uniform1f(gl.getUniformLocation(program, 'u_scale'), scale);
			gl.uniform4f(
				gl.getUniformLocation(program, 'u_scene'),
				distance,
				this.settings.sunlight,
				this.settings.ambient,
				lod
			);
			gl.uniform3f(gl.getUniformLocation(program, 'u_void'), r, g, b);
			gl.uniform1i(gl.getUniformLocation(program, 'u_tile'), 0);
			const origin = gl.getUniformLocation(program, 'u_origin');

			for (let tz = Math.floor(minZ / size); tz <= Math.floor(maxZ / size); tz++) {
				for (let tx = Math.floor(minX / size); tx <= Math.floor(maxX / size); tx++) {
					const key = `${lod}/${tx}/${tz}`;
					wanted.add(key);
					const tile = this.tiles.get(key);
					if (!tile) {
						this.request(key, lod, tx, tz, camera);
						continue;
					}
					if (tile.state !== 'ready') continue;
					// Re-inserting keeps the map in least-recently-drawn order for eviction.
					this.tiles.delete(key);
					this.tiles.set(key, tile);
					gl.activeTexture(gl.TEXTURE0);
					gl.bindTexture(gl.TEXTURE_2D, tile.texture);
					gl.uniform2f(origin, tx * size, tz * size);
					gl.drawArrays(gl.TRIANGLES, 0, 6);
				}
			}
		}
		gl.bindVertexArray(null);
		this.queue.splice(0, this.queue.length, ...this.queue.filter((item) => wanted.has(item.key)));
		this.evict(wanted);
		this.pump();
	}

	dispose(): void {
		this.disposed = true;
		const gl = this.gl;
		for (const tile of this.tiles.values())
			if (tile.state === 'ready') gl.deleteTexture(tile.texture);
		this.tiles.clear();
		for (const program of this.programs.values()) gl.deleteProgram(program);
		gl.deleteBuffer(this.corners);
		gl.deleteVertexArray(this.vao);
	}

	private async loadPackage(): Promise<void> {
		const [manifest, settings] = await Promise.all([
			fetch(`${this.base}/manifest.json`).then((r) => (r.ok ? r.json() : null)),
			fetch(`${this.base}/settings.json`).then((r) => (r.ok ? r.json() : null))
		]).catch(() => [null, null]);
		if (this.disposed || !manifest) return;
		this.manifest = manifest as Manifest;
		if (settings) {
			const voidColor = (settings.voidColor ?? [0, 0, 0]) as number[];
			this.settings = {
				sunlight: settings.skyLight ?? 1,
				ambient: settings.ambientLight ?? 0.1,
				voidColor: [voidColor[0] ?? 0, voidColor[1] ?? 0, voidColor[2] ?? 0]
			};
		}
		this.changed();
	}

	private request(key: string, lod: number, x: number, z: number, camera: WorldCamera): void {
		if (this.queue.some((item) => item.key === key)) return;
		this.queue.push({ key, lod, x, z });
		const size = tileBlocks(lod);
		const away = (item: { lod: number; x: number; z: number }) =>
			item.lod * 1e9 +
			Math.hypot((item.x + 0.5) * size - camera.x, (item.z + 0.5) * size - camera.z);
		// Coarse layers first, then centre-first within a layer, so the view fills in fast.
		this.queue.sort((a, b) => away(a) - away(b));
	}

	private pump(): void {
		while (this.inFlight < MAX_IN_FLIGHT && this.queue.length > 0) {
			const { key, lod, x, z } = this.queue.shift()!;
			this.tiles.set(key, { state: 'loading' });
			this.inFlight++;
			void this.load(key, lod, x, z).finally(() => {
				this.inFlight--;
				if (!this.disposed) this.changed();
			});
		}
	}

	private async load(key: string, lod: number, x: number, z: number): Promise<void> {
		try {
			const response = await fetch(
				`${this.base}/lowres/${lod}/x${pathNumber(x)}/z${pathNumber(z)}.png`
			);
			if (!response.ok) {
				this.tiles.set(key, { state: 'missing' });
				return;
			}
			const image = await createImageBitmap(await response.blob(), {
				colorSpaceConversion: 'none',
				premultiplyAlpha: 'none'
			});
			if (this.disposed || !this.tiles.has(key)) {
				image.close();
				return;
			}
			const gl = this.gl;
			const texture = gl.createTexture()!;
			gl.bindTexture(gl.TEXTURE_2D, texture);
			gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
			gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
			gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, image);
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
			image.close();
			this.tiles.set(key, { state: 'ready', texture });
		} catch {
			// A network failure is not a missing tile; forgetting it lets the next frame retry.
			this.tiles.delete(key);
		}
	}

	private evict(wanted: Set<string>): void {
		let ready = 0;
		for (const tile of this.tiles.values()) if (tile.state === 'ready') ready++;
		for (const [key, tile] of this.tiles) {
			if (ready <= MAX_TEXTURES) break;
			if (tile.state !== 'ready' || wanted.has(key)) continue;
			this.gl.deleteTexture(tile.texture);
			this.tiles.delete(key);
			ready--;
		}
	}

	private program(fragmentSource: string): WebGLProgram {
		const gl = this.gl;
		const program = gl.createProgram()!;
		for (const [type, source] of [
			[gl.VERTEX_SHADER, VERTEX],
			[gl.FRAGMENT_SHADER, fragmentSource]
		] as const) {
			const shader = gl.createShader(type)!;
			gl.shaderSource(shader, source);
			gl.compileShader(shader);
			if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
				throw new Error(`World map shader failed: ${gl.getShaderInfoLog(shader)}`);
			}
			gl.attachShader(program, shader);
		}
		gl.bindAttribLocation(program, 0, 'a_corner');
		gl.linkProgram(program);
		if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
			throw new Error(`World map program failed: ${gl.getProgramInfoLog(program)}`);
		}
		return program;
	}
}
