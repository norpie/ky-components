import neutral from '../../src/lib/themes/neutral.css?inline';

export type LibraryTheme = 'ky' | 'neutral';

const STORAGE_KEY = 'showcase-theme';

function stored(): LibraryTheme {
	try {
		return localStorage.getItem(STORAGE_KEY) === 'neutral' ? 'neutral' : 'ky';
	} catch {
		return 'ky';
	}
}

let current = $state<LibraryTheme>(stored());

/** Which of the library's themes the site shows. */
export const libraryTheme = {
	get current(): LibraryTheme {
		return current;
	},
	set(next: LibraryTheme) {
		current = next;
		// The site imports `styles.css`, so K/Y is there already and neutral is laid over it.
		document.getElementById('library-theme')?.remove();
		if (next === 'neutral') {
			const style = document.createElement('style');
			style.id = 'library-theme';
			style.textContent = neutral;
			document.head.append(style);
		}
		try {
			localStorage.setItem(STORAGE_KEY, next);
		} catch {
			// Storage denied; the choice holds until a reload.
		}
	}
};
