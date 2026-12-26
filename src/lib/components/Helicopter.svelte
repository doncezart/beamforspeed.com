<script lang="ts">
	import picture from '#lib/images/helicopter.webp';
	import Scene from './Scene.svelte';
	import Tell from './Tell.svelte';

	// The picture is 2400 x 1350. It fills its box, and this part of it stays in view.
	const at = { wide: [0.5, 0.2], phone: [0.84, 0.3] };
	const place = ([x, y]: number[]) => `${x * 100}% ${y * 100}%`;

	let width = $state(0);
	let height = $state(0);
	let mouse = $state<[number, number]>();
	/** The searchlight stands on the orange car until the mouse takes it. */
	const light = $derived.by(() => {
		if (mouse || !width) return mouse ?? [0, 0];
		const size = Math.max(width / 2400, height / 1350);
		const [x, y] = width < 900 ? at.phone : at.wide;
		return [1704 * size - (2400 * size - width) * x, 373 * size - (1350 * size - height) * y];
	});
	const follow = (e: PointerEvent) => {
		if (e.pointerType !== 'mouse') return;
		const box = (e.currentTarget as HTMLElement).getBoundingClientRect();
		mouse = [e.clientX - box.left, e.clientY - box.top];
	};
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div onpointermove={follow} onpointerleave={() => (mouse = undefined)}>
	<Scene image={picture} alt="Two police cars follow the orange car along a street at night, seen from a helicopter" at={place(at.wide)} phone={place(at.phone)}>
		{#snippet over()}<div class="light" bind:clientWidth={width} bind:clientHeight={height} style:--x="{light[0]}px" style:--y="{light[1]}px"></div>{/snippet}
		<Tell heat={6} title="Eyes above" text="While the helicopter sees you, every police car knows where you are." beat="Drive under a bridge or into a forest." />
	</Scene>
</div>

<style>
	.light {
		position: absolute;
		inset: 0;
		background: radial-gradient(circle max(15vw, 150px) at var(--x) var(--y), rgba(220, 235, 255, 0.1) 0 70%, rgba(6, 6, 7, 0.62) 100%);
	}
</style>
