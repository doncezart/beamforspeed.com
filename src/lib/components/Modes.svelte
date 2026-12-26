<script lang="ts">
	import { modes } from '#lib/site.js';
</script>

<div class="modes">
	{#each modes as m (m.name)}
		<article>
			<div class="pic">
				<img src={m.image} alt={m.alt} width="1100" height="1283" loading="lazy" />
				<svg viewBox="0 0 200 130" aria-hidden="true"><path d={m.route} pathLength="1" /></svg>
				<div class="name"><h3 class="big">{m.name}</h3><p>{m.text}</p></div>
			</div>
			<dl>
				{#each m.data as [name, value] (name)}<div><dt class="data">{name}</dt><dd>{value}</dd></div>{/each}
			</dl>
		</article>
	{/each}
</div>

<style>
	.modes {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 16px;
	}
	article {
		display: grid;
		grid-template-rows: 1fr auto;
		background: var(--panel);
	}
	.pic {
		position: relative;
		overflow: hidden;
		aspect-ratio: 0.86;
	}
	img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 0.6s var(--ease);
	}
	.pic::after {
		content: '';
		position: absolute;
		inset: 0;
		background: linear-gradient(0deg, rgba(6, 6, 7, 0.9), rgba(6, 6, 7, 0) 42%);
	}
	svg {
		position: absolute;
		top: 9%;
		left: 24%;
		z-index: 1;
		width: 52%;
		overflow: visible;
		fill: none;
		stroke: #fff;
		stroke-width: 3.4;
		stroke-linejoin: round;
		stroke-dasharray: 1;
	}
	.name {
		position: absolute;
		inset: auto 24px 22px;
		z-index: 1;
	}
	.name .big {
		font-size: clamp(24px, 2.35vw, 42px);
	}
	.name p {
		margin-top: 10px;
		text-wrap: balance;
	}
	dl {
		display: grid;
		grid-template-columns: repeat(3, auto);
		border-top: 3px solid transparent;
		transition: border-color 0.16s;
	}
	dl div {
		padding: 16px 8px 18px 24px;
		border-left: 1px solid var(--line);
	}
	dl div:first-child {
		border-left: 0;
	}
	dt {
		color: var(--soft);
	}
	dd {
		margin-top: 2px;
		font-weight: 800;
		font-size: 18px;
	}
	@media (hover: hover) {
		article:hover img {
			transform: scale(1.05);
		}
		article:hover dl {
			border-color: var(--accent);
		}
		/* The route is driven once. */
		article:hover path {
			animation: drive 1.4s var(--ease);
			stroke: var(--accent);
		}
	}
	@keyframes drive {
		from {
			stroke-dashoffset: 1;
		}
	}
	@media (max-width: 899px) {
		.modes {
			grid-template-columns: 1fr;
		}
		.pic {
			aspect-ratio: 1.05;
		}
		.name .big {
			font-size: 30px;
		}
	}
</style>
