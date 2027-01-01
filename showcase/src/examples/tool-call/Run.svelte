<script lang="ts">
	import { ToolCall, ToolOutput, ToolRun } from 'ky-components/chat';
</script>

<div class="flex w-full max-w-chat flex-col gap-2">
	<ToolRun count={3} running detail="Read ×2 · Count ×1">
		<ToolCall name="Read" target="orders/friday.csv" />
		<ToolCall name="Read" target="orders/saturday.csv" />
		<ToolCall state="running" name="Count" target="loaves per day" />
	</ToolRun>
	<ToolRun count={2} open detail="Search ×1 · Read ×1">
		<ToolCall name="Search" target="spelt flour">
			<ToolOutput label="Output" text="2 suppliers" />
		</ToolCall>
		<ToolCall name="Read" target="suppliers/mill.txt" />
	</ToolRun>
	<ToolRun count={4} failed={1} label={(count) => `${count} lookups`} detail="Opening hours">
		<ToolCall name="Read" target="hours/monday.txt" />
		<ToolCall name="Read" target="hours/tuesday.txt" />
		<ToolCall state="failed" name="Read" target="hours/holidays.txt" />
		<ToolCall name="Read" target="hours/summer.txt" />
	</ToolRun>
</div>
