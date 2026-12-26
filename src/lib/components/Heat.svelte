<script lang="ts">
	import { heats } from '#lib/site.js';
	import picture from '#lib/images/chase.webp';
	import Scene from './Scene.svelte';

	let heat = $state(6);
	const level = $derived(heats[heat - 1]);
	const tone = $derived(heat > 7 ? 'var(--red)' : heat > 3 ? '#ffc53d' : 'var(--ink)');
</script>

<Scene image={picture} alt="Three police cars chase the orange coupe over a wet bridge at night" at="64% 50%" phone="53% 50%">
	{#snippet over()}<div class="glow" style:opacity={(heat - 1) / 9}></div>{/snippet}
	<h2 class="big">They don’t<br />give up</h2>
	<div class="hud" style:--tone={tone}>
		<label class="data" for="heat">Heat <b class="mid">{heat}<span>/10</span></b></label>
		<div class="bar">
			<div class="cells" aria-hidden="true">{#each { length: 10 } as _, i (i)}<i class={{ on: i < heat }}></i>{/each}</div>
			<input id="heat" type="range" min="1" max="10" bind:value={heat} />
		</div>
		<div class="level" aria-live="polite">
			<p><b>{level.name}</b><span class="data">Up to {level.cars} cars</span></p>
			<p>{level.news}</p>
		</div>
	</div>
</Scene>

<style>
	.glow {
		position: absolute;
		inset: 0;
		background: radial-gradient(ellipse 60% 70% at 55% 45%, rgba(255, 69, 58, 0.2), rgba(255, 69, 58, 0) 100%);
		mix-blend-mode: screen;
		transition: opacity 0.3s;
	}
	.hud {
		width: min(420px, 100%);
		padding: 22px 26px 24px;
		border-left: 3px solid var(--red);
		background: rgba(6, 6, 7, 0.82);
	}
	label {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
	}
	label b {
		color: var(--tone);
		font-size: 32px;
	}
	label span {
		color: var(--soft);
		font-size: 0.5em;
	}
	.level {
		display: grid;
		gap: 4px;
		min-height: 76px;
		margin-top: 20px;
		align-content: start;
	}
	.level p:first-child {
		display: flex;
		justify-content: space-between;
		gap: 12px;
	}
	.level b {
		font-weight: 800;
	}
	.level p:last-child {
		color: var(--soft);
		font-size: 16px;
	}
	.bar {
		position: relative;
		margin-top: 14px;
	}
	.cells {
		display: grid;
		grid-template-columns: repeat(10, 1fr);
		gap: 4px;
	}
	.cells i {
		height: 18px;
		background: rgba(244, 246, 248, 0.18);
		transform: skewX(-14deg);
	}
	.cells i.on {
		background: var(--tone);
	}
	input {
		position: absolute;
		inset: -14px 0;
		width: 100%;
		margin: 0;
		appearance: none;
		background: none;
		cursor: ew-resize;
	}
	input::-webkit-slider-thumb {
		width: 6px;
		height: 34px;
		appearance: none;
		background: #fff;
	}
	input::-moz-range-thumb {
		width: 6px;
		height: 34px;
		border: 0;
		border-radius: 0;
		background: #fff;
	}
</style>
