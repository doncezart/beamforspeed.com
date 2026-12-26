<script lang="ts">
	import { maps } from '#lib/site.js';
	import Scene from './Scene.svelte';

	let at = $state(0);
	const map = $derived(maps[at]);
</script>

<Scene image={map.image} film={map.film} small={map.small} alt={map.alt} at={map.at} phone={map.phone} flat>
	<div class="words">
		<h2 class="big">Every map</h2>
		<p class="lead" aria-live="polite">{map.text}</p>
	</div>
	<div class="pick" role="group" aria-label="Maps">
		{#each maps as m, i (m.name)}<button class={{ on: i === at }} type="button" aria-pressed={i === at} onclick={() => (at = i)}>{m.name}</button>{/each}
	</div>
</Scene>

<style>
	.lead {
		min-height: 3em;
		max-width: 30ch;
		margin-top: 20px;
	}
	.pick {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
	}
	button {
		min-height: 56px;
		padding: 0 30px;
		border: 0;
		background: rgba(6, 6, 7, 0.82);
		color: var(--ink);
		font: inherit;
		font-weight: 800;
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
	@media (hover: hover) {
		button:not(.on):hover {
			background: #26272b;
		}
	}
	@media (max-width: 899px) {
		button {
			padding: 0 20px;
		}
	}
</style>
