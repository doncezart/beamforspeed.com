<script lang="ts">
	import { races } from '#lib/site.js';
	import film from '#lib/video/race-day.mp4';
	import small from '#lib/video/race-day-small.mp4';
	import still from '#lib/images/race-day.webp';
	import picture from '#lib/images/race.webp';
	import Scene from './Scene.svelte';

	let at = $state(0);
</script>

<Scene image={still} {film} {small} alt="The orange coupe overtakes a white sports car on a coast road" at="50% 50%" phone="60% 50%" flat>
	<div>
		<h2 class="big">Honk to race</h2>
		<p class="lead">Drive beside a racer and honk. The race starts right there.</p>
	</div>
</Scene>
<div class="races">
	<div class="list">
		<h3 class="big title">Seven ways<br />to race</h3>
		<ul>
			{#each races as r, i (r.name)}
				<li>
					<button class={{ on: at === i }} type="button" aria-expanded={at === i} onclick={() => (at = i)} onpointerenter={(e) => e.pointerType === 'mouse' && (at = i)}>
						<span class="mid">{r.name}</span>{#if at === i}<span class="more-text">{r.text}</span><b>{r.prize}</b>{/if}
					</button>
				</li>
			{/each}
		</ul>
	</div>
	<div class="stage">
		<!-- Three stripes along the slanted edge of the picture. -->
		<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
			{#each [3, 6, 9] as s (s)}<path d="M{22 - s} 0h1.6L{1.6 - s} 100h-1.6Z" />{/each}
		</svg>
		<img src={picture} alt="The orange coupe and a silver sports car side by side on a highway at dusk" width="2000" height="1600" loading="lazy" />
	</div>
</div>

<style>
	.races {
		display: grid;
		grid-template-columns: 1fr 1.1fr;
		min-height: min(100svh, 1100px);
		overflow: hidden;
		background: var(--paper);
		color: var(--black);
	}
	.list {
		align-self: center;
		padding: clamp(64px, 6vw, 110px) 3vw clamp(64px, 6vw, 110px) max(var(--side), (100vw - 1480px) / 2);
	}
	.lead {
		max-width: 32ch;
		margin-top: 24px;
	}
	.title {
		font-size: clamp(29px, 3.9vw, 70px);
	}
	ul {
		margin-top: 40px;
	}
	li {
		border-top: 1px solid rgba(6, 6, 7, 0.2);
	}
	li:last-child {
		border-bottom: 1px solid rgba(6, 6, 7, 0.2);
	}
	button {
		display: grid;
		grid-template-columns: 1fr auto;
		align-content: center;
		align-items: center;
		gap: 2px 16px;
		width: 100%;
		min-height: 54px;
		padding: 0 18px 0 0;
		border: 0;
		background: none;
		color: inherit;
		text-align: left;
		cursor: pointer;
		transition: padding 0.2s var(--ease);
	}
	button.on {
		min-height: 88px;
		padding-left: 18px;
		background: var(--accent);
		color: var(--on-accent);
	}
	button:focus-visible {
		outline-color: var(--black);
		outline-offset: -4px;
	}
	.more-text {
		grid-row: 2;
	}
	b {
		grid-row: 1 / span 2;
		grid-column: 2;
		font-weight: 800;
	}
	.stage {
		position: relative;
	}
	svg {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		overflow: visible;
		fill: var(--accent);
	}
	img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: 38% 50%;
		clip-path: polygon(22% 0, 100% 0, 100% 100%, 0 100%);
	}
	@media (max-width: 899px) {
		.races {
			grid-template-columns: 1fr;
			min-height: 0;
		}
		.stage {
			order: -1;
			aspect-ratio: 1.2;
		}
		img {
			clip-path: none;
		}
		svg {
			display: none;
		}
		.list {
			padding: 48px var(--side) 64px;
		}
	}
</style>
