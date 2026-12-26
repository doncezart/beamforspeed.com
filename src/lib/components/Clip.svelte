<script lang="ts">
	import type { Threat } from '#lib/site.js';
	import Film from './Film.svelte';
	import Tell from './Tell.svelte';

	/** One feature with a film that runs to the edge of the screen. `flip` puts the film on the left. */
	let { item, flip = false }: { item: Threat; flip?: boolean } = $props();
</script>

<div class={['clip', { flip }]}>
	<div class="words"><Tell {...item} /></div>
	<div class="stage">
		<Film film={item.film} image={item.image} alt="{item.title}: {item.text}" />
	</div>
</div>

<style>
	.clip {
		--edge: max(var(--side), (100vw - 1480px) / 2);
		display: grid;
		grid-template-columns: 1fr 1.65fr;
		align-items: center;
		padding: clamp(56px, 6vw, 110px) 0;
		overflow: hidden;
	}
	.words {
		padding-left: var(--edge);
		padding-right: 24px;
	}
	.stage {
		position: relative;
		height: min(78svh, 46vw);
		background: var(--panel);
		clip-path: polygon(12% 0, 100% 0, 100% 100%, 0 100%);
	}
	.flip {
		grid-template-columns: 1.65fr 1fr;
	}
	.flip .words {
		order: 1;
		padding-right: var(--edge);
		padding-left: 40px;
	}
	.flip .stage {
		clip-path: polygon(0 0, 100% 0, 88% 100%, 0 100%);
	}
	.flip :global(.tool) {
		right: auto;
		left: 24px;
	}
	@media (max-width: 899px) {
		.clip,
		.flip {
			grid-template-columns: 1fr;
			gap: 32px;
			padding: 0 0 72px;
		}
		.words,
		.flip .words {
			order: 1;
			padding: 0 var(--side);
		}
		.stage,
		.flip .stage {
			height: auto;
			aspect-ratio: 4 / 3;
			clip-path: none;
		}
	}
</style>
