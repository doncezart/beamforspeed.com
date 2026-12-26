<script lang="ts">
	import { radio } from '#lib/site.js';
	import Icon from './Icon.svelte';

	let paused = $state(false);
</script>

<div class={['ticker', 'data', { paused }]} role="group" aria-label="Police radio">
	<button type="button" aria-label={paused ? 'Play' : 'Pause'} onclick={() => (paused = !paused)}><Icon name={paused ? 'play' : 'pause'} /></button>
	<div class="run">
		{#each [0, 1, 2, 3] as copy (copy)}
			<ul aria-hidden={copy > 0}>{#each radio as r (r)}<li>{r}</li>{/each}</ul>
		{/each}
	</div>
</div>

<style>
	.ticker {
		display: flex;
		overflow: hidden;
		border-block: 1px solid var(--line);
		background: var(--black);
	}
	button {
		position: relative;
		z-index: 1;
		display: grid;
		flex: none;
		place-items: center;
		width: 52px;
		height: 48px;
		border: 0;
		background: var(--red);
		color: var(--black);
		cursor: pointer;
	}
	.run,
	ul {
		display: flex;
		flex: none;
	}
	.run {
		animation: run 60s linear infinite;
	}
	.paused .run {
		animation-play-state: paused;
	}
	@keyframes run {
		to {
			transform: translateX(-50%);
		}
	}
	li {
		padding: 0 34px;
		border-right: 1px solid var(--line);
		line-height: 48px;
		white-space: nowrap;
	}
</style>
