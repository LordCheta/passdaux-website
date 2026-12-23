<script lang="ts">
	// Five phones, five cables, one speaker.
	const guests = [
		{ x: 62, y: 520, tilt: -12, color: 'var(--red)', cable: 'M62 455C40 300 150 250 246 268' },
		{ x: 186, y: 566, tilt: 7, color: 'var(--blue)', cable: 'M186 500C196 390 150 350 246 322' },
		{ x: 316, y: 590, tilt: -5, color: '#fff', cable: 'M316 524C300 470 330 460 334 424' },
		{ x: 446, y: 574, tilt: 8, color: 'var(--green)', cable: 'M446 508C470 470 424 462 420 424' },
		{ x: 574, y: 540, tilt: -8, color: 'var(--pink)', cable: 'M574 474C590 440 512 470 506 424' }
	];
</script>

<svg
	viewBox="0 0 640 704"
	role="img"
	aria-label="Five phones, each with its own cable, all plugged into one big speaker"
>
	<!-- Speaker, lit from the top left -->
	<path d="M586 48l38 30v316l-38 26z" fill="#0b0818" />
	<rect x="246" y="30" width="348" height="394" rx="26" fill="var(--ink)" />
	<path d="M272 30h296a26 26 0 0 1 26 26H246a26 26 0 0 1 26-26z" fill="#3b3460" />
	<g class="tweeter">
		<circle cx="420" cy="118" r="44" fill="#0b0818" />
		<circle cx="420" cy="118" r="30" fill="var(--ink-700)" />
		<circle cx="412" cy="110" r="10" fill="#5a5190" />
	</g>
	<circle cx="420" cy="286" r="118" fill="#0b0818" />
	<g class="cone">
		<circle cx="420" cy="286" r="102" fill="var(--ink-700)" />
		<circle cx="420" cy="286" r="78" fill="#3b3460" />
		<path d="M420 208a78 78 0 0 1 0 156a96 96 0 0 0 0-156z" fill="var(--ink-700)" />
		<circle cx="420" cy="286" r="36" fill="var(--red)" />
		<path
			d="M394 270a32 32 0 0 1 26-16"
			fill="none"
			stroke="#ff9d94"
			stroke-width="7"
			stroke-linecap="round"
		/>
	</g>
	<circle cx="282" cy="66" r="7" fill="var(--yellow)" />

	{#each guests as g, i (g.x)}
		<path d={g.cable} fill="none" stroke="var(--ink)" stroke-width="17" stroke-linecap="round" />
		<path d={g.cable} fill="none" stroke={g.color} stroke-width="10" stroke-linecap="round" />
		<path
			class="beat"
			style:animation-delay="{i * -0.7}s"
			d={g.cable}
			pathLength="100"
			fill="none"
			stroke="var(--yellow)"
			stroke-width="5"
			stroke-linecap="round"
		/>
		<g transform="translate({g.x} {g.y}) rotate({g.tilt})">
			<rect x="-42" y="-66" width="94" height="170" rx="16" fill="#0b0818" />
			<rect x="-48" y="-70" width="94" height="170" rx="16" fill="var(--ink)" />
			<rect x="-41" y="-62" width="80" height="154" rx="10" fill={g.color} />
			<path
				d="M-9-2v-32l24-6v32"
				fill="none"
				stroke="var(--ink)"
				stroke-width="6"
				stroke-linejoin="round"
			/>
			<circle cx="-15" cy="-1" r="8" fill="var(--ink)" />
			<circle cx="9" cy="-7" r="8" fill="var(--ink)" />
		</g>
	{/each}
</svg>

<style>
	svg {
		display: block;
		width: 100%;
	}
	.cone,
	.tweeter {
		transform-box: fill-box;
		transform-origin: center;
		animation: thump 1.1s ease-out infinite;
	}
	.tweeter {
		animation-delay: 0.55s;
	}
	.beat {
		stroke-dasharray: 5 95;
		stroke-dashoffset: 5;
		animation: travel 3.5s linear infinite;
	}
	@keyframes thump {
		0%,
		60%,
		100% {
			transform: scale(1);
		}
		12% {
			transform: scale(1.045);
		}
	}
	@keyframes travel {
		to {
			stroke-dashoffset: -95;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.beat {
			display: none;
		}
	}
</style>
