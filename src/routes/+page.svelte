<script lang="ts">
	import escapePicture from '#lib/images/escape.webp';
	import city from '#lib/images/city.webp';
	import garage from '#lib/images/jobs.webp';
	import respray from '#lib/images/respray.webp';
	import roadblock from '#lib/images/roadblock.webp';
	import Cars from '#lib/components/Cars.svelte';
	import Clip from '#lib/components/Clip.svelte';
	import Heat from '#lib/components/Heat.svelte';
	import Heists from '#lib/components/Heists.svelte';
	import Helicopter from '#lib/components/Helicopter.svelte';
	import Hero from '#lib/components/Hero.svelte';
	import Maps from '#lib/components/Maps.svelte';
	import Modes from '#lib/components/Modes.svelte';
	import Nitrous from '#lib/components/Nitrous.svelte';
	import Powers from '#lib/components/Powers.svelte';
	import Races from '#lib/components/Races.svelte';
	import Radio from '#lib/components/Radio.svelte';
	import Rivals from '#lib/components/Rivals.svelte';
	import Rows from '#lib/components/Rows.svelte';
	import Scene from '#lib/components/Scene.svelte';
	import Tell from '#lib/components/Tell.svelte';
	import Ticker from '#lib/components/Ticker.svelte';
	import Tuning from '#lib/components/Tuning.svelte';
	import { crew, downloadUrl, empCar, events, modPageUrl, ramming, repoUrl, sideAttack, siteUrl, spikeStrip, startMoney, steps } from '#lib/site.js';
</script>

<svelte:head>
	<title>Beam for Speed: street racing and police chases for BeamNG.drive</title>
	<meta name="description" content="A mod for BeamNG.drive. Police with ten heat levels, seven kinds of street race, living traffic and a career." />
	<meta property="og:title" content="Beam for Speed" />
	<meta property="og:description" content="Street racing and police chases for BeamNG.drive." />
	{#if siteUrl}
		<meta property="og:image" content="{siteUrl}/share.jpg" />
		<meta name="twitter:card" content="summary_large_image" />
	{/if}
</svelte:head>

<Hero />
<Ticker />

<section class="play wide" id="play">
	<h2 class="big">Three ways to play</h2>
	<Modes />
</section>

<Maps />

<section id="police">
	<Heat />
	<Clip item={ramming} />
	<Scene image={roadblock} alt="Police cars block a crossing at night, seen from above" at="42% 50%" phone="64% 60%">
		<Tell heat={3} title="They close the road" text="Cars wait ahead, out of your sight. Some drive into the gap as you arrive." beat="Brake late and go behind them." />
	</Scene>
	<Clip item={sideAttack} flip />
	<Clip item={spikeStrip} />
	<Clip item={empCar} flip />
	<Helicopter />
	<Radio />
	<p class="next wide"><a class="more" href="/wiki#tactics">PIT, grappler, boxing in: all police tactics</a></p>
</section>

<section id="escape">
	<Scene image={escapePicture} alt="The orange coupe and a police car drive away over a dark bridge" at="100% 60%" phone="88% 50%" top>
		<div>
			<h2 class="big">Lose them</h2>
			<p class="lead">They only know what they see. Get out of sight and wait until they give up.</p>
		</div>
	</Scene>
	<Scene image={respray} alt="The orange coupe drives into a lit garage at night while a police car leaves down the side road" at="62% 60%" phone="58% 60%">
		<Tell title="Change colour" text="Drive into a paint garage when nobody has seen you for 3 seconds. The chase is over." />
	</Scene>
	<Powers />
	<Nitrous />
	<p class="next wide"><a class="more" href="/wiki#getaway">Hideouts and more ways out</a></p>
</section>

<section id="races">
	<Races />
	<p class="next wide"><a class="more" href="/wiki#racing">Rules and prizes of the races</a></p>
</section>

<section id="city">
	<Scene image={city} alt="The orange coupe drives through a busy city street at dusk" at="70% 40%" phone="76% 50%">
		<div>
			<h2 class="big">The city<br />joins in</h2>
			<p class="lead">Up to 130 cars around you. Some block your way, some block the police. And some need you.</p>
		</div>
	</Scene>
	<div class="part events wide">
		<Rows items={events} />
		<a class="more" href="/wiki#events">All road events</a>
	</div>
	<Heists />
</section>

<section id="career">
	<Scene image={garage} alt="A worn green hatchback with its bonnet open under the lamp of a small garage" at="60% 60%" phone="78% 60%">
		<div>
			<h2 class="big">Build it<br />from nothing</h2>
			<p class="lead">You start with {startMoney} and a cheap car. Take jobs, win races, buy something fast.</p>
		</div>
	</Scene>
	<Cars />
	<Tuning />
	<Rivals />
	<div class="part wide">
		<div class="head">
			<h3 class="big">Call for help</h3>
			<p class="lead">Eight people are one phone call away.</p>
		</div>
		<Rows items={crew} />
		<a class="more" href="/wiki#careers">Jobs, cars, crew: everything about the career</a>
	</div>
</section>

<section class="install wide" id="install">
	<h2 class="big">Get on<br />the road</h2>
	<ol>
		{#each steps as s, i (s.title)}
			<li><span class="big">{i + 1}</span><h3 class="mid">{s.title}</h3><p>{s.text}</p>{#if s.path}<code>{s.path}</code>{/if}</li>
		{/each}
	</ol>
	<div class="get">
		{#if modPageUrl}<a class="btn black" href={modPageUrl}>Get it from the BeamNG repository</a>{/if}
		<a class="btn black" href={downloadUrl}>Download the ZIP</a>
		<a class="link" href={repoUrl}>View on GitHub</a>
	</div>
	<p class="note">
		Beta, for BeamNG.drive 0.41.
		{#if !modPageUrl}The mod is coming to the game’s own mod repository too, for an easier install.{/if}
		The ZIP leaves out some sounds, because their licences do not allow sharing them.
	</p>
</section>

<style>
	.play {
		display: grid;
		gap: clamp(28px, 3.4vw, 56px);
		padding-top: clamp(72px, 8vw, 140px);
		padding-bottom: clamp(48px, 5vw, 90px);
	}
	.part {
		padding-top: clamp(80px, 9vw, 160px);
		padding-bottom: clamp(80px, 9vw, 160px);
	}
	.events {
		padding-top: clamp(32px, 4vw, 72px);
	}
	.head {
		display: flex;
		flex-wrap: wrap;
		align-items: end;
		justify-content: space-between;
		gap: 24px 64px;
		margin-bottom: clamp(40px, 5vw, 88px);
	}
	.lead {
		max-width: 34ch;
	}
	h2 + .lead {
		margin-top: 24px;
	}
	.next {
		padding-block: 40px;
	}
	.next .more {
		margin: 0;
	}
	.install {
		display: grid;
		gap: clamp(40px, 5vw, 88px);
		padding-top: clamp(72px, 8vw, 140px);
		padding-bottom: clamp(64px, 6vw, 110px);
		background: var(--accent);
		color: var(--on-accent);
	}
	.get {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 16px 28px;
	}
	.link {
		color: inherit;
		font-weight: 800;
		text-underline-offset: 6px;
	}
	.note {
		max-width: 62ch;
	}
	code {
		display: block;
		margin-top: 10px;
		font: inherit;
		font-weight: 800;
		overflow-wrap: anywhere;
	}
	ol {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 40px clamp(24px, 4vw, 72px);
	}
	li {
		padding-top: 22px;
		border-top: 2px solid rgba(26, 10, 2, 0.45);
	}
	li .big {
		display: block;
		font-size: clamp(40px, 4.4vw, 76px);
	}
	h3 {
		margin: 20px 0 10px;
	}
	@media (max-width: 899px) {
		ol {
			grid-template-columns: 1fr;
		}
	}
</style>
