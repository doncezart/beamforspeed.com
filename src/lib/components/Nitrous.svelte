<script lang="ts">
	import picture from '#lib/images/nitrous.webp';
	import Scene from './Scene.svelte';
	import Tell from './Tell.svelte';

	/** How full the bottle is, 0 to 1. A full one lasts 6 s, as in the mod. */
	let fill = $state(1);
	let held = $state(false);
	const on = $derived(held && fill > 0);

	$effect(() => {
		if (!held && fill >= 1) return;
		let last = performance.now();
		let id = requestAnimationFrame(function step(now) {
			fill = Math.min(1, Math.max(0, fill + ((now - last) / 1000) * (held ? -1 / 6 : 1 / 2)));
			last = now;
			id = requestAnimationFrame(step);
		});
		return () => cancelAnimationFrame(id);
	});
	const key = (e: KeyboardEvent, down: boolean) => {
		if (e.key !== ' ' && e.key !== 'Enter') return;
		e.preventDefault();
		held = down;
	};
</script>

<div class={['nitrous', { on }]}>
	<Scene image={picture} alt="The orange coupe and a police car side by side on a wet bridge, seen from behind" at="62% 50%" phone="62% 40%">
		<Tell title="Nitrous" text="Every car has it. Drift, pass close or drive against the traffic to fill it." />
		<div class="hold">
			<div class="bar" aria-hidden="true"><i style:transform="scaleX({fill})"></i></div>
			<button
				class="btn"
				type="button"
				onpointerdown={(e) => {
					e.currentTarget.setPointerCapture(e.pointerId);
					held = true;
				}}
				onpointerup={() => (held = false)}
				onpointercancel={() => (held = false)}
				onkeydown={(e) => key(e, true)}
				onkeyup={(e) => key(e, false)}
				onblur={() => (held = false)}
				oncontextmenu={(e) => e.preventDefault()}>Hold to boost</button
			>
		</div>
	</Scene>
</div>

<style>
	.nitrous :global(.pic img) {
		transition: transform 0.9s var(--ease), filter 0.3s;
		transform-origin: 52% 42%;
	}
	.on :global(.pic img) {
		filter: brightness(1.35) saturate(1.15);
		transform: scale(1.14);
	}
	.hold {
		display: grid;
		gap: 16px;
		width: min(340px, 100%);
	}
	.bar {
		height: 18px;
		background: rgba(244, 246, 248, 0.2);
		transform: skewX(-14deg);
	}
	.bar i {
		display: block;
		height: 100%;
		background: var(--accent);
		transform-origin: 0;
	}
	.btn {
		min-height: 60px;
		touch-action: none;
		user-select: none;
		-webkit-touch-callout: none;
	}
	@media (prefers-reduced-motion: reduce) {
		.on :global(.pic img) {
			transform: none;
		}
	}
</style>
