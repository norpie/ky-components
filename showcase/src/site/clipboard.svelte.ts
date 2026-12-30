/** A Copy button's state: `copied` is true for a moment after `copy()` has written the text. */
export function createCopier(text: () => string | Promise<string>) {
	let copied = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;

	return {
		get copied() {
			return copied;
		},
		async copy() {
			try {
				const value = text();
				if (typeof value === 'string') await navigator.clipboard.writeText(value);
				else {
					// Safari refuses a write that starts after a wait, but takes text that is on its way.
					const blob = value.then((found) => new Blob([found], { type: 'text/plain' }));
					await navigator.clipboard.write([new ClipboardItem({ 'text/plain': blob })]);
				}
			} catch {
				return;
			}
			copied = true;
			clearTimeout(timer);
			timer = setTimeout(() => (copied = false), 1500);
		}
	};
}
