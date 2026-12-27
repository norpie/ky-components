<script lang="ts">
	import { Logo } from 'ky-components/ky';

	const variants = ['mark', 'icon', 'wordmark'] as const;
	const sizes = [
		{ px: 16, height: 'h-[16px]' },
		{ px: 20, height: 'h-[20px]' },
		{ px: 24, height: 'h-[24px]' },
		{ px: 32, height: 'h-[32px]' },
		{ px: 48, height: 'h-[48px]' }
	];
</script>

<div class="overflow-x-auto">
	<table class="border-collapse">
		<thead>
			<tr class="border-b border-line">
				<th scope="col" class="pr-6 pb-2 text-left text-sm font-normal text-ink-muted">Height</th>
				{#each variants as variant (variant)}
					<th scope="col" class="px-6 pb-2 text-left text-sm font-normal text-ink-muted">
						{variant}
					</th>
				{/each}
			</tr>
		</thead>
		<tbody>
			{#each sizes as { px, height } (px)}
				<tr class="border-b border-line last:border-b-0">
					<th scope="row" class="pr-6 text-left font-mono text-xs font-normal text-ink-muted">
						{px} px
					</th>
					{#each variants as variant (variant)}
						<td class="px-6 py-3">
							<Logo {variant} class={height} />
						</td>
					{/each}
				</tr>
			{/each}
		</tbody>
	</table>
</div>
