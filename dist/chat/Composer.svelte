<script lang="ts">
	import ArrowUpIcon from 'phosphor-svelte/lib/ArrowUpIcon';
	import PaperclipIcon from 'phosphor-svelte/lib/PaperclipIcon';
	import StopIcon from 'phosphor-svelte/lib/StopIcon';
	import { tick, untrack, type Snippet } from 'svelte';
	import type { HTMLTextareaAttributes } from 'svelte/elements';
	import { MediaQuery } from 'svelte/reactivity';
	import Button from '../Button.svelte';
	import { cn } from '../cn.js';
	import { invalidWithin } from '../field.js';
	import { iconButtonClass } from '../iconButton.js';
	import { watchKeyboard } from '../keyboard.js';
	import { hasFiles, setComposer, type ComposerMenu } from './composer.js';
	import { fit, grow } from './grow.js';

	interface Props extends Omit<
		HTMLTextareaAttributes,
		| 'value'
		| 'rows'
		| 'placeholder'
		| 'disabled'
		| 'readonly'
		| 'class'
		| 'children'
		| 'enterkeyhint'
		| 'aria-label'
	> {
		/** The text. The composer never clears it: do that once the message is on its way. */
		value?: string;
		/** The box's accessible name. */
		label?: string;
		placeholder?: string;
		/** How many lines high the box is at least. */
		rows?: number;
		/** Called by Send and by Enter with the text as it is. */
		onsend: (text: string) => void;
		/** Whether there is something to send. By default, when the text isn't blank. */
		canSend?: boolean;
		/** The message is on its way: Send is busy. */
		sending?: boolean;
		/** Something is running that `onstop` stops. Stop takes Send's place. */
		running?: boolean;
		onstop?: () => void;
		/** Stop was pressed and what runs hasn't ended yet. */
		stopping?: boolean;
		/**
		 * For how many milliseconds Stop ignores presses after one on Send brought it up. It takes Send's
		 * place, so the second press of a double one would stop what the first started.
		 */
		stopDelay?: number;
		/**
		 * Keeps Send beside Stop while `running`, and Enter sending, for a message that can be queued. It
		 * can follow the text, as in `sendWhileRunning={text.startsWith('/')}` for commands that may run
		 * meanwhile.
		 */
		sendWhileRunning?: boolean;
		/** Why nothing can be sent now, shown under the box. Typing stays possible. */
		blocked?: string | null;
		/** Nothing can be typed or added. The text can still be selected and copied, and Stop works. */
		disabled?: boolean;
		/** Send is off above this length. A count shows from nine tenths of it up to the limit. */
		maxLength?: number;
		/** How long a text counts as. By default `text.length`. */
		length?: (text: string) => number;
		tooLongText?: (length: number, max: number) => string;
		/** The count near the limit, such as "950 / 1,000". */
		countText?: (length: number, max: number) => string;
		/** What went wrong, shown under the box in red. */
		error?: string | null;
		/** A line under the box, when nothing is wrong, blocked or too long. */
		hint?: string | Snippet;
		/**
		 * What Enter does. `auto` starts a line on a touch-only device and sends elsewhere. Shift+Enter
		 * starts a line and Ctrl or Cmd+Enter sends, whichever this is.
		 */
		enter?: 'auto' | 'send' | 'newline';
		/**
		 * Decides for one press of Enter, before the other rules and an open command menu: `send` sends
		 * the text if it can, and `ignore` does nothing at all. Return `undefined` to leave it to them.
		 * An input method's Enter is never asked about.
		 */
		onenter?: (event: KeyboardEvent) => 'send' | 'newline' | 'ignore' | undefined;
		/**
		 * Files picked, pasted or dropped on the box, unfiltered. Without it there is no attach button
		 * and a paste or drop is the browser's. Around a whole chat, use `FileDrop`.
		 */
		onfiles?: (files: File[]) => void;
		/** What the file picker offers. A paste or a drop isn't filtered by it. */
		accept?: string;
		/** Whether the picker takes several files. */
		multiple?: boolean;
		/** Over the box: attachments, notices, a question before stopping. */
		above?: Snippet;
		/** In the box before the text, after the attach button. */
		before?: Snippet;
		/** In the box after the text, before Stop and Send. */
		after?: Snippet;
		/** After Send, for what belongs to it, such as a menu of other ways to send. */
		end?: Snippet;
		/** A list that opens over the box: `CommandMenu`. */
		menu?: Snippet;
		/** Send and Stop show their labels as text in place of the icons. */
		showLabels?: boolean;
		/** The buttons always take a row under the text. Otherwise only where the text needs the room. */
		stacked?: boolean;
		sendLabel?: string;
		stopLabel?: string;
		attachLabel?: string;
		/** Announced while `sending`. */
		sendingText?: string;
		/** Announced while `stopping`. */
		stoppingText?: string;
		/** On the element around everything. */
		class?: string;
		/**
		 * On the framed box with the text and the buttons. Another focus style goes here too, such as
		 * `outline-none focus-within:border-accent`.
		 */
		boxClass?: string;
		/** On the textarea, for its text size and line height. */
		textClass?: string;
	}

	const figure = (count: number) => count.toLocaleString('en-US');

	let {
		value = $bindable(),
		label = 'Message',
		placeholder,
		rows = 1,
		onsend,
		canSend,
		sending = false,
		running = false,
		onstop,
		stopping = false,
		stopDelay = 400,
		sendWhileRunning = false,
		blocked,
		disabled = false,
		maxLength,
		length,
		tooLongText = (count: number, max: number) => `${figure(count)} of ${figure(max)} characters`,
		countText = (count: number, max: number) => `${figure(count)} / ${figure(max)}`,
		error,
		hint,
		enter = 'auto',
		onenter,
		onfiles,
		accept,
		multiple = true,
		above,
		before,
		after,
		end,
		menu,
		showLabels = false,
		stacked = false,
		sendLabel = 'Send',
		stopLabel = 'Stop',
		attachLabel = 'Attach files',
		sendingText = 'Sending…',
		stoppingText = 'Stopping…',
		class: className,
		boxClass,
		textClass,
		onkeydown: callerOnkeydown,
		onpaste: callerOnpaste,
		'aria-invalid': callerInvalid,
		'aria-describedby': callerDescribedby,
		...rest
	}: Props = $props();

	const text = $derived(value ?? '');
	const uid = $props.id();
	const listId = `${uid}-commands`;
	const lineId = `${uid}-line`;

	const touchOnly = new MediaQuery('(hover: none) and (pointer: coarse)');

	let root = $state<HTMLDivElement>();
	let frame = $state<HTMLDivElement>();
	let box = $state<HTMLTextAreaElement>();
	let startGroup = $state<HTMLDivElement>();
	let endGroup = $state<HTMLDivElement>();
	let picker = $state<HTMLInputElement>();
	let registered = $state.raw<ComposerMenu>();
	let narrow = $state(false);
	let keyboard = $state(0);
	let dragging = $state(false);
	let visited = $state(false);

	const size = $derived(maxLength === undefined ? 0 : (length?.(text) ?? text.length));
	const tooLong = $derived(maxLength !== undefined && size > maxLength);
	const tooText = $derived(tooLong ? tooLongText(size, maxLength as number) : '');
	// Past the limit, the red text gives both numbers.
	const counted = $derived(maxLength !== undefined && size >= maxLength * 0.9 && !tooLong);

	const ready = $derived(
		(canSend ?? text.trim() !== '') &&
			!tooLong &&
			!blocked &&
			!disabled &&
			!sending &&
			(!running || sendWhileRunning)
	);
	const stopShown = $derived(running && !!onstop);
	const sendShown = $derived(!stopShown || sendWhileRunning);
	const sendOff = $derived(!ready && !sending);
	const isStacked = $derived(stacked || narrow);

	const problems = $derived(!!error || !!tooText || !!blocked);
	const lineShown = $derived(problems || !!hint || counted);
	const describedby = $derived(
		[callerDescribedby, lineShown && lineId].filter(Boolean).join(' ') || undefined
	);

	// The count changes on each key, so the too-long text is read only as it becomes too long.
	const announcedTooLong = $derived(tooLong ? untrack(() => tooText) : '');
	const announced = $derived(
		[error, announcedTooLong, blocked].filter((reason) => !!reason).join(' ')
	);

	const keyHint = $derived(
		enter === 'send' || (enter === 'auto' && !touchOnly.current) ? 'send' : 'enter'
	);

	let pressed = false;
	let stopFrom = 0;

	$effect.pre(() => {
		if (!stopShown || sendShown) return;
		if (pressed) stopFrom = performance.now() + stopDelay;
		pressed = false;
	});

	function pressSend() {
		pressed = ready;
		send();
	}

	function pressStop() {
		if (performance.now() >= stopFrom) onstop?.();
	}

	/** Sends, when Send is on. */
	export function send() {
		if (ready) onsend(text);
	}

	// A host may have set the text just before, which the box shows only after the next update. Svelte
	// can skip a `flushSync` while effects run, and a host may call this from one.
	function catchUp(box: HTMLTextAreaElement) {
		// The box turns every line break into `\n`.
		const now = untrack(() => text);
		const late = box.value !== now.replace(/\r\n?/g, '\n');
		if (late) box.value = now;
		if (late || !untrack(() => visited)) box.setSelectionRange(now.length, now.length);
	}

	/** With `touch: false` nothing happens on a touch-only device, where focus opens the keyboard. */
	export function focus({ touch = true }: { touch?: boolean } = {}) {
		if (!box || (!touch && touchOnly.current)) return;
		catchUp(box);
		box.focus({ preventScroll: true });
	}

	/** Puts text at the cursor, over the selection, and the cursor after it. */
	export function insert(added: string, { focus: takeFocus = true }: { focus?: boolean } = {}) {
		if (!box || disabled) return;
		if (takeFocus) focus();
		else catchUp(box);
		// `execCommand` keeps the browser's undo.
		if (document.activeElement === box && document.execCommand('insertText', false, added)) return;
		box.setRangeText(added, box.selectionStart, box.selectionEnd, 'end');
		value = box.value;
	}

	function focusBack() {
		(touchOnly.current ? root : box)?.focus({ preventScroll: true });
	}

	setComposer({
		get text() {
			return text;
		},
		setText: (next) => (value = next),
		get disabled() {
			return disabled;
		},
		get visited() {
			return visited;
		},
		get root() {
			return root;
		},
		get frame() {
			return frame;
		},
		listId,
		focusBack,
		register(next) {
			registered = next;
			return () => {
				if (registered === next) registered = undefined;
			};
		}
	});

	$effect(() => watchKeyboard((height) => (keyboard = height)));

	$effect(() => {
		void text;
		if (box) fit(box);
	});

	// Adds up the buttons, since a stacked group wraps and its own width would depend on the answer.
	function measure() {
		if (!frame || !box || frame.clientWidth === 0) return;
		const style = getComputedStyle(frame);
		let room = frame.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
		for (const group of [startGroup, endGroup]) {
			if (!group) continue;
			const { marginLeft, marginRight, columnGap } = getComputedStyle(group);
			for (const child of group.children) {
				const { display, position } = getComputedStyle(child);
				if (display === 'none' || position === 'absolute') continue;
				room -= child.getBoundingClientRect().width + parseFloat(columnGap);
			}
			room -= parseFloat(marginLeft) + parseFloat(marginRight) - parseFloat(columnGap);
		}
		narrow = room < 10 * parseFloat(getComputedStyle(box).fontSize);
	}

	$effect(() => {
		// A group that has gone leaves `null` behind.
		const watched = [frame, startGroup, endGroup].filter((element) => !!element);
		let request = 0;
		const observer = new ResizeObserver(() => {
			cancelAnimationFrame(request);
			request = requestAnimationFrame(measure);
		});
		for (const element of watched) observer.observe(element);
		untrack(measure);
		return () => {
			cancelAnimationFrame(request);
			observer.disconnect();
		};
	});

	// A focused Send or Stop that goes away or is turned off would drop the focus to the page.
	$effect.pre(() => {
		void [stopShown, sendShown, sendOff];
		untrack(() => {
			const held = document.activeElement;
			if (!(held instanceof HTMLButtonElement) || !held.hasAttribute('data-composer-action'))
				return;
			if (!root?.contains(held)) return;
			tick().then(() => {
				if (held.isConnected && !held.disabled) return;
				const now = document.activeElement;
				if (now === held || now === document.body || now === null) focusBack();
			});
		});
	});

	// A press beside the text would take the focus from the box and close a phone's keyboard. The
	// host's own controls decide for themselves.
	function keepFocus(event: MouseEvent) {
		if (document.activeElement !== box || !(event.target instanceof Element)) return;
		const target = event.target;
		const ours = [frame, startGroup, endGroup].some((element) => element === target);
		if (ours || target.closest('[data-composer-action]')) event.preventDefault();
	}

	function trackFocus(node: HTMLTextAreaElement) {
		const focused = () => (visited = true);
		node.addEventListener('focus', focused);
		return () => node.removeEventListener('focus', focused);
	}

	function onkeydown(event: KeyboardEvent & { currentTarget: EventTarget & HTMLTextAreaElement }) {
		callerOnkeydown?.(event);
		if (event.defaultPrevented) return;
		// Safari reports an input method's Enter after composition has ended, with this code alone.
		if (event.isComposing || event.keyCode === 229) return;

		const answer = event.key === 'Enter' ? onenter?.(event) : undefined;
		if (answer === undefined && registered?.onkeydown(event)) {
			event.preventDefault();
			event.stopPropagation();
			return;
		}
		if (event.key !== 'Enter') return;

		const command = event.ctrlKey || event.metaKey;
		let action = answer;
		if (action === undefined) {
			if (event.shiftKey || event.altKey) return;
			if (command) action = 'send';
			else if (enter === 'auto') action = touchOnly.current ? 'newline' : 'send';
			else action = enter;
		}
		if (action === 'newline') {
			// The browser starts no line with Ctrl or Cmd held.
			if (!command) return;
			event.preventDefault();
			insert('\n');
			return;
		}
		event.preventDefault();
		if (action === 'send') pressSend();
	}

	function onpaste(event: ClipboardEvent & { currentTarget: EventTarget & HTMLTextAreaElement }) {
		callerOnpaste?.(event);
		if (event.defaultPrevented || !onfiles || disabled) return;
		const data = event.clipboardData;
		if (!data?.files.length) return;
		// An office program copies text together with a picture of it.
		if (data.types.includes('text/plain') && data.types.includes('text/html')) return;
		event.preventDefault();
		onfiles([...data.files]);
	}

	// A `FileDrop` around the composer has prevented the default before an event gets here.
	function ondragover(event: DragEvent) {
		if (!onfiles || event.defaultPrevented || !hasFiles(event)) return;
		event.preventDefault();
		if (event.dataTransfer) event.dataTransfer.dropEffect = disabled ? 'none' : 'copy';
		dragging = !disabled;
	}

	function ondragleave(event: DragEvent) {
		if (!frame?.contains(event.relatedTarget as Node | null)) dragging = false;
	}

	function ondrop(event: DragEvent) {
		dragging = false;
		if (!onfiles || event.defaultPrevented || !hasFiles(event)) return;
		event.preventDefault();
		const files = [...(event.dataTransfer?.files ?? [])];
		if (!disabled && files.length) onfiles(files);
	}

	function picked() {
		const files = [...(picker?.files ?? [])];
		if (picker) picker.value = '';
		if (files.length) onfiles?.(files);
	}

	// A disabled button gets no events, so the press goes to what is under it, for `keepFocus`.
	const pressThrough = 'disabled:pointer-events-none';
	const square = 'w-[max(--spacing(9),var(--touch-size,0px))] px-0';
</script>

<div bind:this={root} tabindex="-1" class={cn('min-w-0 outline-none', className)}>
	{#if above}
		<div class="mb-1.5 grid grid-cols-[minmax(0,1fr)] gap-1.5 empty:hidden">{@render above()}</div>
	{/if}
	<div
		bind:this={frame}
		role="presentation"
		onmousedown={keepFocus}
		{ondragover}
		{ondragleave}
		{ondrop}
		class={cn(
			'relative grid items-end rounded-panel border border-line bg-field p-1.25 transition-[background-color,border-color] duration-fast',
			isStacked
				? "grid-cols-[auto_minmax(0,1fr)] gap-y-1 [grid-template-areas:'box_box'_'start_end']"
				: "grid-cols-[auto_minmax(0,1fr)_auto] [grid-template-areas:'start_box_end']",
			'focus-within:border-line-strong',
			// Without weight, so that a focus style in `boxClass` shows under the pointer too.
			!disabled && '[:where(&:not(:focus-within))]:hover:border-line-strong',
			disabled && 'border-dashed bg-chrome',
			'[:where(&:has(textarea:focus-visible))]:outline-2 [:where(&:has(textarea:focus-visible))]:outline-offset-2 [:where(&:has(textarea:focus-visible))]:outline-focus',
			invalidWithin,
			dragging && 'border-dashed border-accent-ink hover:border-accent-ink',
			boxClass
		)}
	>
		{#if onfiles || before}
			<div
				bind:this={startGroup}
				class={cn('mr-1 flex items-end gap-1 [grid-area:start]', isStacked && 'flex-wrap')}
			>
				{#if onfiles}
					<button
						type="button"
						data-composer-action
						aria-label={attachLabel}
						{disabled}
						onclick={() => picker?.click()}
						class={cn(iconButtonClass({ size: 'md' }), pressThrough)}
					>
						<PaperclipIcon size={19} weight="light" aria-hidden="true" />
					</button>
					<input bind:this={picker} type="file" {accept} {multiple} hidden onchange={picked} />
				{/if}
				{@render before?.()}
			</div>
		{/if}
		<textarea
			{...rest}
			bind:this={box}
			bind:value={() => text, (next) => (value = next)}
			{rows}
			{placeholder}
			readonly={disabled}
			aria-disabled={disabled ? 'true' : undefined}
			aria-label={label}
			aria-invalid={error || tooLong ? true : callerInvalid}
			aria-describedby={describedby}
			aria-autocomplete={registered ? 'list' : undefined}
			aria-controls={registered?.activeId ? listId : undefined}
			aria-activedescendant={registered?.activeId}
			enterkeyhint={keyHint}
			{onkeydown}
			{onpaste}
			{@attach grow}
			{@attach trackFocus}
			style:--rows={rows}
			style:--keyboard="{keyboard}px"
			class={cn(
				'block field-sizing-content w-full min-w-0 resize-none bg-transparent px-1.5 text-ink outline-none [grid-area:box] placeholder:text-ink-muted',
				'text-[length:var(--touch-text,var(--text-sm))] leading-[1.5]',
				// A row is as high as the buttons beside it.
				'py-[calc((max(--spacing(9),var(--touch-size,0px))_-_1lh)/2)]',
				'min-h-[calc(max(--spacing(9),var(--touch-size,0px))_+_(var(--rows)_-_1)*1lh)]',
				'max-h-[calc((100dvh_-_var(--keyboard))*0.4)]',
				rows === 1 && 'placeholder-shown:overflow-hidden placeholder-shown:whitespace-nowrap',
				textClass
			)}></textarea>
		<div
			bind:this={endGroup}
			class={cn(
				'ml-1 flex items-end justify-end gap-1 justify-self-end [grid-area:end]',
				isStacked && 'flex-wrap'
			)}
		>
			{@render after?.()}
			{#if stopShown}
				<Button
					data-composer-action
					aria-label={showLabels ? undefined : stopLabel}
					busy={stopping}
					busyText={stoppingText}
					onclick={pressStop}
					class={cn(!showLabels && square)}
				>
					{#if showLabels}
						{stopLabel}
					{:else}
						<StopIcon size={16} weight="fill" aria-hidden="true" />
					{/if}
				</Button>
			{/if}
			{#if sendShown}
				<Button
					data-composer-action
					variant="primary"
					aria-label={showLabels ? undefined : sendLabel}
					disabled={sendOff}
					busy={sending}
					busyText={sendingText}
					onclick={pressSend}
					class={cn(pressThrough, !showLabels && square)}
				>
					{#if showLabels}
						{sendLabel}
					{:else}
						<ArrowUpIcon size={18} weight="bold" aria-hidden="true" />
					{/if}
				</Button>
			{/if}
			{@render end?.()}
		</div>
		{@render menu?.()}
	</div>
	{#if lineShown}
		<div id={lineId} class="mt-1.25 flex items-start gap-3 px-1.5 text-xs">
			<div class="min-w-0 flex-1 wrap-break-word text-ink-muted">
				{#if problems}
					{#if error}<p class="text-red">{error}</p>{/if}
					{#if tooText}<p class="text-red">{tooText}</p>{/if}
					{#if blocked}<p>{blocked}</p>{/if}
				{:else if typeof hint === 'function'}
					{@render hint()}
				{:else}
					{hint}
				{/if}
			</div>
			{#if counted}
				<span class="shrink-0 text-ink-muted tabular-nums">
					{countText(size, maxLength as number)}
				</span>
			{/if}
		</div>
	{/if}
	<span class="relative block">
		<span class="sr-only top-0 left-0" aria-live="polite">{announced}</span>
	</span>
</div>
