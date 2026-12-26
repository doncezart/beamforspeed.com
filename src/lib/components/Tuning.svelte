<script lang="ts">
	import { paints } from '#lib/site.js';

	let at = $state(0);
	/** The other paints are loaded when somebody comes near the colours. */
	let near = $state(false);
</script>

<div class="tuning">
	<div class="words wide">
		<h3 class="big">Make it yours</h3>
		<p class="lead">24 colours, 6 finishes, vinyls, body kits. See each part on the car before you pay.</p>
	</div>
	<div class="car">
		{#each paints as p, i (p.name)}
			{#if i === at || near}<img class={{ on: i === at }} src={p.image} alt={i === at ? `The tuned coupe in ${p.name.toLowerCase()}` : ''} width="1500" height="862" loading="lazy" />{/if}
		{/each}
	</div>
	<!-- svelte-ignore a11y_no_static_element_interactions -->
	<div class="colours" onpointerenter={() => (near = true)} onfocusin={() => (near = true)}>
		{#each paints as p, i (p.name)}
			<button class={{ on: i === at }} type="button" aria-label={p.name} aria-pressed={i === at} style:--paint={p.colour} onclick={() => { near = true; at = i; }}></button>
		{/each}
	</div>
</div>

<style>
	.tuning {
		padding: clamp(80px, 9vw, 160px) 0 clamp(64px, 7vw, 120px);
		background: #000;
	}
	.words {
		display: flex;
		flex-wrap: wrap;
		align-items: end;
		justify-content: space-between;
		gap: 24px 64px;
	}
	.lead {
		max-width: 34ch;
		color: var(--soft);
	}
	.car {
		position: relative;
		width: min(100%, 1500px, 102svh);
		aspect-ratio: 1500 / 862;
		margin: 24px auto 0;
	}
	img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		opacity: 0;
		transition: opacity 0.35s;
		mask: linear-gradient(90deg, transparent, #000 5% 95%, transparent) intersect, linear-gradient(#000 70%, transparent);
	}
	img.on {
		z-index: 1;
		opacity: 1;
	}
	.colours {
		position: relative;
		z-index: 2;
		display: flex;
		justify-content: center;
		gap: 10px;
		padding: 0 var(--side);
	}
	button {
		position: relative;
		flex: 0 1 68px;
		height: 44px;
		padding: 0;
		border: 0;
		background: var(--paint);
		transform: skewX(-14deg);
		cursor: pointer;
	}
	button::after {
		content: '';
		position: absolute;
		inset: auto 0 -12px;
		height: 4px;
		background: transparent;
	}
	button.on::after {
		background: var(--ink);
	}
	@media (max-width: 899px) {
		.car {
			width: 128%;
			margin-left: -14%;
		}
		.tuning {
			overflow: hidden;
		}
		.colours {
			gap: 6px;
		}
	}
</style>
