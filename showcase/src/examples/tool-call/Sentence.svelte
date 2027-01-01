<script lang="ts">
	import { Link } from 'ky-components';
	import { ToolCall } from 'ky-components/chat';
</script>

<div class="w-full max-w-chat">
	<ToolCall name="Searched for">
		{#snippet target()}“pruning old roses”{/snippet}
	</ToolCall>
	<ToolCall name="Read">
		{#snippet target()}<Link href="#/tool-call">The members’ handbook, chapter 4</Link>{/snippet}
	</ToolCall>
	<ToolCall state="failed" name="Read">
		{#snippet target()}<Link href="#/tool-call">Minutes of the spring meeting</Link>{/snippet}
	</ToolCall>
	<ToolCall
		state="running"
		name="Looking through every planting calendar the club has kept since it was founded"
	/>
</div>
