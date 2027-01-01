<script lang="ts">
	import { ToolOutput } from 'ky-components/chat';

	const orders = Array.from(
		{ length: 60 },
		(_, i) => `${String(i + 1).padStart(2, '0')}  sourdough  ${(i % 4) + 1}`
	).join('\n');
	const code = `https://example.com/orders/${'a1b2c3d4e5'.repeat(40)}`;
	const short = 'flour\nwater\nsalt';
</script>

<div class="flex w-full max-w-chat flex-col gap-4">
	<ToolOutput label="Long" text={orders} />
	<ToolOutput label="Cut" text={short} cut="Cut at 3 lines." />
	<ToolOutput label="One long word" text={code} />
	<ToolOutput label="Failed" text="No such list: orders/sunday.csv" failed />
	<ToolOutput label="Empty" />
</div>
