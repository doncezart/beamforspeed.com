<script lang="ts">
	import { powers } from '#lib/site.js';
	import film from '#lib/video/smoke.mp4';
	import small from '#lib/video/smoke-small.mp4';
	import still from '#lib/images/smoke.webp';
	import Scene from './Scene.svelte';
</script>

<Scene image={still} {film} {small} alt="The orange coupe leaves a wall of smoke in front of the police behind it" at="50% 50%" phone="52% 50%">
	<div>
		<h3 class="big">Four powers</h3>
		<p class="lead">Every car has them. They cost nothing and come back.</p>
	</div>
</Scene>
<div class="powers">
	<ul>
		{#each powers as p (p.name)}<li><h4 class="big">{p.name}</h4><p>{p.text}</p></li>{/each}
	</ul>
</div>

<style>
	.powers {
		padding: 0 0 clamp(56px, 6vw, 110px);
		overflow: hidden;
	}
	/* Four slanted fields from edge to edge. */
	ul {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 8px;
		margin: 0 -40px;
	}
	li {
		display: grid;
		align-content: end;
		gap: 14px;
		min-height: clamp(220px, 19vw, 340px);
		padding: 40px 72px 40px 56px;
		background: var(--panel);
		clip-path: polygon(48px 0, 100% 0, calc(100% - 48px) 100%, 0 100%);
		transition: background 0.2s, color 0.2s;
	}
	li:first-child {
		padding-left: calc(40px + var(--side));
	}
	h4 {
		font-size: clamp(22px, 2.3vw, 42px);
	}
	.lead {
		max-width: 32ch;
		margin-top: 24px;
	}
	li p {
		max-width: 24ch;
		color: var(--soft);
	}
	@media (hover: hover) {
		li:hover {
			background: var(--accent);
			color: var(--on-accent);
		}
		li:hover p {
			color: inherit;
		}
	}
	@media (max-width: 1099px) {
		ul {
			grid-template-columns: 1fr;
			margin-inline: 0;
		}
		li,
		li:first-child {
			min-height: 0;
			padding: 28px var(--side);
			clip-path: none;
		}
		li p {
			max-width: none;
		}
	}
</style>
