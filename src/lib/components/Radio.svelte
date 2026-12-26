<script lang="ts">
	import { radioClips } from '#lib/site.js';
	import Icon from './Icon.svelte';

	let player: HTMLAudioElement;
	let at = $state(-1);
	let time = $state(0);
	let length = $state(1);

	function press(i: number) {
		if (at === i) {
			player.pause();
			at = -1;
			return;
		}
		at = i;
		time = 0;
		player.src = radioClips[i].sound;
		player.play().catch(() => (at = -1));
	}
</script>

<div class="radio wide">
	<div>
		<h3 class="big">Listen in</h3>
		<p class="lead">14 voices give orders and report what they see. Listen, and you know their plan.</p>
	</div>
	<ul>
		{#each radioClips as c, i (c.line)}
			<li>
				<button class={{ on: at === i }} type="button" aria-label="{at === i ? 'Stop' : 'Play'}: {c.who}, {c.line}" style:--done={at === i ? time / length : 0} onclick={() => press(i)}>
					<Icon name={at === i ? 'pause' : 'play'} /><span class="data">{c.who}</span><b>{c.line}</b>
				</button>
			</li>
		{/each}
	</ul>
	<audio bind:this={player} bind:currentTime={time} onloadedmetadata={() => (length = player.duration || 1)} onended={() => (at = -1)} preload="none"></audio>
</div>

<style>
	.radio {
		display: grid;
		grid-template-columns: 1fr 1.3fr;
		align-items: center;
		gap: 48px clamp(32px, 6vw, 120px);
		padding-top: clamp(80px, 9vw, 160px);
		padding-bottom: clamp(80px, 9vw, 160px);
		background: var(--red);
		color: var(--black);
	}
	.lead {
		max-width: 30ch;
		margin-top: 24px;
	}
	li {
		border-top: 2px solid rgba(6, 6, 7, 0.35);
	}
	li:last-child {
		border-bottom: 2px solid rgba(6, 6, 7, 0.35);
	}
	button {
		position: relative;
		display: grid;
		grid-template-columns: 24px 96px 1fr;
		align-items: center;
		gap: 16px;
		width: 100%;
		min-height: 76px;
		padding: 0 16px;
		border: 0;
		background: none;
		color: inherit;
		text-align: left;
		cursor: pointer;
	}
	b {
		font-weight: 800;
		font-size: clamp(18px, 1.5vw, 24px);
		line-height: 1.25;
	}
	/* The line at the bottom shows how much of the clip was played. */
	button::after {
		content: '';
		position: absolute;
		inset: auto 0 0;
		height: 4px;
		background: var(--accent);
		transform: scaleX(var(--done));
		transform-origin: 0;
	}
	button.on {
		background: var(--black);
		color: var(--ink);
	}
	button:focus-visible {
		outline-color: var(--black);
	}
	@media (hover: hover) {
		button:hover {
			background: var(--black);
			color: var(--ink);
		}
	}
	@media (max-width: 899px) {
		.radio {
			grid-template-columns: 1fr;
		}
		button {
			grid-template-columns: 24px 1fr;
			gap: 0 14px;
			min-height: 84px;
			padding: 12px;
		}
		button :global(.icon) {
			grid-row: span 2;
		}
	}
</style>
