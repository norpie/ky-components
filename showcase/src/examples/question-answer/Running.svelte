<script lang="ts">
	import { QuestionAnswer, ToolCall } from 'ky-components/chat';

	const asked =
		'Two questions about the summer concert:\nwho brings the chairs, and when do the doors open?';
</script>

<div class="w-full max-w-chat">
	<QuestionAnswer running question={asked}>
		<ToolCall state="running" name="Reading the minutes" />
	</QuestionAnswer>
</div>
