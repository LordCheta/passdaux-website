<script lang="ts">
	import '../app.css';
	import allo from '$lib/fonts/allo.woff2';
	import Waves from '$lib/Waves.svelte';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="preload" href={allo} as="font" type="font/woff2" crossorigin="anonymous" />
</svelte:head>

<div class="page">
	<Waves />
	{@render children()}
</div>
