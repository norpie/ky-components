<script lang="ts">
	import { untrack } from 'svelte';
	import { prefersReducedMotion } from 'svelte/motion';
	import { cn } from '../cn.js';
	import { mark } from './brand/shapes.js';
	import { spinner } from './brand/spinner.js';

	interface Props {
		/** The mark opens and turns while this is on, and closes into the mark again after. */
		loading?: boolean;
		/** What is announced while it loads. An empty string announces nothing. */
		label?: string;
		/** Called when it has closed into the mark again after loading. */
		onsettled?: () => void;
		/** Sets the size by height; without one it is as tall as the text's size. */
		class?: string;
	}

	let { loading = false, label = 'Loading', onsettled, class: className }: Props = $props();

	const [cx, cy] = spinner.centre;
	const stem = spinner.stem.split(' ').map(Number);
	const hexagon = spinner.hexagon.split(' ').map(Number);
	const smooth = (t: number) => t * t * (3 - 2 * t);

	let pull = $state(0);
	let angle = $state(0);

	let stemPath = $derived.by(() => {
		const at = (i: number) => (stem[i] + (hexagon[i] - stem[i]) * pull).toFixed(2);
		const points = [];
		for (let i = 0; i < stem.length; i += 2) points.push(`${at(i)} ${at(i + 1)}`);
		return `M${points.join('L')}Z`;
	});

	type Phase = 'rest' | 'still' | 'open' | 'turn' | 'close';

	// Plain variables: the movement outlives a change of `loading`, and nothing renders them.
	let phase: Phase = 'rest';
	let time = 0;
	let ticks = 0;
	let last = 0;

	function enter(next: Phase, at = 0) {
		phase = next;
		time = at;
	}

	function advance(elapsed: number) {
		if (phase === 'rest' || phase === 'still') enter('open');
		// Opening and closing mirror each other, so a change of mind turns around where it is.
		if (phase === 'open' && !loading) enter('close', 1 - time);
		else if (phase === 'close' && loading) enter('open', 1 - time);

		if (phase === 'turn') {
			time += (elapsed / spinner.tick) * (loading ? 1 : spinner.finishSpeed);
			if (time < (loading ? 1 : spinner.move)) return;
			ticks = (ticks + 1) % 2;
			// Only after two ticks do the cut ends of the arms line up with the mark.
			enter(ticks === 0 && !loading ? 'close' : 'turn');
		} else {
			time += elapsed / spinner.open;
			if (time >= 1) enter(phase === 'open' ? 'turn' : 'rest');
		}
	}

	function draw() {
		if (phase === 'open' || phase === 'close') {
			pull = phase === 'open' ? smooth(time) : 1 - smooth(time);
			angle = 0;
		} else if (phase === 'turn') {
			pull = 1;
			angle = 90 * (ticks + smooth(Math.min(time / spinner.move, 1)));
		} else {
			pull = 0;
			angle = 0;
		}
	}

	$effect(() => {
		const on = loading;

		if (prefersReducedMotion.current) {
			const wasMoving = phase !== 'rest';
			enter(on ? 'still' : 'rest');
			draw();
			if (!on && wasMoving) untrack(() => onsettled?.());
			return;
		}

		if (phase === 'rest' && !on) return;
		if (phase === 'rest' || phase === 'still') {
			// Entered here and not on the first frame, so that loading which ends before that frame
			// still settles.
			enter('open');
			last = performance.now();
		}

		const frame = (now: number) => {
			// A tab in the background gets no frames, so a long gap must not skip ahead.
			const elapsed = Math.min(Math.max(now - last, 0) / 1000, 0.1);
			last = now;
			advance(elapsed);
			draw();
			if (phase === 'rest') onsettled?.();
			else request = requestAnimationFrame(frame);
		};
		let request = requestAnimationFrame(frame);
		return () => cancelAnimationFrame(request);
	});
</script>

<span class={cn('relative block aspect-square h-[1em] shrink-0', className)}>
	<svg
		viewBox={mark.viewBox}
		fill="currentColor"
		aria-hidden="true"
		class={['block size-full overflow-visible', loading && 'loading']}
		data-reduced-motion="keep"
	>
		{#if pull === 0}
			<path fill-rule="evenodd" d={mark.path} />
		{:else}
			{#each spinner.arms as arm (arm.path)}
				<path
					d={arm.path}
					transform="rotate({arm.turn * angle} {cx} {cy}) translate({arm.x *
						spinner.pull *
						pull} {arm.y * spinner.pull * pull})"
				/>
			{/each}
			<path d={stemPath} transform="rotate({angle} {cx} {cy})" />
		{/if}
	</svg>
	<span role="status" class="sr-only top-0 left-0">{loading ? label : ''}</span>
</span>

<style>
	@media (prefers-reduced-motion: reduce) {
		.loading {
			animation: ky-spinner-pulse 2s ease-in-out infinite;
		}
	}
	@keyframes ky-spinner-pulse {
		50% {
			opacity: 0.35;
		}
	}
</style>
