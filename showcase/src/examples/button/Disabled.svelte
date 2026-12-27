<script lang="ts">
	import { Button } from 'ky-components';
</script>

<div class="flex flex-wrap gap-3">
	<Button variant="primary" disabled>Primary</Button>
	<Button disabled>Secondary</Button>
	<Button variant="ghost" disabled>Ghost</Button>
	<Button variant="buy" disabled>Buy</Button>
	<Button variant="warning" disabled>Warning</Button>
	<Button variant="danger" disabled>Danger</Button>
</div>

<fieldset disabled class="mt-3 flex flex-wrap gap-3">
	<Button variant="primary">In a disabled fieldset</Button>
	<Button variant="primary" busy>Busy in one</Button>
</fieldset>
