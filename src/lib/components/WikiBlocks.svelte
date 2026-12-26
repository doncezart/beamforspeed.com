<script lang="ts">
	import type { Block } from '#lib/wiki.js';
	import Icon from './Icon.svelte';
	import Self from './WikiBlocks.svelte';

	/** `open` shows the closed details too, for example after a search. */
	let { blocks, open = false }: { blocks: Block[]; open?: boolean } = $props();
</script>

{#each blocks as b, i (i)}
	{#if b.kind === 'text'}
		<p>{b.text}</p>
	{:else if b.kind === 'facts'}
		<dl class="facts">
			{#each b.rows as [name, value] (name)}<div><dt>{name}</dt><dd>{value}</dd></div>{/each}
		</dl>
	{:else if b.kind === 'list'}
		<dl class="list">
			{#each b.rows as [name, text] (name)}<div><dt>{name}</dt><dd>{text}</dd></div>{/each}
		</dl>
	{:else if b.kind === 'beat'}
		<dl class="list beat"><div><dt>Beat it</dt><dd>{b.text}</dd></div></dl>
	{:else if b.kind === 'steps'}
		<ol>{#each b.rows as s, n (n)}<li>{s}</li>{/each}</ol>
	{:else if b.kind === 'table'}
		<div class={['table', { broad: b.head.length > 3 }]}>
			<table>
				<thead><tr>{#each b.head as h, n (n)}<th scope="col">{h}</th>{/each}</tr></thead>
				<tbody>
					{#each b.rows as r, n (n)}<tr>{#each r as c, m (m)}<td>{c}</td>{/each}</tr>{/each}
				</tbody>
			</table>
		</div>
	{:else}
		<details {open}>
			<summary><Icon name="plus" />{b.title}</summary>
			<div class="inside"><Self blocks={b.blocks} {open} /></div>
		</details>
	{/if}
{/each}

<style>
	p,
	ol {
		max-width: 68ch;
		color: var(--soft);
	}
	dt {
		font-weight: 800;
	}
	.facts {
		display: flex;
		flex-wrap: wrap;
		gap: 16px 44px;
	}
	.facts dt {
		color: var(--soft);
		font-weight: 600;
		font-size: 16px;
	}
	.facts dd {
		font-weight: 800;
		font-size: 24px;
		line-height: 1.3;
		font-variant-numeric: tabular-nums;
	}
	.list {
		display: grid;
		gap: 10px;
	}
	.list div {
		display: grid;
		grid-template-columns: 190px minmax(0, 60ch);
		gap: 0 20px;
	}
	.list dd {
		color: var(--soft);
	}
	.beat dt {
		color: var(--accent);
	}
	.beat dd {
		color: var(--ink);
	}
	ol {
		display: grid;
		gap: 8px;
		counter-reset: step;
	}
	ol li {
		display: grid;
		grid-template-columns: 26px 1fr;
		counter-increment: step;
		overflow-wrap: anywhere;
	}
	ol li::before {
		content: counter(step);
		color: var(--accent);
		font-weight: 800;
	}
	.table {
		overflow-x: auto;
	}
	table {
		width: 100%;
		border-collapse: collapse;
		font-size: 17px;
		font-variant-numeric: tabular-nums;
	}
	th,
	td {
		padding: 9px 20px 8px 0;
		border-bottom: 1px solid var(--line);
		text-align: left;
		vertical-align: top;
	}
	th {
		color: var(--soft);
		font-weight: 600;
		font-size: 16px;
	}
	td {
		color: var(--soft);
	}
	td:first-child {
		color: var(--ink);
		font-weight: 800;
	}
	th:last-child,
	td:last-child {
		padding-right: 0;
	}
	details {
		border-block: 1px solid var(--line);
	}
	:global(details) + details {
		margin-top: -23px;
	}
	summary {
		display: flex;
		align-items: center;
		gap: 12px;
		padding: 13px 0;
		font-weight: 800;
		list-style: none;
		cursor: pointer;
	}
	summary::-webkit-details-marker {
		display: none;
	}
	summary :global(.icon) {
		color: var(--accent);
		transition: transform 0.16s;
	}
	[open] > summary :global(.icon) {
		transform: rotate(45deg);
	}
	@media (hover: hover) {
		summary:hover {
			color: var(--accent);
		}
	}
	.inside {
		display: grid;
		gap: 18px;
		padding: 4px 0 24px;
	}
	@media (max-width: 699px) {
		.list div {
			grid-template-columns: 1fr;
		}
		.facts {
			gap: 14px 32px;
		}
		.broad table {
			min-width: 540px;
		}
	}
</style>
