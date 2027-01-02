import type { HTMLAttributes } from 'svelte/elements';
import { type Tone } from './tone.js';
import type { Chapter } from './types.js';
/** Other attributes, and `class`, go on the box that scrolls. Give it a height or a `max-h-*`. */
interface Props extends HTMLAttributes<HTMLDivElement> {
    /** In order of their starts. */
    chapters: Chapter[];
    /** Where the playing is, which says which chapter is current. */
    position?: number;
    /** The index of the current chapter, in place of `position`. */
    activeIndex?: number;
    /** For the last chapter's length. */
    duration?: number;
    playing?: boolean;
    onpick: (chapter: Chapter, index: number) => void;
    /** The accessible name. */
    label?: string;
    /** `overlay` is for a list on a picture or a video. */
    tone?: Tone;
}
/**
 * The chapters of a film or a book, each a button, with the current one marked. Its own box scrolls
 * to the current chapter, unless the reader has scrolled away from it.
 */
declare const ChapterList: import("svelte").Component<Props, {}, "">;
type ChapterList = ReturnType<typeof ChapterList>;
export default ChapterList;
