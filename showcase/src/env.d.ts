/// <reference types="vite/client" />

declare module 'virtual:ky-props' {
	export interface PropInfo {
		name: string;
		type: string;
		optional: boolean;
		doc: string;
		default?: string;
		bindable: boolean;
	}
	export type ComponentProps =
		{ props: PropInfo[]; extends: string[]; doc: string } | { error: string };
	const props: Record<string, ComponentProps>;
	export default props;
}

declare module 'virtual:ky-tokens' {
	export interface Token {
		/** Without the leading dashes: `color-surface`. */
		name: string;
		/** The declared value, with each `var(--ky-*)` as that theme leaves it. */
		values: Record<'ky' | 'neutral', string>;
		/** The comment above the declaration, if any. */
		comment: string;
		/**
		 * The name's first segment (`color`, `font`, `text`, `spacing`, `radius`, `shadow`, `ease`),
		 * or `duration` for `transition-duration-*`.
		 */
		kind: string;
		/** For `text-*` tokens that set a line height. */
		lineHeight?: string;
		/** An old name, declared in `styles.css` only. */
		deprecated?: boolean;
	}
	const tokens: Token[];
	export default tokens;
}

declare module 'virtual:ky-variants' {
	export interface Variant {
		name: string;
		/** The media query, without `@media`. */
		query: string;
		/** The comment above the declaration, if any. */
		comment: string;
	}
	const variants: Variant[];
	export default variants;
}

declare module 'virtual:ky-types' {
	export interface ExportedDeclaration {
		file: string;
		name: string;
		kind: 'interface' | 'type' | 'function' | 'const';
		doc: string;
		source: string;
		/** `source`, highlighted by shiki at build time. */
		html: string;
	}
	const declarations: ExportedDeclaration[];
	export default declarations;
}

declare module '*?highlight&raw' {
	const code: { source: string; html: string };
	export default code;
}
