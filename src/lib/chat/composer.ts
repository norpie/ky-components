import { getContext, setContext } from 'svelte';

/** A list over the composer that takes keys while the box keeps the focus. */
export interface ComposerMenu {
	/** True when the key was used. */
	onkeydown(event: KeyboardEvent): boolean;
	/** The id of the highlighted row, while rows show. */
	readonly activeId: string | undefined;
}

export interface ComposerContext {
	readonly text: string;
	setText(text: string): void;
	readonly disabled: boolean;
	/** Whether the box has had the focus: a draft put back into it opens nothing by itself. */
	readonly visited: boolean;
	/** The whole composer, which a press outside of closes the menu. */
	readonly root: HTMLElement | undefined;
	readonly frame: HTMLElement | undefined;
	/** The id the menu gives its list, which the box refers to. */
	readonly listId: string;
	/** Returns the focus to the box, or on a touch-only device to the composer, so no keyboard opens. */
	focusBack(): void;
	/** Returns what takes the menu out again. */
	register(menu: ComposerMenu): () => void;
}

const key = Symbol('ky-composer');

export function setComposer(composer: ComposerContext): void {
	setContext(key, composer);
}

export function getComposer(): ComposerContext | undefined {
	return getContext<ComposerContext | undefined>(key);
}

export function hasFiles(event: DragEvent): boolean {
	return event.dataTransfer?.types.includes('Files') ?? false;
}
