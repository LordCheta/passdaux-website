// The rules behind the demo, kept apart from the page so they can be tested.
export type Song = { id: string; title: string; artist: string };
export type Request = { song: Song; by: string };
export type Party = { now: Request | null; next: Request[]; log: Request[] };
export type Added = { party: Party; ok: boolean; note: string };

/** How many songs one guest can have waiting at once. */
export const LIMIT = 3;

const place = (n: number) => (n === 1 ? 'It plays next.' : `It’s number ${n} in line.`);

export function add(party: Party, song: Song, by: string): Added {
	const no = (note: string): Added => ({ party, ok: false, note });
	if (party.now?.song.id === song.id) return no(`${song.title} is playing right now.`);
	const at = party.next.findIndex((r) => r.song.id === song.id);
	if (at >= 0) return no(`${party.next[at].by} already added ${song.title}. ${place(at + 1)}`);
	if (party.next.filter((r) => r.by === by).length >= LIMIT)
		return no(`That’s ${LIMIT} songs waiting. Add another once one has played.`);

	const request = { song, by };
	const log = [request, ...party.log];
	if (!party.now)
		return { party: { now: request, next: [], log }, ok: true, note: `${song.title} is on.` };
	const next = [...party.next, request];
	return {
		party: { ...party, next, log },
		ok: true,
		note: `Added ${song.title}. ${place(next.length)}`
	};
}

/** Takes back a song that hasn't played yet. Guests can only remove their own. */
export function undo(party: Party, id: string, by: string): Party {
	const mine = (r: Request) => r.song.id === id && r.by === by;
	const waiting = party.next.find(mine);
	if (!waiting) return party;
	return {
		...party,
		next: party.next.filter((r) => r !== waiting),
		log: party.log.filter((r) => r !== waiting)
	};
}

export function advance(party: Party): Party {
	const [now = null, ...next] = party.next;
	return { ...party, now, next };
}
