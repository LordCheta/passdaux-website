<script lang="ts">
	import Demo from '$lib/Demo.svelte';
	import HeroArt from '$lib/HeroArt.svelte';
	import Logo from '$lib/Logo.svelte';

	// From the team's own survey, summer 2026.
	const PEOPLE = 27;
	const survey = [
		{ n: 20, what: 'knew music apps let a group add songs' },
		{ n: 9, what: 'used that at the party' }
	];
	const steps = [
		{ what: 'Research and prototype', when: 'Done', state: 'done' },
		{ what: 'Spotify playback from one host account', when: 'Up next', state: 'now' },
		{ what: 'Live parties with phones and a TV', when: 'Planned', state: 'later' },
		{ what: 'Voting, for bigger crowds', when: 'Planned', state: 'later' }
	];
</script>

<svelte:head>
	<title>Pass d’Aux party music queue</title>
	<meta
		name="description"
		content="Pass d’Aux is a shared music queue for parties. Guests scan a code, add songs from their own phones and see them on the TV. In development."
	/>
	<meta property="og:title" content="Pass d’Aux" />
	<meta property="og:description" content="Pass the aux. Keep your phone." />
	<meta property="og:type" content="website" />
</svelte:head>

<a class="skip" href="#main">Skip to content</a>

<header>
	<div class="wrap">
		<nav aria-label="Main">
			<Logo />
			<span
				><a href="#try">Try it</a><a href="#research">Research</a><a href="#progress">Progress</a
				></span
			>
		</nav>
		<div class="hero">
			<div class="words">
				<h1><span>Pass the aux.</span> <span>Keep your phone.</span></h1>
				<p class="lead">
					Pass d’Aux is a shared music queue for parties. Guests scan a code, add songs from their
					own phones, and see them come up on the TV.
				</p>
				<p class="actions">
					<a class="btn" href="#try">Try the queue</a>
					<a class="btn ghost" href="#progress">See what’s built</a>
				</p>
				<p class="small">Still being built, so there’s nothing to install yet.</p>
			</div>
			<HeroArt />
		</div>
	</div>
</header>

<main id="main">
	<section class="try" id="try">
		<div class="wrap">
			<h2>You’re at the party. Add something.</h2>
			<p class="lead">The phone is yours. The big screen belongs to the room.</p>
			<Demo />
		</div>
	</section>

	<section class="research" id="research">
		<div class="wrap">
			<h2>People knew they could share the music. Most didn’t.</h2>
			<p class="lead">
				We surveyed {PEOPLE} people who had been to or hosted a party with music, interviewed five people,
				and watched the music at one birthday in a park.
			</p>
			<div class="counts">
				{#each survey as { n, what } (n)}
					<div>
						<p class="count"><strong>{n}</strong> of {PEOPLE} {what}</p>
						<div class="dots" aria-hidden="true">
							{#each { length: PEOPLE } as _, i (i)}<i class={{ on: i < n }}></i>{/each}
						</div>
					</div>
				{/each}
			</div>
			<div class="lessons">
				<div>
					<h3>Setup loses to shouting</h3>
					<p>
						People said sharing took too much setup, or that asking out loud was easier. So guests
						join by scanning a code, with no app and no account.
					</p>
				</div>
				<div>
					<h3>Nobody knows what the room wants</h3>
					<p>
						It was the most common frustration, named by 11 people. So every request shows up with a
						name beside it, on the phones and on the TV.
					</p>
				</div>
				<div>
					<h3>Eight friends aren’t a conference</h3>
					<p>
						Small groups sorted it out by talking. Big, mixed crowds struggled. So the basics stay
						simple, and voting is something a host can turn on.
					</p>
				</div>
			</div>
			<p class="small">It was a small survey, so we treat it as a direction and not as proof.</p>
		</div>
	</section>

	<section class="progress" id="progress">
		<div class="wrap split">
			<div>
				<h2>What’s built so far</h2>
				<p class="lead">
					The first version will play through the host’s Spotify Premium account. Guests won’t need
					Spotify at all.
				</p>
			</div>
			<ol>
				{#each steps as s (s.what)}
					<li class={s.state}><b>{s.what}</b><span>{s.when}</span></li>
				{/each}
			</ol>
		</div>
	</section>
</main>

<footer>
	<div class="wrap">
		<Logo />
		<p>
			Started as a Human-Computer Interaction project at Georgia Tech by Cheta, <a
				href="https://onyekaijeh.github.io/">Onyeka</a
			>
			and <a href="https://www.chisomnwokwu.com/">Chisom</a>. Now being built by
			<a href="https://portfolio.chxta.workers.dev/">Cheta</a>.
		</p>
	</div>
</footer>

<style>
	header {
		background: var(--yellow);
		overflow: hidden;
	}
	nav {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 4px 24px;
		padding-top: 22px;
	}
	nav a {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		font-weight: 600;
		text-decoration: none;
	}
	nav a:hover {
		text-decoration: underline;
	}
	nav a + a {
		margin-left: 24px;
	}
	.hero {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
		gap: clamp(24px, 4vw, 56px);
		align-items: end;
		padding-top: 24px;
	}
	.words {
		align-self: center;
		padding-block: 32px 56px;
	}
	h1 {
		font-size: clamp(40px, 5.2vw, 74px);
	}
	h1 span {
		display: block;
	}
	.words .lead {
		max-width: 44ch;
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 12px;
		margin-block: 26px 14px;
	}
	.try {
		background: var(--ink);
		color: #fff;
	}
	.counts {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 32px clamp(32px, 6vw, 88px);
		margin-block: 40px 56px;
	}
	.count {
		font-size: 20px;
		line-height: 1.35;
	}
	.count strong {
		display: block;
		font-size: clamp(56px, 7vw, 96px);
		font-weight: 850;
		line-height: 1;
	}
	.dots {
		display: grid;
		grid-template-columns: repeat(9, minmax(0, 1fr));
		gap: 8px;
		max-width: 420px;
	}
	.dots i {
		aspect-ratio: 1;
		border: 3px solid var(--red);
		border-radius: 50%;
	}
	.dots .on {
		background: var(--red);
	}
	.lessons {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 28px clamp(24px, 4vw, 56px);
		margin-bottom: 24px;
	}
	.progress {
		background: var(--blue);
		color: #fff;
	}
	.split {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 32px clamp(32px, 6vw, 88px);
	}
	ol {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	li {
		position: relative;
		padding: 0 0 30px 46px;
	}
	li b {
		display: block;
		font-size: 22px;
		line-height: 1.25;
	}
	/* A cable runs down the list: solid where it's plugged in, thin where it isn't yet. */
	li::before {
		content: '';
		position: absolute;
		left: 0;
		top: 2px;
		z-index: 1;
		width: 24px;
		height: 24px;
		border: 4px solid #fff;
		border-radius: 50%;
		background: var(--blue);
	}
	li:not(:last-child)::after {
		content: '';
		position: absolute;
		left: 11px;
		top: 20px;
		bottom: -4px;
		width: 2px;
		background: #fff;
	}
	.done::before {
		background: #fff;
	}
	.done:not(:last-child)::after {
		left: 9px;
		width: 6px;
		background: var(--yellow);
	}
	.now::before {
		background: var(--yellow);
	}
	footer {
		--plug: var(--blue);
		background: var(--yellow);
		padding-block: 40px;
	}
	footer .wrap {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 16px 40px;
	}
	footer p {
		margin: 0;
	}
	@media (max-width: 860px) {
		.hero,
		.split,
		.counts,
		.lessons {
			grid-template-columns: minmax(0, 1fr);
		}
		.words {
			padding-block: 20px 0;
		}
		nav a + a {
			margin-left: 18px;
		}
	}
</style>
