<script lang="ts">
	import type { Snippet } from 'svelte';
	import Film from './Film.svelte';

	/** A picture or a film over the whole width with words on it. On phones the picture stands above the words.
	    `at` and `phone` say which part of the picture always stays visible.
	    `flat` makes it lower on phones, so that a wide subject fits. */
	let { image, alt, at = '50% 50%', phone = at, top = false, flat = false, film, small, over, children }: { image: string; film?: string; small?: string; alt: string; at?: string; phone?: string; top?: boolean; flat?: boolean; over?: Snippet; children: Snippet } = $props();
</script>

<div class={['scene', { top, flat }]} style:--at={at} style:--phone={phone}>
	<div class="pic">
		{#if film}{#key film}<Film {film} {small} {image} {alt} />{/key}{:else}<img src={image} {alt} loading="lazy" />{/if}
		{@render over?.()}
	</div>
	<div class="words wide">{@render children()}</div>
</div>

<style>
	.scene {
		position: relative;
		display: grid;
		align-items: end;
		min-height: min(100svh, 1150px);
		overflow: hidden;
	}
	.scene.top {
		align-items: center;
	}
	.pic {
		--tool-top: 88px;
		--tool-bottom: auto;
		position: absolute;
		inset: 0;
	}
	img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: var(--at);
	}
	.pic::after {
		content: '';
		position: absolute;
		inset: 0 0 -1px;
		background:
			linear-gradient(0deg, var(--black), rgba(6, 6, 7, 0) 50%),
			linear-gradient(180deg, var(--black), rgba(6, 6, 7, 0) 22%),
			linear-gradient(90deg, rgba(6, 6, 7, 0.6), rgba(6, 6, 7, 0) 50%);
		pointer-events: none;
	}
	.words {
		position: relative;
		display: flex;
		flex-wrap: wrap;
		align-items: end;
		justify-content: space-between;
		gap: 32px 64px;
		padding-top: 96px;
		padding-bottom: clamp(56px, 6vw, 104px);
		pointer-events: none;
	}
	.words > :global(*) {
		pointer-events: auto;
	}
	@media (max-width: 899px) {
		.scene,
		.scene.top {
			display: block;
			min-height: 0;
		}
		.pic {
			--at: var(--phone);
			--tool-top: 24px;
			position: relative;
			height: 58svh;
		}
		.flat .pic {
			height: 92vw;
			max-height: 58svh;
		}
		.pic::after {
			background: linear-gradient(0deg, var(--black), rgba(6, 6, 7, 0) 45%), linear-gradient(180deg, var(--black), rgba(6, 6, 7, 0) 16%);
		}
		.words {
			padding-top: 0;
			padding-bottom: 72px;
		}
	}
</style>
