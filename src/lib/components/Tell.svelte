<script lang="ts">
	/** The words of one feature: title, one or two sentences, and how to beat it. */
	let { title, text, heat, beat }: { title: string; text: string; heat?: number; beat?: string } = $props();
</script>

<div class="tell">
	{#if heat}<p class="data heat">From heat {heat}</p>{/if}
	<h3 class="big">{title}</h3>
	<p class="lead">{text}</p>
	{#if beat}<p class="beat"><b>Beat it</b>{beat}</p>{/if}
</div>

<style>
	.heat {
		margin-bottom: 14px;
		color: var(--red);
	}
	h3 {
		max-width: 11em;
		font-size: clamp(29px, 4vw, 72px);
	}
	.lead {
		max-width: 34ch;
		margin-top: 24px;
	}
	.beat {
		max-width: 38ch;
		margin-top: 28px;
		padding-left: 18px;
		border-left: 3px solid var(--accent);
	}
	b {
		display: block;
		color: var(--accent);
		font-weight: 800;
	}
</style>
