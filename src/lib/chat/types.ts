/** One command of a `CommandMenu`. */
export interface CommandItem {
	id: string;
	/** Without the slash. */
	name: string;
	/** How the arguments are written, such as `<day>`. */
	args?: string;
	note?: string;
	/** A short word beside the name, such as where the command comes from. */
	tag?: string;
	/** Why it can't run now. Such a row is shown, and Enter or a press does nothing. */
	off?: string | null;
}

/** One file of an `AttachmentStrip`. */
export interface AttachmentItem {
	id: string | number;
	name: string;
	/** Of its picture. Without it the tile is a file icon over the name. */
	url?: string;
	/** `ready` without one. */
	state?: 'ready' | 'uploading' | 'failed';
	/** Why it failed, shown under the strip. */
	problem?: string;
}
