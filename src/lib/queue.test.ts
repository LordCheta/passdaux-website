import { describe, expect, it } from 'vitest';
import { add, advance, LIMIT, undo, type Party } from './queue';

const song = (id: string) => ({ id, title: `Song ${id}`, artist: 'Someone' });
const party = (...ids: string[]): Party => {
	const next = ids.map((id) => ({ song: song(id), by: 'Maya' }));
	return { now: { song: song('now'), by: 'Tola' }, next, log: [...next].reverse() };
};

describe('add', () => {
	it('puts a song at the end and says where it landed', () => {
		const r = add(party('a'), song('b'), 'You');
		expect(r.ok).toBe(true);
		expect(r.party.next.map((x) => x.song.id)).toEqual(['a', 'b']);
		expect(r.party.log[0].by).toBe('You');
		expect(r.note).toContain('number 2');
	});
	it('turns away duplicates, waiting or playing', () => {
		const p = party('a');
		expect(add(p, song('a'), 'You')).toMatchObject({ ok: false, party: p });
		expect(add(p, song('now'), 'You')).toMatchObject({ ok: false, party: p });
	});
	it('stops one guest from flooding the queue, but not the others', () => {
		let p = party();
		for (let i = 0; i < LIMIT; i++) p = add(p, song(`${i}`), 'You').party;
		expect(add(p, song('more'), 'You').ok).toBe(false);
		expect(add(p, song('more'), 'Maya').ok).toBe(true);
	});
	it('plays straight away when nothing is on', () => {
		const r = add({ now: null, next: [], log: [] }, song('a'), 'You');
		expect(r.party.now?.song.id).toBe('a');
		expect(r.party.next).toEqual([]);
	});
});

describe('undo', () => {
	it('removes your own song from the queue and the log', () => {
		const p = undo(add(party('a'), song('b'), 'You').party, 'b', 'You');
		expect(p.next.map((x) => x.song.id)).toEqual(['a']);
		expect(p.log.some((x) => x.song.id === 'b')).toBe(false);
	});
	it('leaves other people’s songs alone', () => {
		const p = party('a');
		expect(undo(p, 'a', 'You')).toBe(p);
	});
});

describe('advance', () => {
	it('moves the line up by one and copes with an empty line', () => {
		const p = advance(party('a', 'b'));
		expect(p.now?.song.id).toBe('a');
		expect(p.next.map((x) => x.song.id)).toEqual(['b']);
		expect(advance(party()).now).toBeNull();
	});
});
