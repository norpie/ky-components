// Made-up pictures, drawn as SVG so that the examples load nothing.

interface Scene {
	sky: string;
	sun: string;
	hill: string;
	ground: string;
}

const scenes = {
	noon: { sky: '#8ec9e8', sun: '#fff4bf', hill: '#4f8a5b', ground: '#2f5d43' },
	dusk: { sky: '#d9745a', sun: '#ffd28a', hill: '#6d3b5e', ground: '#35213f' },
	night: { sky: '#1d2a4d', sun: '#e8ecf5', hill: '#2c4263', ground: '#121a30' },
	sand: { sky: '#e9d7b0', sun: '#fffaf0', hill: '#c8955a', ground: '#8a5a36' },
	snow: { sky: '#fbfcfe', sun: '#ffffff', hill: '#eef2f8', ground: '#f6f8fb' }
} satisfies Record<string, Scene>;

export type SceneName = keyof typeof scenes;

/** A landscape `width` by `height` pixels, as a data URL. */
export function picture(scene: SceneName, width = 1600, height = 1000): string {
	const { sky, sun, hill, ground } = scenes[scene];
	const x = (share: number) => Math.round(width * share);
	const y = (share: number) => Math.round(height * share);
	const r = Math.round(Math.min(width, height) * 0.11);
	const svg = [
		`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">`,
		`<rect width="${width}" height="${height}" fill="${sky}"/>`,
		`<circle cx="${x(0.72)}" cy="${y(0.3)}" r="${r}" fill="${sun}"/>`,
		`<path d="M0 ${y(0.66)} Q${x(0.24)} ${y(0.38)} ${x(0.5)} ${y(0.64)} T${width} ${y(0.56)} V${height} H0Z" fill="${hill}"/>`,
		`<path d="M0 ${y(0.8)} Q${x(0.34)} ${y(0.66)} ${x(0.68)} ${y(0.82)} T${width} ${y(0.76)} V${height} H0Z" fill="${ground}"/>`,
		'</svg>'
	].join('');
	return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
