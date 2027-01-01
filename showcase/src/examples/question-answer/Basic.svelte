<script lang="ts">
	import { Link } from 'ky-components';
	import { QuestionAnswer, ToolCall, ToolRun } from 'ky-components/chat';
</script>

<div class="w-full max-w-chat">
	<QuestionAnswer question="Where does the choir rehearse in the week of the dance festival?">
		<ToolRun count={2} open label={(count) => `${count} lookups`} class="mb-3">
			<ToolCall name="Searched for">
				{#snippet target()}“rehearsal room”{/snippet}
			</ToolCall>
			<ToolCall name="Read">
				{#snippet target()}<Link href="#/calendar">The hall’s calendar</Link>{/snippet}
			</ToolCall>
		</ToolRun>
		<p>
			In the church room, from seven on Tuesday. The hall is let to the dancers all week, and the
			church room has a piano.
		</p>
		{#snippet footer()}Taken from the hall’s calendar of 3 March.{/snippet}
	</QuestionAnswer>
</div>
