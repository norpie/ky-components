/** A Copy button's state: `copied` is true for a moment after `copy()` has written the text. */
export function createCopier(text: () => string) {
	let copied = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;

	return {
		get copied() {
			return copied;
		},
		async copy() {
			try {
				await navigator.clipboard.writeText(text());
			} catch {
				return;
			}
			copied = true;
			clearTimeout(timer);
			timer = setTimeout(() => (copied = false), 1500);
		}
	};
}
