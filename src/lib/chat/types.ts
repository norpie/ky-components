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
