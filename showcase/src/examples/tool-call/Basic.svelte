<script lang="ts">
	import { MessageImages, ToolCall, ToolOutput } from 'ky-components/chat';
	import { picture } from '../image-viewer/pictures';

	const photos = [
		{ src: picture('sand'), alt: 'The loaves on the cooling rack', width: 1600, height: 1000 }
	];
	const found = '3 orders\nJanssens, Peeters and the corner café';
</script>

<div class="w-full max-w-chat">
	<ToolCall state="running" name="Count" target="orders/saturday.csv" />
	<ToolCall name="Search" target="rye, sliced">
		{#snippet facts()}0.4 s{/snippet}
		<ToolOutput label="Input" text="rye, sliced" />
		<ToolOutput label="Output" text={found} />
	</ToolCall>
	<ToolCall state="failed" name="Send" target="supplier@example.com">
		<ToolOutput label="Output" text="The address did not accept the message." failed />
	</ToolCall>
	<ToolCall name="Photograph" target="cooling rack">
		{#snippet media()}<MessageImages images={photos} />{/snippet}
		<ToolOutput label="Output" text="1 picture" />
	</ToolCall>
</div>
