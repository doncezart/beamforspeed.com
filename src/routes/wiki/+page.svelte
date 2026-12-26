<script lang="ts">
	import Icon from '#lib/components/Icon.svelte';
	import WikiBlocks from '#lib/components/WikiBlocks.svelte';
	import { repoUrl } from '#lib/site.js';
	import { chapters, type Topic } from '#lib/wiki.js';

	const titles = new Map(chapters.flatMap((c) => c.topics.map((t) => [t.id, t.title] as const)));
	const words = (t: Topic) => JSON.stringify([t.title, t.tag, t.lead, t.blocks]).toLowerCase();
	const book = chapters.map((c) => ({ ...c, topics: c.topics.map((t) => ({ ...t, words: `${c.title.toLowerCase()} ${words(t)}` })) }));

	let query = $state('');
	const asked = $derived(query.toLowerCase().split(/\s+/).filter(Boolean));
	const found = $derived(
		asked.length ? book.map((c) => ({ ...c, topics: c.topics.filter((t) => asked.every((w) => t.words.includes(w))) })).filter((c) => c.topics.length) : book
	);
	const count = $derived(found.reduce((n, c) => n + c.topics.length, 0));

	/** The topic at the top of the screen, and its chapter. */
	let here = $state(chapters[0].topics[0].id);
	const chapter = $derived(found.find((c) => c.topics.some((t) => t.id === here))?.id);
	/** Phones: the contents are open. */
	let open = $state(false);
	let side: HTMLElement;

	$effect(() => {
		void found;
		const seen = new IntersectionObserver((all) => all.forEach((e) => e.isIntersecting && (here = (e.target as HTMLElement).dataset.topic!)), { rootMargin: '-18% 0px -78%' });
		document.querySelectorAll('[data-topic]').forEach((t) => seen.observe(t));
		return () => seen.disconnect();
	});
	// Keeps the lit link in view inside the contents.
	$effect(() => {
		void here;
		const link = side.querySelector<HTMLElement>('a.on');
		if (!link) return;
		const a = link.getBoundingClientRect(), b = side.getBoundingClientRect();
		if (a.top < b.top + 40 || a.bottom > b.bottom - 40) side.scrollTop += a.top - b.top - b.height / 2;
	});
</script>

<svelte:head>
	<title>Wiki: how Beam for Speed works</title>
	<meta name="description" content="Every feature of Beam for Speed with its rules and numbers: heat, police tactics, hiding, powers, races, events and the career." />
</svelte:head>

<div class="top wide">
	<h1 class="big">Wiki</h1>
	<p class="lead">Every feature with its rules and numbers. Open the lines with a plus for more.</p>
</div>

<div class="book wide">
	<aside class={{ open }}>
		<div class="find">
			<label><Icon name="search" /><input type="search" placeholder="Search the wiki" aria-label="Search the wiki" bind:value={query} /></label>
			<button type="button" aria-expanded={open} onclick={() => (open = !open)}>Contents<Icon name={open ? 'up' : 'down'} /></button>
		</div>
		<nav aria-label="Contents" bind:this={side}>
			<ul>
				{#each found as c (c.id)}
					<li class={{ now: chapter === c.id, police: c.police }}>
						<a class="chapter" href="#{c.id}" onclick={() => (open = false)}><Icon name={c.icon} />{c.title}</a>
						{#if chapter === c.id || asked.length}
							<ul>
								{#each c.topics as t (t.id)}<li><a class={{ on: here === t.id }} href="#{t.id}" onclick={() => (open = false)}>{t.title}</a></li>{/each}
							</ul>
						{/if}
					</li>
				{/each}
			</ul>
		</nav>
	</aside>

	<div class="pages">
		<p class="count data" role="status">{#if asked.length}{count ? `${count} ${count === 1 ? 'topic' : 'topics'} found` : 'Nothing found. Try another word, such as “spikes” or “garage”.'}{/if}</p>
		{#each found as c (c.id)}
			<section id={c.id} class={{ police: c.police }}>
				<header data-topic={c.topics[0].id}>
					<Icon name={c.icon} />
					<h2 class="big">{c.title}</h2>
					<p class="lead">{c.text}</p>
				</header>
				{#each c.topics as t (t.id)}
					<article class="topic" id={t.id} data-topic={t.id}>
						<h3 class="sub"><a href="#{t.id}">{t.title}</a>{#if t.tag}<span class="data">{t.tag}</span>{/if}</h3>
						<p class="lead">{t.lead}</p>
						{#if t.film}
							<video controls muted loop playsinline preload="none" poster={t.image} src={t.film} aria-label="{t.title}: {t.lead}"></video>
						{:else if t.image}
							<img src={t.image} alt={t.alt} loading="lazy" />
						{/if}
						<WikiBlocks blocks={t.blocks} open={asked.length > 0} />
						{#if t.see}<p class="see">See also {#each t.see as s, i (s)}{i ? ', ' : ''}<a href="#{s}" onclick={() => (query = '')}>{titles.get(s)}</a>{/each}</p>{/if}
					</article>
				{/each}
			</section>
		{/each}
		<p class="source">The numbers come from the code of December 2026. The <a href="{repoUrl}/blob/main/docs/How%20it%20works.md">full guide on GitHub</a> has even more, and how the code is built.</p>
	</div>
</div>

<style>
	/* The page is long: a link jumps at once. */
	:global(html:has(.book)) {
		scroll-behavior: auto;
	}
	.top {
		padding-top: clamp(40px, 5vw, 84px);
		padding-bottom: clamp(32px, 4vw, 64px);
	}
	.top .big {
		font-size: clamp(40px, 6vw, 104px);
	}
	.top .lead {
		margin-top: 14px;
		color: var(--soft);
	}
	.book {
		display: grid;
		grid-template-columns: 290px minmax(0, 880px);
		gap: clamp(32px, 5vw, 96px);
		border-top: 1px solid var(--line);
	}
	aside {
		position: sticky;
		top: 64px;
		display: grid;
		grid-template-rows: auto 1fr;
		align-self: start;
		height: calc(100dvh - 64px);
		padding-top: 24px;
	}
	label {
		display: flex;
		align-items: center;
		gap: 10px;
		padding: 0 14px;
		background: var(--panel);
		color: var(--soft);
	}
	label:focus-within {
		outline: 2px solid var(--ink);
	}
	input {
		flex: 1;
		min-width: 0;
		height: 48px;
		padding: 0;
		border: 0;
		outline: 0;
		background: none;
		color: var(--ink);
		font: inherit;
	}
	input::placeholder {
		color: var(--soft);
	}
	.find button {
		display: none;
	}
	aside nav {
		overflow-y: auto;
		margin-top: 14px;
		padding-bottom: 32px;
		scrollbar-width: thin;
		scrollbar-color: rgba(244, 246, 248, 0.25) transparent;
	}
	aside a {
		display: block;
		padding: 5px 0 5px 32px;
		color: var(--soft);
		font-size: 17px;
		text-decoration: none;
	}
	aside .chapter {
		display: flex;
		align-items: center;
		gap: 12px;
		padding: 9px 0;
		color: var(--ink);
		font-weight: 800;
		font-size: 18px;
	}
	.now > .chapter :global(.icon) {
		color: var(--accent);
	}
	.now.police > .chapter :global(.icon) {
		color: var(--red);
	}
	aside li ul {
		margin-bottom: 10px;
	}
	aside a.on {
		color: var(--accent);
	}
	@media (hover: hover) {
		aside a:hover,
		.sub a:hover {
			color: var(--accent);
		}
	}
	.pages {
		padding-top: 24px;
		padding-bottom: clamp(72px, 8vw, 130px);
	}
	.count {
		color: var(--soft);
	}
	.count:not(:empty) {
		margin-bottom: 24px;
	}
	section + section {
		margin-top: clamp(80px, 8vw, 130px);
	}
	header {
		display: grid;
		grid-template-columns: auto 1fr;
		align-items: center;
		gap: 10px 18px;
		padding-bottom: 28px;
		border-bottom: 3px solid var(--accent);
	}
	.police header {
		border-color: var(--red);
	}
	header :global(.icon) {
		width: clamp(32px, 3vw, 46px);
		height: clamp(32px, 3vw, 46px);
		color: var(--accent);
	}
	.police header :global(.icon) {
		color: var(--red);
	}
	header .big {
		font-size: clamp(25px, 3vw, 50px);
	}
	header .lead {
		grid-column: 1 / -1;
		color: var(--soft);
	}
	.topic {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 22px;
		padding: 44px 0;
		border-bottom: 1px solid var(--line);
	}
	.topic:last-child {
		border-bottom: 0;
		padding-bottom: 0;
	}
	section {
		scroll-margin-top: 28px;
	}
	.topic .sub {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 16px;
		font-size: clamp(18px, 1.5vw, 24px);
	}
	.sub a {
		color: inherit;
		text-decoration: none;
	}
	.sub span {
		flex: none;
		color: var(--accent);
		text-transform: none;
		-webkit-text-stroke: 0;
	}
	.police .sub span {
		color: var(--red);
	}
	.topic > .lead {
		max-width: 58ch;
		margin-top: -10px;
		font-size: 20px;
	}
	.topic img,
	.topic video {
		width: 100%;
		aspect-ratio: 2.1;
		object-fit: cover;
		background: var(--panel);
	}
	.topic video {
		aspect-ratio: 16 / 9;
	}
	.see,
	.source {
		color: var(--soft);
	}
	.see a,
	.source a {
		color: var(--ink);
		text-decoration-color: var(--accent);
		text-underline-offset: 5px;
	}
	.source {
		max-width: 60ch;
		margin-top: 72px;
	}
	@media (max-width: 899px) {
		.book {
			grid-template-columns: minmax(0, 1fr);
			gap: 0;
			border-top: 0;
		}
		aside {
			z-index: 5;
			display: block;
			height: auto;
			margin: 0 calc(var(--side) * -1);
			padding: 0 var(--side) 10px;
			background: var(--black);
			border-bottom: 1px solid var(--line);
		}
		.find {
			display: grid;
			grid-template-columns: minmax(0, 1fr) auto;
			gap: 8px;
		}
		.find button {
			display: flex;
			align-items: center;
			gap: 6px;
			padding: 0 12px 0 16px;
			border: 0;
			background: var(--accent);
			color: var(--on-accent);
			font-weight: 800;
		}
		aside nav {
			display: none;
			max-height: calc(100dvh - 150px);
		}
		.open nav {
			display: block;
		}
		aside a {
			padding-block: 8px;
		}
		section,
		.topic {
			scroll-margin-top: 58px;
		}
		section {
			scroll-margin-top: 80px;
		}
		.topic {
			padding: 34px 0;
		}
		.topic > .lead {
			font-size: 18px;
		}
	}
</style>
