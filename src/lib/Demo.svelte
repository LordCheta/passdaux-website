<script lang="ts">
	import { onMount } from 'svelte';
	import { add, advance, undo, type Party, type Song } from '$lib/queue';
	import { ripple } from '$lib/Waves.svelte';

	const ME = 'You';
	const LENGTH = 24; // seconds each pretend song lasts
	const colors: Record<string, string> = {
		You: 'var(--yellow)',
		Tola: '#ff7a70',
		Maya: '#8fa2ff',
		Sam: 'var(--pink)'
	};
	const s = (id: string, title: string, artist: string): Song => ({ id, title, artist });
	const [lagoon, porch, kettle, neon, elbow, mango, roof, bus, slow] = [
		s('lagoon', 'Lagoon Lights', 'Ada & the Tide'),
		s('porch', 'Porch Season', 'Cousin Rae'),
		s('kettle', 'Kettle On', 'The Late Aunties'),
		s('neon', 'Neon Jollof', 'DJ Pepper'),
		s('elbow', 'Elbow Room', 'Big Cardigan'),
		s('mango', 'Mango Weather', 'Sunday Nine'),
		s('roof', 'Roof Is Open', 'Kilo & Fern'),
		s('bus', 'Last Bus Home', 'Night Owls FC'),
		s('slow', 'Slow Clap', 'Mr. Bassline')
	];
	const menu = [neon, elbow, mango, roof, bus, porch];
	const others = [
		{ song: slow, by: 'Sam' },
		{ song: lagoon, by: 'Maya' },
		{ song: porch, by: 'Tola' },
		{ song: kettle, by: 'Sam' }
	];
	const waiting = [
		{ song: porch, by: 'Tola' },
		{ song: kettle, by: 'Sam' }
	];

	let party = $state.raw<Party>({
		now: { song: lagoon, by: 'Maya' },
		next: waiting,
		log: [...waiting].reverse().concat({ song: lagoon, by: 'Maya' })
	});
	let played = $state(7);
	let note = $state('Add a song and watch the big screen.');
	let box: HTMLElement;
	let turn = 0;

	const mine = (id: string) => party.next.some((r) => r.song.id === id && r.by === ME);

	function request(song: Song) {
		const r = add(party, song, ME);
		if (r.ok && !party.now) played = 0;
		if (r.ok) ripple(colors[ME]);
		party = r.party;
		note = r.note;
	}
	function takeBack(song: Song) {
		party = undo(party, song.id, ME);
		note = `Took back ${song.title}.`;
	}
	function skip() {
		party = advance(party);
		played = 0;
		if (party.now) ripple(colors[party.now.by]);
		// The other guests keep the line from running dry.
		for (let i = 0; i < others.length && party.next.length < 2; i++) {
			const o = others[turn++ % others.length];
			party = add(party, o.song, o.by).party;
		}
	}

	function hostSkip() {
		skip();
		note = party.now ? `Skipped. ${party.now.song.title} is on.` : 'Skipped.';
	}

	onMount(() => {
		let seen = false;
		const watch = new IntersectionObserver(([e]) => (seen = e.isIntersecting));
		watch.observe(box);
		const timer = setInterval(() => {
			if (!seen || document.hidden || !party.now) return;
			played += 0.5;
			if (played >= LENGTH) skip();
		}, 500);
		return () => {
			watch.disconnect();
			clearInterval(timer);
		};
	});
</script>

{#snippet who(name: string)}
	<span class="who"><i style:background={colors[name]}>{name[0]}</i>{name}</span>
{/snippet}

<div class="party" bind:this={box}>
	<div class="tv">
		<div class="screen">
			<div class="now" style:--guest={party.now ? colors[party.now.by] : '#fff'}>
				<p>Now playing</p>
				{#if party.now}
					<strong>{party.now.song.title}</strong>
					<span class="artist">{party.now.song.artist}</span>
					{@render who(party.now.by)}
					<div class="bar"><b style:width="{(played / LENGTH) * 100}%"></b></div>
				{:else}
					<strong>Your turn</strong>
				{/if}
			</div>
			<div class="next">
				<p>Up next</p>
				<ol>
					{#each party.next.slice(0, 3) as r (r.song.id)}
						<li><b>{r.song.title}</b>{@render who(r.by)}</li>
					{/each}
				</ol>
				{#if party.next.length > 3}<p class="more">and {party.next.length - 3} more</p>{/if}
			</div>
		</div>
		<div class="under">
			<span>The TV everyone can see</span>
			<button onclick={hostSkip}>Skip this song</button>
		</div>
	</div>

	<div class="phone">
		<div class="glass">
			<h3>Add a song</h3>
			<p class="note" role="status">{note}</p>
			<ul>
				{#each menu as song (song.id)}
					<li>
						<span><b>{song.title}</b>{song.artist}</span>
						{#if mine(song.id)}
							<button class="undo" onclick={() => takeBack(song)} aria-label="Undo {song.title}"
								>Undo</button
							>
						{:else}
							<button onclick={() => request(song)} aria-label="Add {song.title}">Add</button>
						{/if}
					</li>
				{/each}
			</ul>
			<h4>Who’s asking</h4>
			<ul class="log">
				{#each party.log.slice(0, 3) as r, i (party.log.length - i)}
					<li>{@render who(r.by)} added {r.song.title}</li>
				{/each}
			</ul>
		</div>
	</div>
</div>
<p class="small made-up">The songs and guests are made up, and no sound plays.</p>

<style>
	.party {
		display: grid;
		grid-template-columns: minmax(0, 1fr) 340px;
		gap: clamp(28px, 4vw, 64px);
		align-items: center;
		margin-top: 36px;
	}
	p,
	ul,
	ol {
		margin: 0;
		padding: 0;
		list-style: none;
	}
	button {
		min-height: 44px;
		padding: 0 16px;
		border: 0;
		border-radius: 11px;
		background: var(--ink);
		color: #fff;
		font: 600 15px var(--sans);
		cursor: pointer;
	}
	.who {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		font-weight: 600;
	}
	.who i {
		display: grid;
		place-items: center;
		width: 26px;
		height: 26px;
		border-radius: 50%;
		color: var(--ink);
		font: 800 14px/1 var(--sans);
	}

	.screen {
		display: grid;
		grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);
		min-height: 400px;
		border: 12px solid #06040f;
		border-radius: 20px;
		overflow: hidden;
		background: var(--ink-700);
	}
	/* The screen takes the color of whoever picked the song. */
	.now {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		justify-content: center;
		gap: 10px;
		padding: clamp(20px, 2.6vw, 36px);
		background: var(--guest);
		color: var(--ink);
		transition: background 0.4s;
	}
	.now strong {
		font-size: clamp(34px, 4.4vw, 60px);
		font-weight: 850;
		line-height: 1;
	}
	.artist {
		font-size: 20px;
	}
	.now .who i {
		background: var(--ink) !important;
		color: #fff;
	}
	.bar {
		width: 100%;
		height: 8px;
		margin-top: 12px;
		border-radius: 4px;
		background: rgb(23 19 43 / 0.22);
		overflow: hidden;
	}
	.bar b {
		display: block;
		height: 100%;
		background: var(--ink);
	}
	.next {
		padding: clamp(18px, 2vw, 28px);
		color: #fff;
	}
	.next ol {
		margin-top: 14px;
	}
	.next li {
		padding-block: 14px;
		border-top: 1px solid rgb(255 255 255 / 0.2);
	}
	.next li > b {
		display: block;
		margin-bottom: 6px;
		font-size: 20px;
		line-height: 1.2;
	}
	.under {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 10px 20px;
		margin-top: 14px;
	}
	.under button {
		background: #fff;
		color: var(--ink);
	}

	.phone {
		padding: 10px;
		border-radius: 38px;
		background: #06040f;
	}
	.glass {
		padding: 24px 18px 20px;
		border-radius: 29px;
		background: #fff;
		color: var(--ink);
	}
	.glass h3 {
		margin: 0 0 8px;
	}
	.note {
		min-height: 66px;
		padding: 9px 12px;
		border-radius: 11px;
		background: var(--yellow-100);
		font-size: 15px;
		line-height: 1.5;
	}
	.glass li {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
		padding-block: 6px;
		font-size: 15px;
		line-height: 1.3;
	}
	.glass li b {
		display: block;
		font-size: 16px;
	}
	.undo {
		background: var(--yellow);
		color: var(--ink);
	}
	h4 {
		margin: 12px 0 4px;
		padding-top: 14px;
		border-top: 1px solid #dcd9e6;
		font-size: 16px;
	}
	.log {
		min-height: 114px;
	}
	.glass .log li {
		justify-content: flex-start;
		gap: 5px;
	}
	.made-up {
		margin-top: 24px;
	}
	@media (max-width: 960px) {
		.party {
			grid-template-columns: minmax(0, 1fr);
		}
		.phone {
			width: min(340px, 100%);
			margin-inline: auto;
		}
	}
	@media (max-width: 560px) {
		.screen {
			grid-template-columns: minmax(0, 1fr);
		}
		.now {
			min-height: 250px;
		}
		.next {
			min-height: 330px;
		}
	}
</style>
