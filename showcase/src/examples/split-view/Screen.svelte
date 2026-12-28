<script lang="ts">
	import {
		AppShell,
		Breadcrumb,
		Button,
		EmptyState,
		IconButton,
		Input,
		Menu,
		MenuItem,
		Sheet,
		type SidebarGroup
	} from 'ky-components';
	import { BottomNav, PullToRefresh, SplitView } from 'ky-components/mobile';
	import ArrowClockwiseIcon from 'phosphor-svelte/lib/ArrowClockwiseIcon';
	import CalendarBlankIcon from 'phosphor-svelte/lib/CalendarBlankIcon';
	import DotsThreeIcon from 'phosphor-svelte/lib/DotsThreeIcon';
	import PackageIcon from 'phosphor-svelte/lib/PackageIcon';
	import TrayIcon from 'phosphor-svelte/lib/TrayIcon';

	const places = [
		{ href: '#post', label: 'Post', icon: TrayIcon, active: true },
		{ href: '#parcels', label: 'Parcels', icon: PackageIcon },
		{ href: '#week', label: 'This week', icon: CalendarBlankIcon }
	];
	const groups: SidebarGroup[] = [{ links: places }];

	const senders = ['The library', 'Allotment committee', 'Ana', 'The bike shop', 'Theo'];
	const subjects = ['Your loan is due', 'Water is off on Friday', 'Saturday?', 'Ready to collect'];
	const letterNumber = (id: number) => ({
		id,
		from: senders[id % senders.length],
		subject: subjects[id % subjects.length]
	});
	let post = $state(Array.from({ length: 40 }, (_, index) => letterNumber(40 - index)));

	let open = $state(false);
	let letter = $state<(typeof post)[number]>();
	let replying = $state(false);
	let puller = $state<PullToRefresh>();
	let refreshing = $state(false);

	async function check() {
		await new Promise((resolve) => setTimeout(resolve, 1200));
		post = [letterNumber(post.length ? post[0].id + 1 : 1), ...post];
	}

	function archive(id: number) {
		post = post.filter((item) => item.id !== id);
		open = false;
	}
</script>

<AppShell {groups}>
	{#snippet breadcrumb()}
		<Breadcrumb crumbs={[{ label: 'Post' }]} />
	{/snippet}
	{#snippet account()}
		<IconButton
			icon={ArrowClockwiseIcon}
			label="Refresh"
			busy={refreshing}
			onclick={() => puller?.start()}
		/>
	{/snippet}
	{#snippet bottom()}
		<BottomNav items={places} />
	{/snippet}

	<SplitView
		bind:open
		listLabel="Letters"
		detailLabel="Letter"
		title={letter?.from}
		detailKey={letter?.id}
	>
		{#snippet list()}
			<PullToRefresh bind:this={puller} bind:refreshing refresh={check}>
				<ul class="divide-y divide-line">
					{#each post as item (item.id)}
						<li>
							<button
								type="button"
								aria-current={open && letter?.id === item.id ? 'true' : undefined}
								onclick={() => {
									letter = item;
									open = true;
								}}
								class="block w-full px-4 py-2.5 text-left -outline-offset-2 hover:bg-surface-hover active:bg-surface-active aria-[current=true]:bg-accent-soft"
							>
								<span class="block truncate font-medium">{item.from}</span>
								<span class="block truncate text-sm text-ink-muted">
									{item.subject}, no. {item.id}
								</span>
							</button>
						</li>
					{/each}
				</ul>
			</PullToRefresh>
		{/snippet}
		{#snippet detail()}
			{#if letter}
				{@const id = letter.id}
				<article class="flex flex-col gap-3 p-4">
					<div class="flex items-start gap-2">
						<div class="min-w-0 flex-1">
							<h2 class="text-lg font-semibold">{letter.subject}</h2>
							<p class="text-sm text-ink-muted">From {letter.from}, no. {id}</p>
						</div>
						<Menu variant="ghost" square label="More for this letter" title={letter.subject}>
							{#snippet trigger()}<DotsThreeIcon size={22} weight="bold" />{/snippet}
							<MenuItem onSelect={() => (replying = true)}>Reply</MenuItem>
							<MenuItem onSelect={() => archive(id)}>Archive</MenuItem>
						</Menu>
					</div>
					{#each { length: id % 3 === 0 ? 14 : 2 }, index (index)}
						<p class="max-w-prose">
							Paragraph {index + 1}. The pipe by the north gate is being replaced, so fill your
							butts the evening before and leave the path clear for the van.
						</p>
					{/each}
					<div class="flex gap-2">
						<Button variant="primary" onclick={() => (replying = true)}>Reply</Button>
						<Button onclick={() => archive(id)}>Archive</Button>
					</div>
				</article>
			{/if}
		{/snippet}
		{#snippet empty()}
			<div class="p-4">
				<EmptyState icon={TrayIcon} title="No letter open">
					Choose one from the list to read it here.
				</EmptyState>
			</div>
		{/snippet}
	</SplitView>
</AppShell>

<Sheet bind:open={replying} title="Reply to {letter?.from}">
	<div class="flex flex-col gap-3 px-4 pb-4">
		<Input aria-label="Message" placeholder="Message" />
		<Button variant="primary" onclick={() => (replying = false)}>Send</Button>
	</div>
</Sheet>
