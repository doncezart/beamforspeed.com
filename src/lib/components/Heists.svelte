<script lang="ts">
	import { heists } from '#lib/site.js';
	import picture from '#lib/images/truck.webp';
	import Scene from './Scene.svelte';
</script>

<Scene image={picture} alt="The orange coupe hits the back of a red armoured truck at night, sparks fly, a police car follows" at="60% 40%" phone="76% 40%" flat>
	<div>
		<h3 class="big">Rob a truck</h3>
		<p class="lead">Break the armour, load the bags, lose the police. Only then you are paid.</p>
	</div>
</Scene>
<div class="wide">
	<!-- The bigger the loot, the bigger the number. -->
	<ol>
		{#each heists as h, i (h.name)}<li style:--step={i}><strong class="big">{h.pay}</strong><span>{h.name}</span></li>{/each}
	</ol>
</div>

<style>
	.lead {
		max-width: 32ch;
		margin-top: 24px;
	}
	ol {
		display: flex;
		flex-wrap: wrap;
		align-items: end;
		justify-content: space-between;
		gap: 28px 32px;
		padding: clamp(40px, 4vw, 72px) 0 clamp(80px, 9vw, 160px);
	}
	li {
		display: grid;
		gap: 0.5em;
	}
	strong {
		color: var(--accent);
		font-size: calc(clamp(20px, 1.5vw, 28px) + var(--step) * clamp(5px, 0.55vw, 11px));
		line-height: 1.05;
	}
	span {
		color: var(--soft);
	}
	@media (max-width: 899px) {
		ol {
			display: grid;
			padding-top: 0;
		}
		strong {
			font-size: calc(24px + var(--step) * 8px);
		}
	}
</style>
