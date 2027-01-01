<script lang="ts">
	import { Message, MessageAttempts } from 'ky-components/chat';

	const names = ['Rye and caraway', 'Seeded spelt', 'Walnut and fig', 'Olive and thyme'];

	let answers = $state(['Rye and caraway']);
	let index = $state(0);
	let busy = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;

	function add() {
		busy = true;
		timer = setTimeout(() => {
			answers.push(names[answers.length % names.length]);
			index = answers.length - 1;
			busy = false;
		}, 1000);
	}

	$effect(() => () => clearTimeout(timer));
</script>

<div class="w-full max-w-chat">
	<Message own name="You">Suggest a loaf for Saturday.</Message>
	<Message name="Bakery">
		{answers[index]}
		{#snippet attempts()}
			<MessageAttempts
				{index}
				count={answers.length}
				{busy}
				onchange={(next) => (index = next)}
				onnew={add}
			/>
		{/snippet}
	</Message>
</div>
