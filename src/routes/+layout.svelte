<script lang="ts">
	import '../app.css';
	import allo from '$lib/fonts/allo.woff2';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="preload" href={allo} as="font" type="font/woff2" crossorigin="anonymous" />
</svelte:head>

{@render children()}
