import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
interface Props extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
    /** The article's id, which a message list finds it by. */
    id?: string;
    /** A string keeps its line breaks. */
    question: string | Snippet;
    /** The question's heading level. */
    level?: 2 | 3 | 4 | 5 | 6;
    /** Read before the question, and not drawn. */
    askedLabel?: string;
    /** The answer is still arriving. */
    running?: boolean;
    /** The answer. */
    children: Snippet;
    footer?: Snippet;
    class?: string;
    questionClass?: string;
}
declare const QuestionAnswer: import("svelte").Component<Props, {}, "">;
type QuestionAnswer = ReturnType<typeof QuestionAnswer>;
export default QuestionAnswer;
