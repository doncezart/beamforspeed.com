<script lang="ts">
	import { rivals } from '#lib/site.js';
	import picture from '#lib/images/rival.webp';
	import Scene from './Scene.svelte';

	let at = $state(0);
	const rival = $derived(rivals[at]);
</script>

<Scene image={picture} alt="The orange coupe and a black Civetta Bolide nose to nose in a harbour at night" at="60% 55%" phone="80% 60%" flat>
	<div>
		<h3 class="big">Ten rivals</h3>
		<p class="lead">Win and you get their money and their car. Lose and you pay.</p>
	</div>
</Scene>
<div class="rivals wide">
	<div class="card" aria-live="polite">
		<strong class="big" aria-hidden="true">{10 - at}</strong>
		<div>
			<h4 class="big">{rival.name}</h4>
			<p>{rival.car}</p>
			<p><b>{rival.stake}</b> at stake</p>
		</div>
	</div>
	<div class="pick" role="group" aria-label="Rivals">
		{#each rivals as r, i (r.name)}<button class={['mid', { on: i === at }]} type="button" aria-label="Number {10 - i}, {r.name}" aria-pressed={i === at} onclick={() => (at = i)} onpointerenter={(e) => e.pointerType === 'mouse' && (at = i)}>{10 - i}</button>{/each}
	</div>
</div>

<style>
	.rivals {
		display: grid;
		gap: clamp(40px, 5vw, 88px);
		padding-top: clamp(32px, 4vw, 72px);
		padding-bottom: clamp(80px, 9vw, 160px);
	}
	.lead {
		max-width: 32ch;
		margin-top: 24px;
	}
	.card {
		display: grid;
		grid-template-columns: clamp(150px, 36vw, 640px) 1fr;
		align-items: center;
		gap: clamp(20px, 4vw, 72px);
	}
	strong {
		color: var(--accent);
		font-size: clamp(84px, 20vw, 360px);
		line-height: 1;
	}
	h4 {
		margin-bottom: 16px;
		font-size: clamp(24px, 3.7vw, 68px);
	}
	.card p {
		color: var(--soft);
		font-size: clamp(18px, 1.5vw, 25px);
	}
	b {
		color: var(--ink);
		font-weight: 800;
	}
	.pick {
		display: grid;
		grid-template-columns: repeat(10, 1fr);
		gap: 6px;
	}
	button {
		min-height: 60px;
		padding: 0;
		border: 0;
		background: var(--panel);
		color: var(--ink);
		cursor: pointer;
		clip-path: polygon(10px 0, 100% 0, calc(100% - 10px) 100%, 0 100%);
	}
	button.on {
		background: var(--accent);
		color: var(--on-accent);
	}
	button:focus-visible {
		outline: 0;
		background: var(--ink);
		color: var(--black);
	}
	@media (max-width: 899px) {
		.pick {
			grid-template-columns: repeat(5, 1fr);
		}
		.card {
			grid-template-columns: 1fr;
		}
		.card > div {
			min-height: 150px;
		}
	}
</style>
