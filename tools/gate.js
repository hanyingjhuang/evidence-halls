/* The gate every quest passes before it is allowed into a hall.
   Run: node tools/gate.js [questId]

   It walks the room the way a player would and checks that the puzzle holds:
   nothing unreachable, nothing that only one order of looking can find, no
   clue that carries no weight, and no way to pass by guessing. */
import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const QDIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'quests');
let bad = 0;
const soft = [], rows = [];
const fail = (q, m) => { bad++; console.log(`  FAIL  ${q}  ${m}`); };

/* ── the room, walked ────────────────────────────────────────────────────── */
const met = (need, held) => !need || held.has(need);

/* Looking at a thing a second time needs two conditions: it has been looked at
   once, and the investigator now holds what the second reading turns on. */
function steps(Q, held, looked) {
  const out = [];
  for (const it of Q.items) {
    if (!met(it.needs, held)) continue;
    if (!looked.has(it.id)) { out.push({ k: 'look', id: it.id, gives: it.gives || [] }); continue; }
    if (it.again && met(it.again.has, held) && !looked.has(it.id + '+'))
      out.push({ k: 'again', id: it.id, gives: it.again.gives || [] });
  }
  for (const t of Q.turns || []) {
    if (!met(t.needs, held) || looked.has(t.id)) continue;
    out.push({ k: 'turn', id: t.id, gives: t.options.find(o => o.ok).gives || [] });
  }
  return out;
}

/* Walk the room taking whichever available step comes first in `order`. */
function walk(Q, order) {
  const held = new Set(), looked = new Set(), taken = [];
  for (let guard = 0; guard < 500; guard++) {
    const s = steps(Q, held, looked);
    if (!s.length) break;
    s.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id) || (a.k === 'look' ? -1 : 1));
    const st = s[0];
    looked.add(st.k === 'again' ? st.id + '+' : st.id);
    st.gives.forEach(c => held.add(c));
    taken.push(st.k + ':' + st.id);
  }
  return { held, looked, taken };
}

/* Everything the room can ever yield. */
function reach(Q) {
  const held = new Set(), looked = new Set();
  for (let guard = 0; guard < 500; guard++) {
    const s = steps(Q, held, looked);
    if (!s.length) break;
    for (const st of s) { looked.add(st.k === 'again' ? st.id + '+' : st.id); st.gives.forEach(c => held.add(c)); }
  }
  return held;
}

/* ── the checks ──────────────────────────────────────────────────────────── */
function check(Q) {
  const id = Q.id;
  const clues = new Set(Object.keys(Q.clues || {}));
  const boards = Array.isArray(Q.board) ? Q.board : [Q.board];

  // Flags gate text; clues are evidence. Everything a turn gives is one or the other.
  const flags = new Set();
  for (const t of Q.turns || []) for (const o of t.options) (o.gives || []).forEach(g => { if (!clues.has(g)) flags.add(g); });
  const known = new Set([...clues, ...flags]);

  // Nothing names a key that cannot be held, and no flag is granted and never used.
  const consumed = new Set();
  const noteNeed = n => n && consumed.add(n);
  for (const it of Q.items) {
    noteNeed(it.needs); noteNeed(it.again?.has);
    if (it.needs && !known.has(it.needs)) fail(id, `item ${it.id} needs "${it.needs}", which nothing gives`);
    if (it.again?.has && !known.has(it.again.has)) fail(id, `item ${it.id} again.has "${it.again.has}", which nothing gives`);
    if (it.needs && it.again?.has && it.needs === it.again.has)
      fail(id, `item ${it.id} gates its first and second look on the same key "${it.needs}" — the second text would show first`);
    for (const g of [...(it.gives || []), ...(it.again?.gives || [])])
      if (!clues.has(g)) fail(id, `item ${it.id} gives "${g}", which is not a clue`);
    if (!it.art) fail(id, `item ${it.id} has no art`);
    if (!it.look) fail(id, `item ${it.id} has nothing to see`);
  }
  for (const t of Q.turns || []) {
    noteNeed(t.needs);
    if (t.needs && !known.has(t.needs)) fail(id, `turn ${t.id} needs "${t.needs}", which nothing gives`);
    if (t.options.filter(o => o.ok).length !== 1) fail(id, `turn ${t.id} must have exactly one right answer`);
    for (const o of t.options) {
      if (!o.ok && !o.back) fail(id, `turn ${t.id} has a wrong option with no answer back`);
      if (!o.ok && o.back && o.back.length < 24) fail(id, `turn ${t.id} answers a wrong option too briefly`);
    }
    if (!Q.cast.some(c => c.id === t.who)) fail(id, `turn ${t.id} is asked by "${t.who}", who is not in the cast`);
  }
  for (const f of flags) if (!consumed.has(f)) fail(id, `flag "${f}" is granted but nothing reads it`);

  // Everything in the room is obtainable.
  const all = reach(Q);
  for (const c of clues) if (!all.has(c)) fail(id, `clue "${c}" can never be obtained`);

  // Each board question: one right answer, several valid evidence sets, no free pass.
  const cited = new Set();
  for (const B of boards) {
    if (B.options.filter(o => o.ok).length !== 1) fail(id, `board "${B.id}" must have exactly one right answer`);
    if (!B.reply) fail(id, `board "${B.id}" has no reply from the client`);
    for (const o of B.options) {
      if (!o.why) fail(id, `board "${B.id}" option ${o.id} gives no reason`);
      if (!o.ok && !o.nudge) fail(id, `board "${B.id}" trap ${o.id} has no in-character answer`);
      if (!o.ok && o.nudge && o.nudge.length < 24) fail(id, `board "${B.id}" trap ${o.id} answers too briefly`);
    }
    for (const s of B.support) {
      cited.add(s);
      if (!clues.has(s)) fail(id, `board "${B.id}" cites "${s}", which is not a clue`);
      else if (!all.has(s)) fail(id, `board "${B.id}" cites "${s}", which cannot be obtained`);
    }
    if (!B.enough || B.enough < 2) fail(id, `board "${B.id}" asks for too little evidence to rule out guessing`);
    if (B.enough >= B.support.length)
      fail(id, `board "${B.id}" admits only one evidence set (${B.enough} of ${B.support.length}) — correct reasoning with other evidence would be rejected`);
  }

  // Every clue carries weight somewhere: it backs an answer, or it opens something.
  for (const c of clues) if (!cited.has(c) && !consumed.has(c))
    fail(id, `clue "${c}" backs no answer and opens nothing — it is decoration`);

  // The room is not a corridor: different orders of looking all get there.
  const ids = [...Q.items.map(i => i.id), ...(Q.turns || []).map(t => t.id)];
  const orders = { listed: ids, reverse: [...ids].reverse(),
    people: [...(Q.turns || []).map(t => t.id), ...Q.items.map(i => i.id)],
    things: [...Q.items.map(i => i.id).reverse(), ...(Q.turns || []).map(t => t.id)] };
  const walks = {};
  for (const [name, o] of Object.entries(orders)) {
    const w = walk(Q, o); walks[name] = w;
    const missing = [...cited].filter(s => !w.held.has(s));
    if (missing.length) fail(id, `walking "${name}" never reaches ${missing.join(', ')}`);
  }
  const paths = new Set(Object.values(walks).map(w => w.taken.join()));
  if (paths.size < 2) fail(id, 'every order of looking produces the same path — the room is a corridor');

  // A clue that only one second look can give is a place a player can get stuck.
  for (const it of Q.items) for (const g of it.again?.gives || []) {
    if (!cited.has(g)) continue;
    const other = Q.items.some(o => o !== it && [...(o.gives || []), ...(o.again?.gives || [])].includes(g))
      || (Q.turns || []).some(t => t.options.some(o => (o.gives || []).includes(g)));
    if (!other) soft.push(`${id}: "${g}" comes only from looking at ${it.id} a second time`);
  }

  // Size of the room, as counts. Reading time is not asserted here; it is measured
  // by playing it (notes/design/quest-schema.md).
  const chars = [...Q.items.map(i => (i.look || '').length + (i.again?.text || '').length),
    ...(Q.turns || []).map(t => t.ask.length + t.options.reduce((a, o) => a + o.text.length + (o.back || '').length, 0)),
    ...Q.cast.map(c => Object.values(c.says).join('').length),
    ...boards.map(B => B.ask.length + B.reply.length + B.options.reduce((a, o) => a + o.text.length + o.why.length + (o.nudge || '').length, 0))
  ].reduce((a, b) => a + b, 0);
  const acts = Q.items.length + Q.items.filter(i => i.again).length + (Q.turns || []).length + boards.length * 2;
  rows.push({ id, title: Q.title, items: Q.items.length, turns: (Q.turns || []).length,
    clues: clues.size, boards: boards.length, acts, chars });
}

/* ── run ─────────────────────────────────────────────────────────────────── */
const only = process.argv[2];
const files = readdirSync(QDIR).filter(f => f.endsWith('.js') && f !== 'index.js')
  .filter(f => !only || f.startsWith(only)).sort();
if (!files.length) { console.log('no quests to check'); process.exit(0); }
console.log(`checking ${files.length} quest${files.length > 1 ? 's' : ''}\n`);
for (const f of files) check((await import(join(QDIR, f))).default);

console.log('quest             items turns clues board  acts  chars');
for (const r of rows) console.log(
  `${(r.id + '  ' + r.title).padEnd(18)}${String(r.items).padStart(4)}${String(r.turns).padStart(6)}` +
  `${String(r.clues).padStart(6)}${String(r.boards).padStart(6)}${String(r.acts).padStart(6)}${String(r.chars).padStart(7)}`);
if (soft.length) { console.log('\nnotes (not failures):'); soft.forEach(s => console.log('  ' + s)); }
console.log(bad ? `\n${bad} problem${bad > 1 ? 's' : ''} found` : '\nAll checks passed');
process.exit(bad ? 1 : 0);
