/** Where one picture of an `ImageViewer` is drawn and how far it is zoomed. All in CSS pixels. */

export interface Point {
	x: number;
	y: number;
}

export interface Size {
	width: number;
	height: number;
	/** Only the proportions are known. */
	shapeOnly?: boolean;
}

/** A box in the viewer, measured from its top left corner. */
export interface Rect extends Size {
	left: number;
	top: number;
}

/** A picture smaller than this is made larger, at most `UPSCALE` times. */
const SMALL = 240;
const UPSCALE = 8;
/** The least a finger is given to hit. */
const HIT = 88;

const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));

/** What a loaded `<img>` says of its size. An SVG without one says 0. */
export function sizeOf(img: HTMLImageElement, shapeOnly = false): Size {
	const { naturalWidth: width, naturalHeight: height } = img;
	if (!width || !height) return { width: 1, height: 1, shapeOnly: true };
	return { width, height, shapeOnly };
}

export class PictureView {
	readonly #declared: () => Size | undefined;
	readonly #area: () => Rect;

	/** From the full picture, and from the preview. */
	loaded = $state.raw<Size>();
	previewed = $state.raw<Size>();
	failed = $state(false);

	/** 1 is the whole picture. */
	zoom = $state(1);
	#x = $state(0);
	#y = $state(0);
	/** How far the picture is dragged down, towards closing. */
	pull = $state(0);
	/** Whether the next move is animated, which what follows a finger isn't. */
	smooth = $state(false);

	constructor(declared: () => Size | undefined, area: () => Rect) {
		this.#declared = declared;
		this.#area = area;
	}

	get area(): Rect {
		return this.#area();
	}

	readonly #natural: Size | undefined = $derived.by(
		() => this.#declared() ?? this.loaded ?? this.previewed
	);

	/** The picture at zoom 1: whole, inside the area. */
	readonly size: Size = $derived.by(() => {
		const area = this.#area();
		const natural = this.#natural;
		if (!natural) return { width: area.width, height: area.height };
		const fit = Math.min(area.width / natural.width, area.height / natural.height);
		const longer = Math.max(natural.width, natural.height);
		const own = natural.shapeOnly ? fit : clamp(SMALL / longer, 1, UPSCALE);
		const scale = Math.min(fit, own);
		return { width: natural.width * scale, height: natural.height * scale };
	});

	/** The zoom of a double tap, which fills the area even for a very tall or wide picture. */
	readonly double: number = $derived.by(() => {
		const area = this.#area();
		const natural = this.#natural;
		if (!natural || !area.width || !area.height) return 2.5;
		const across = area.width / natural.width;
		const down = area.height / natural.height;
		return Math.max(2.5, Math.max(across, down) / Math.min(across, down));
	});

	readonly largest: number = $derived.by(() => {
		const natural = this.#natural;
		const real =
			natural && !natural.shapeOnly && this.size.width ? (2 * natural.width) / this.size.width : 0;
		return Math.max(4, this.double, real);
	});

	/** From the middle of the area, kept so that the picture leaves no gap at an edge. */
	readonly x: number = $derived.by(() => {
		const room = Math.max(0, (this.size.width * this.zoom - this.#area().width) / 2);
		return clamp(this.#x, -room, room);
	});
	readonly y: number = $derived.by(() => {
		const room = Math.max(0, (this.size.height * this.zoom - this.#area().height) / 2);
		return clamp(this.#y, -room, room);
	});

	get zoomed(): boolean {
		return this.zoom > 1;
	}

	#middle(): Point {
		const area = this.#area();
		return { x: area.left + area.width / 2, y: area.top + area.height / 2 };
	}

	/** Zooms so that what is under `point` stays there. */
	zoomAt(point: Point | undefined, zoom: number, smooth = false) {
		// Turning the phone can leave the zoom above what is now the largest.
		const next = clamp(zoom, 1, Math.max(this.largest, this.zoom));
		const middle = this.#middle();
		const at = point ?? middle;
		const ratio = next / this.zoom;
		const x = at.x - (at.x - middle.x - this.x) * ratio - middle.x;
		const y = at.y - (at.y - middle.y - this.y) * ratio - middle.y;
		this.smooth = smooth;
		this.#x = x;
		this.#y = y;
		this.zoom = next;
	}

	pan(dx: number, dy: number, smooth = false) {
		const x = this.x + dx;
		const y = this.y + dy;
		this.smooth = smooth;
		this.#x = x;
		this.#y = y;
	}

	whole(smooth = false) {
		this.smooth = smooth;
		this.zoom = 1;
		this.#x = 0;
		this.#y = 0;
	}

	/** At the end of a gesture, a zoom of next to nothing is none. */
	settle() {
		if (this.zoom < 1.02) this.whole(this.smooth);
	}

	reset() {
		this.whole();
		this.pull = 0;
	}

	/** Whether `point` is on the picture. */
	hit(point: Point): boolean {
		const middle = this.#middle();
		const half = (length: number) => Math.max(length * this.zoom, HIT) / 2;
		return (
			Math.abs(point.x - middle.x - this.x) <= half(this.size.width) &&
			Math.abs(point.y - middle.y - this.y) <= half(this.size.height)
		);
	}
}
