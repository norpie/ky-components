<script lang="ts">
	import { IconButton } from 'ky-components';
	import BellIcon from 'phosphor-svelte/lib/BellIcon';
	import ChatIcon from 'phosphor-svelte/lib/ChatIcon';
	import EnvelopeIcon from 'phosphor-svelte/lib/EnvelopeIcon';
	import FlagIcon from 'phosphor-svelte/lib/FlagIcon';
	import TrayIcon from 'phosphor-svelte/lib/TrayIcon';
</script>

<div class="flex flex-col gap-4">
	<div class="flex gap-3">
		<IconButton label="Alerts" icon={BellIcon} count={3} countLabel="unread" />
		<IconButton label="Reports" icon={FlagIcon} count={12} countTone="attention" />
		<IconButton label="Messages" icon={ChatIcon} count={128} />
		<IconButton label="Inbox" icon={TrayIcon} count={0} />
		<IconButton label="Mail" icon={EnvelopeIcon} count={5} href="#counts" />
	</div>
	<div class="w-48">
		<IconButton showLabel label="Alerts" icon={BellIcon} count={3} countLabel="unread" />
	</div>
</div>
