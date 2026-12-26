<script lang="ts">
	import { page } from '$app/state';
	import { nav } from '#lib/site.js';
	import Icon from './Icon.svelte';
	import Logo from './Logo.svelte';

	let here = $state('');
	let menu: HTMLDialogElement;

	// The link of the part in the middle of the screen is lit.
	$effect(() => {
		here = '';
		if (page.url.pathname !== '/') return;
		const seen = new IntersectionObserver(
			(all) => {
				for (const e of all) {
					if (e.isIntersecting) here = e.target.id;
					else if (here === e.target.id) here = '';
				}
			},
			{ rootMargin: '-45% 0px -50%' }
		);
		for (const n of nav) {
			const part = document.getElementById(n.href.split('#')[1] ?? '');
			if (part) seen.observe(part);
		}
		return () => seen.disconnect();
	});
</script>

<header>
	<a class="home" href="/" aria-label="Beam for Speed, to the top"><Logo /></a>
	<nav aria-label="Main">
		{#each nav as n (n.href)}<a class={{ on: n.href === `/#${here}` || n.href === page.url.pathname }} aria-current={n.href === page.url.pathname ? 'page' : undefined} href={n.href}>{n.label}</a>{/each}
	</nav>
	<a class="btn get" href="/#install">Install</a>
	<button class="open" type="button" aria-label="Menu" onclick={() => menu.showModal()}><Icon name="menu" /></button>
</header>

<!-- A click on a link or beside it closes the menu. -->
<dialog bind:this={menu} aria-label="Menu" onclick={() => menu.close()}>
	<button class="open" type="button" aria-label="Close"><Icon name="close" /></button>
	{#each [...nav, { href: '/#install', label: 'Install' }] as n (n.href)}<a class="big" href={n.href}>{n.label}</a>{/each}
</dialog>

<style>
	header {
		position: sticky;
		top: 0;
		z-index: 10;
		display: flex;
		align-items: stretch;
		height: 64px;
		background: var(--black);
	}
	.home {
		display: grid;
		place-items: center;
		grid-auto-flow: column;
		gap: 34px;
		padding-left: max(var(--side), (100vw - 1480px) / 2);
		color: var(--ink);
		text-decoration: none;
	}
	/* Three slanted stripes, the same as beside the cars. */
	.home::after {
		content: '';
		width: 36px;
		height: 100%;
		background: repeating-linear-gradient(90deg, var(--accent) 0 6px, transparent 6px 15px);
		transform: skewX(-22deg);
	}
	nav {
		display: flex;
		align-items: center;
		gap: 2px;
		margin-left: 14px;
	}
	nav a {
		padding: 9px 15px;
		color: var(--ink);
		font: 400 13px/1 var(--race);
		-webkit-text-stroke: 0.03em currentColor;
		text-decoration: none;
		text-transform: uppercase;
		clip-path: polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%);
	}
	nav a.on,
	nav a:focus-visible {
		outline: 0;
		background: var(--ink);
		color: var(--black);
	}
	@media (hover: hover) {
		nav a:hover {
			background: var(--ink);
			color: var(--black);
		}
	}
	.get {
		align-self: center;
		min-height: 40px;
		margin: 0 max(var(--side), (100vw - 1480px) / 2) 0 auto;
	}
	.open {
		display: none;
		place-items: center;
		width: 64px;
		height: 64px;
		margin-left: auto;
		border: 0;
		background: none;
		color: var(--ink);
	}
	dialog {
		width: 100vw;
		max-width: none;
		height: 100dvh;
		max-height: none;
		margin: 0;
		padding: 100px var(--side);
		border: 0;
		background: var(--accent);
		color: var(--on-accent);
	}
	dialog a {
		display: block;
		padding: 12px 0;
		color: inherit;
		text-decoration: none;
	}
	dialog .open {
		color: inherit;
		position: absolute;
		top: 0;
		right: 0;
	}
	@media (max-width: 1099px) {
		nav,
		.get {
			display: none;
		}
		.open {
			display: grid;
		}
	}
</style>
