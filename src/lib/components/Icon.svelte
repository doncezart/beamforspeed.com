<script lang="ts">
	import { icons, type IconName } from '#lib/icons.js';

	let { name }: { name: IconName } = $props();
	const icon: { s: string; f?: string } = $derived(icons[name]);
</script>

<svg
	class="icon"
	viewBox="0 0 24 24"
	fill="none"
	stroke="currentColor"
	stroke-width="2"
	stroke-linecap="round"
	stroke-linejoin="round"
	aria-hidden="true"
>
	<path d={icon.s} />
	{#if icon.f}<path d={icon.f} fill="currentColor" stroke="none" />{/if}
</svg>
