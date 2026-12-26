<script lang="ts">
	import { page } from '$app/state';

	const lost = $derived(page.status === 404);
</script>

<svelte:head>
	<title>{lost ? 'This road ends here' : 'Something broke'} | Beam for Speed</title>
</svelte:head>

<div class="lost wide">
	<h1 class="big">{lost ? 'This road ends here' : 'Something broke'}</h1>
	<p class="lead">{lost ? 'There is no page at this address.' : 'The page could not be shown. Load it again.'}</p>
	<p><a class="btn" href="/">Back to the start</a></p>
</div>

<style>
	.lost {
		display: grid;
		align-content: center;
		gap: 28px;
		min-height: 80svh;
	}
</style>
