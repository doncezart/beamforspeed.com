<script lang="ts">
	import { cars } from '#lib/site.js';

	let at = $state(1);
</script>

<div class="cars">
	<div class="list">
		<h2 class="big">Pick your<br />first car</h2>
		<ul>
			{#each cars as c, i (c.name)}
				<li>
					<button class={{ on: at === i }} type="button" aria-pressed={at === i} onclick={() => (at = i)} onpointerenter={(e) => e.pointerType === 'mouse' && (at = i)}>
						<span class="mid">{c.name}</span><span class="data">{c.power}</span><span class="data">{c.drive}</span>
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
		<div class="pics">
			{#each cars as c, i (c.name)}
				<img class={{ on: at === i }} src={c.image} alt={at === i ? c.name : ''} width="1600" height="1280" loading="lazy" />
			{/each}
		</div>
	</div>
</div>

<style>
	.cars {
		display: grid;
		grid-template-columns: 1fr 1fr;
		overflow: hidden;
		background: var(--paper);
		color: var(--black);
	}
	.list {
		padding: clamp(64px, 7vw, 120px) 5.5vw clamp(64px, 7vw, 120px) max(var(--side), (100vw - 1480px) / 2);
	}
	.list .big {
		font-size: clamp(29px, 3.6vw, 66px);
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
		grid-template-columns: 1fr 72px 116px;
		align-items: center;
		gap: 12px;
		width: 100%;
		min-height: 68px;
		padding: 0 18px;
		border: 0;
		background: none;
		color: inherit;
		text-align: left;
		cursor: pointer;
	}
	button.on {
		background: var(--accent);
		color: var(--on-accent);
	}
	button:focus-visible {
		outline-color: var(--black);
		outline-offset: -4px;
	}
	.mid {
		font-size: clamp(14px, 1.05vw, 18px);
	}
	.stage {
		position: relative;
		min-height: 420px;
	}
	svg {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		overflow: visible;
		fill: var(--accent);
	}
	.pics {
		position: absolute;
		inset: 0;
		background: #3c3a44;
		clip-path: polygon(22% 0, 100% 0, 100% 100%, 0 100%);
	}
	img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: 60% 50%;
		opacity: 0;
		transform: translateX(5%);
		transition:
			opacity 0.25s,
			transform 0.5s var(--ease);
	}
	img.on {
		opacity: 1;
		transform: none;
	}
	@media (max-width: 899px) {
		.cars {
			grid-template-columns: 1fr;
		}
		.list {
			padding: 56px var(--side) 32px;
		}
		.stage {
			min-height: 0;
			aspect-ratio: 1.25;
			order: 1;
		}
		button {
			grid-template-columns: 1fr auto;
			min-height: 58px;
			padding: 0 12px;
		}
		button .data:last-child {
			display: none;
		}
	}
</style>
