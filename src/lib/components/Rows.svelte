<script lang="ts">
	/** A few large lines: a name, what it is, and a number. */
	let { items }: { items: { name: string; text: string; pay: string }[] } = $props();
</script>

<ul>
	{#each items as x (x.name)}<li><h4 class="big">{x.name}</h4><p>{x.text}</p><b>{x.pay}</b></li>{/each}
</ul>

<style>
	li {
		display: grid;
		grid-template-columns: 1.25fr 1fr auto;
		align-items: center;
		gap: 8px 40px;
		padding: clamp(24px, 2.4vw, 44px) 0;
		border-top: 1px solid var(--line);
	}
	li:last-child {
		border-bottom: 1px solid var(--line);
	}
	h4 {
		font-size: clamp(22px, 2.5vw, 46px);
		transition: transform 0.3s var(--ease), color 0.2s;
	}
	p {
		color: var(--soft);
	}
	b {
		min-width: 9ch;
		color: var(--accent);
		font-weight: 800;
		font-size: clamp(19px, 1.6vw, 28px);
		text-align: right;
	}
	@media (hover: hover) {
		li:hover h4 {
			color: var(--accent);
			transform: translateX(18px);
		}
	}
	@media (max-width: 899px) {
		li {
			grid-template-columns: 1fr auto;
		}
		h4 {
			grid-column: 1 / -1;
		}
	}
</style>
