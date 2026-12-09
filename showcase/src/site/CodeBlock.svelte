<script lang="ts">
	import { cn, TextAction } from 'ky-components';

	interface Props {
		source: string;
		html: string;
		class?: string;
	}

	let { source, html, class: className }: Props = $props();

	let copied = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;

	async function copy() {
		try {
			await navigator.clipboard.writeText(source);
		} catch {
			return;
		}
		copied = true;
		clearTimeout(timer);
		timer = setTimeout(() => (copied = false), 1500);
	}
</script>

<div class={cn('relative', className)}>
	<TextAction class="absolute top-2 right-3" onclick={copy}>
		{copied ? 'Copied' : 'Copy'}
	</TextAction>
	<div class="overflow-x-auto p-3 pr-16 font-mono text-xs [tab-size:2] [&_pre]:whitespace-pre">
		<!-- eslint-disable-next-line svelte/no-at-html-tags -->
		{@html html}
	</div>
</div>
