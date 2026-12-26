<script lang="ts">
	import { onMount } from 'svelte';
	import { facts } from '#lib/site.js';
	import poster from '#lib/images/hero.webp';
	import film from '#lib/video/hero.mp4';
	import small from '#lib/video/hero-small.mp4';
	import Icon from './Icon.svelte';

	let video: HTMLVideoElement;
	let paused = $state(true);
	/** Chosen in the browser: phones get the lighter film. Until then the first picture stands there. */
	let src = $state<string>();

	onMount(() => {
		src = matchMedia('(max-width: 899px)').matches ? small : film;
		// `muted` has to be set here, or some browsers refuse to start the video.
		video.muted = true;
		video.autoplay = !matchMedia('(prefers-reduced-motion: reduce)').matches;
	});
</script>

<section class="hero">
	<video bind:this={video} bind:paused loop muted playsinline preload="metadata" {poster} {src} aria-label="Short cuts from the mod: the orange coupe flees from the police through a canyon, over a city hill, through smoke at night and along a coast, and races a white sports car"></video>
	<div class="shade"></div>
	<div class="words wide">
		<h1 class="big">Outrun <br />the law</h1>
		<div class="row">
			<p class="lead">Police chases, street races and a career for BeamNG.drive.</p>
			<div class="acts">
				<a class="btn" href="#install">Get the mod</a>
				<a class="btn plain" href="/wiki">How it works</a>
			</div>
		</div>
	</div>
	<div class="tools wide">
		<button class="tool" type="button" aria-label={paused ? 'Play' : 'Pause'} onclick={() => (paused = !paused)}><Icon name={paused ? 'play' : 'pause'} /></button>
	</div>
	<div class="wide">
		<dl>
			{#each facts as f (f.name)}<div><dt class="data">{f.name}</dt><dd class="mid">{f.value}</dd></div>{/each}
		</dl>
	</div>
</section>

<style>
	.hero {
		position: relative;
		display: grid;
		grid-template-rows: 1fr auto;
		min-height: calc(100svh - 64px);
		overflow: hidden;
	}
	video,
	.shade {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	.shade {
		background:
			linear-gradient(0deg, var(--black), rgba(6, 6, 7, 0.7) 24%, rgba(6, 6, 7, 0) 50%),
			linear-gradient(180deg, rgba(6, 6, 7, 0.5), rgba(6, 6, 7, 0) 18%);
	}
	.words {
		position: relative;
		align-self: end;
		padding-top: 48px;
		padding-bottom: 40px;
	}
	h1 {
		font-size: clamp(44px, 6.5vw, 108px);
		line-height: 1.02;
	}
	.row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 24px 64px;
		margin-top: 24px;
	}
	.lead {
		max-width: 34ch;
	}
	.acts {
		display: flex;
		flex-wrap: wrap;
		gap: 12px 4px;
	}
	.tools {
		position: absolute;
		top: 24px;
		right: 0;
		display: flex;
		gap: 8px;
	}
	dl {
		position: relative;
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		border-top: 1px solid var(--line);
	}
	dl div {
		padding: 20px 24px 26px;
		border-left: 1px solid var(--line);
	}
	dl div:first-child {
		padding-left: 0;
		border-left: 0;
	}
	dt {
		color: var(--soft);
	}
	dd {
		margin-top: 6px;
	}
	@media (min-width: 900px) {
		h1 {
			white-space: nowrap;
		}
		h1 br {
			display: none;
		}
		/* The film ends above the row of numbers, so that the cars stand above the title. */
		video,
		.shade {
			height: calc(100% - 110px);
		}
	}
	@media (max-width: 899px) {
		/* The film takes the upper part, so that the whole car is in the picture. */
		video,
		.shade {
			height: 46svh;
		}
		video {
			object-position: 45% 50%;
		}
		.shade {
			background: linear-gradient(0deg, var(--black), rgba(6, 6, 7, 0) 45%);
		}
		.words {
			align-self: end;
			padding-bottom: 32px;
		}
		.tools {
			top: 16px;
		}
		dl {
			grid-template-columns: 1fr 1fr;
		}
		dl div {
			padding: 14px 16px 16px;
		}
		dl div:nth-child(odd) {
			padding-left: 0;
			border-left: 0;
		}
		dl div:nth-child(n + 3) {
			border-top: 1px solid var(--line);
		}
	}
</style>
