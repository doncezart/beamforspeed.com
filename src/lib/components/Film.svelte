<script lang="ts">
	import { onMount } from 'svelte';
	import Icon from './Icon.svelte';

	/** A silent film that runs in a loop while it is on the screen. It fills its box. `small` is the lighter file for phones. */
	let { film, small = film, image, alt }: { film: string; small?: string; image: string; alt: string } = $props();

	let video: HTMLVideoElement;
	let paused = $state(true);
	/** The film is on the screen. Nothing is loaded or played before. */
	let seen = $state(false);
	/** The visitor wants films to run. */
	let run = $state(true);
	let phone = $state(false);

	onMount(() => {
		run = !matchMedia('(prefers-reduced-motion: reduce)').matches;
		phone = matchMedia('(max-width: 899px)').matches;
		const eye = new IntersectionObserver(([e]) => (seen = e.isIntersecting), { threshold: 0.25 });
		eye.observe(video);
		return () => eye.disconnect();
	});
	$effect(() => {
		video.muted = true;
		if (seen && run) video.play().catch(() => {});
		else video.pause();
	});
</script>

<video bind:this={video} bind:paused src={phone ? small : film} poster={image} loop muted playsinline preload="none" aria-label={alt}></video>
<button class="tool" type="button" aria-label={paused ? 'Play' : 'Pause'} onclick={() => (run = paused)}><Icon name={paused ? 'play' : 'pause'} /></button>

<style>
	video {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: var(--at, 50% 50%);
	}
	.tool {
		position: absolute;
		z-index: 2;
		top: var(--tool-top, auto);
		right: 24px;
		bottom: var(--tool-bottom, 24px);
	}
</style>
