<script lang="ts" module>
	/** Sends a ripple in this color along the waves, for example when a new song comes on. */
	export const ripple = (color: string) =>
		dispatchEvent(new CustomEvent<string>('ripple', { detail: color }));
</script>

<script lang="ts">
	// The backdrop of the whole page: three rows of sound, drawn as soft bars that roll along
	// slowly and swell around the mouse.
	import { onMount } from 'svelte';

	let canvas: HTMLCanvasElement;

	const ROWS = [
		{ at: 0.2, tall: 58, speed: 0.00042, drift: 0.05 },
		{ at: 0.53, tall: 84, speed: -0.0003, drift: 0.09 },
		{ at: 0.87, tall: 66, speed: 0.00036, drift: 0.13 }
	];
	const GAP = 15;
	const BAR = 6;
	const TRAVEL = 0.75; // px a ripple moves each millisecond
	/** Where the picture is held for people who turn motion off. */
	const STILL = 8000;

	onMount(() => {
		const ctx = canvas.getContext('2d');
		if (!ctx) return;
		const still = matchMedia('(prefers-reduced-motion: reduce)');
		let w = 0;
		let h = 0;
		let frame = 0;
		let last = 0;
		let scroll = scrollY;
		let ripples: { color: string; born: number }[] = [];
		const mouse = { x: 0, y: 0, near: 0, over: false };

		/** Half the height of the bar at x. Slow swells carry quicker, smaller beats. */
		function height(row: number, x: number, time: number) {
			const R = ROWS[row];
			const t = time * R.speed;
			const swell = 0.5 + 0.5 * Math.sin(x * 0.0042 + t + row * 2);
			const beat = 0.5 + 0.3 * Math.sin(x * 0.043 - t * 3) + 0.2 * Math.sin(x * 0.091 + t * 5);
			return 4 + R.tall * swell * beat;
		}

		function resize() {
			const dpr = Math.min(devicePixelRatio || 1, 2);
			w = innerWidth;
			h = innerHeight;
			canvas.width = w * dpr;
			canvas.height = h * dpr;
			ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
			ctx!.lineCap = 'round';
			ctx!.lineWidth = BAR;
			if (still.matches) draw(STILL);
		}

		function draw(time: number) {
			ctx!.clearRect(0, 0, w, h);
			ripples = ripples.filter((r) => (time - r.born) * TRAVEL < w + 400);
			const small = w < 700 ? 0.65 : 1;
			ROWS.forEach((R, row) => {
				const y = h * R.at - Math.sin(scroll * 0.001 + row) * h * R.drift;
				const bars = new Path2D();
				const tinted = ripples.map(() => new Path2D());
				for (let x = GAP / 2; x < w; x += GAP) {
					let tall = height(row, x, time) * small;
					const far = ((x - mouse.x) / 130) ** 2 + ((y - mouse.y) / 150) ** 2;
					tall += 46 * mouse.near * Math.exp(-far);
					let into = bars;
					ripples.forEach((r, i) => {
						const lift = Math.exp(-(((x - (time - r.born) * TRAVEL + 150) / 110) ** 2));
						tall += 34 * lift * small;
						if (lift > 0.35) into = tinted[i];
					});
					into.moveTo(x, y - tall);
					into.lineTo(x, y + tall);
				}
				ctx!.globalAlpha = 0.3;
				ctx!.strokeStyle = '#fff';
				ctx!.stroke(bars);
				ctx!.globalAlpha = 0.6;
				tinted.forEach((path, i) => {
					ctx!.strokeStyle = ripples[i].color;
					ctx!.stroke(path);
				});
			});
		}
		function loop(now: number) {
			frame = requestAnimationFrame(loop);
			// Capped near 60 a second, so fast screens don't do double the work.
			if (now - last < 15) return;
			last = now;
			scroll += (scrollY - scroll) * 0.08;
			mouse.near += ((mouse.over ? 1 : 0) - mouse.near) * 0.06;
			draw(now);
		}
		function start() {
			cancelAnimationFrame(frame);
			if (still.matches) draw(STILL);
			else frame = requestAnimationFrame(loop);
		}
		function move(e: PointerEvent) {
			if (e.pointerType !== 'mouse') return;
			mouse.x = e.clientX;
			mouse.y = e.clientY;
			mouse.over = true;
		}
		const leave = () => (mouse.over = false);
		function onripple(e: Event) {
			if (still.matches) return;
			// Canvas can't read CSS variables, so work the color out first.
			canvas.style.color = (e as CustomEvent<string>).detail;
			ripples = [
				...ripples.slice(-2),
				{ color: getComputedStyle(canvas).color, born: performance.now() }
			];
		}

		resize();
		start();
		addEventListener('resize', resize);
		addEventListener('pointermove', move, { passive: true });
		addEventListener('ripple', onripple);
		document.documentElement.addEventListener('pointerleave', leave);
		still.addEventListener('change', start);
		return () => {
			cancelAnimationFrame(frame);
			removeEventListener('resize', resize);
			removeEventListener('pointermove', move);
			removeEventListener('ripple', onripple);
			document.documentElement.removeEventListener('pointerleave', leave);
			still.removeEventListener('change', start);
		};
	});
</script>

<canvas bind:this={canvas} aria-hidden="true"></canvas>

<style>
	/* Above the page's colors, below everything on it. */
	canvas {
		position: fixed;
		inset: 0;
		z-index: -1;
		width: 100%;
		height: 100%;
		pointer-events: none;
	}
	@media print {
		canvas {
			display: none;
		}
	}
</style>
