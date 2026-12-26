<script lang="ts">
	import '@fontsource/michroma/latin-400.css';
	import '@fontsource-variable/overpass/wght.css';
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import Logo from '#lib/components/Logo.svelte';
	import Nav from '#lib/components/Nav.svelte';
	import { repoUrl } from '#lib/site.js';
	import { afterNavigate, beforeNavigate } from '$app/navigation';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	// Smooth scrolling is for links inside a page. Another page starts at once in the right place.
	beforeNavigate(({ from, to }) => {
		if (from?.url.pathname !== to?.url.pathname) document.documentElement.style.scrollBehavior = 'auto';
	});
	afterNavigate(() => {
		requestAnimationFrame(() => (document.documentElement.style.scrollBehavior = ''));
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<a class="btn skip" href="#main">Skip to the content</a>
<Nav />
<main id="main">
	{@render children()}
</main>
<footer class="wide">
	<Logo />
	<nav aria-label="More"><a href="/wiki">Wiki</a><a href={repoUrl}>GitHub</a><a href="{repoUrl}/issues">Report a bug</a></nav>
	<p>A fan-made mod. Not an official BeamNG product.</p>
</footer>

<style>
	footer {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 16px 40px;
		padding-top: 34px;
		padding-bottom: 34px;
		color: var(--ink);
		font-size: 16px;
	}
	nav {
		display: flex;
		flex-wrap: wrap;
		gap: 8px 28px;
		font-weight: 800;
	}
	nav a {
		padding: 6px 0;
		color: inherit;
		text-underline-offset: 6px;
	}
	p {
		color: var(--soft);
	}
</style>
