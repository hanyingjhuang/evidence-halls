#!/usr/bin/env node
/* The gate. It reads each quest the way a student would have to reason about it
   and refuses the ones that do not hold up.

   A quest passes only if the puzzle can actually be solved by elimination: every
   wrong answer is contradicted by some result the student can obtain, the right
   answer is positively supported, there are at least two independent routes to
   each verdict, the cheapest honest route fits the budget, and the space of
   possible experiments is far larger than the budget, so the puzzle cannot be
   brute-forced. It also insists that a good share of the obtainable results
   settle nothing — a design where every experiment pays off teaches the opposite
   of what doing research is like.

   Run: node tools/gate.js            */

import { readFileSync } from 'node:fs';
import { QUESTS, HALLS, PLANNED } from '../src/quests/index.js';

/* The engine's own vocabulary, read out of main.js rather than restated here.
   Every one of these lookups falls back to a default when a key is missing, so
   a typo in a quest file does not throw — it silently draws the wrong thing.
   A room that quietly loses its dusk light is the kind of defect nobody sees
   until a student is standing in it. */
const ENGINE = (() => {
  const src = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  const keysOf = (name, kind = 'const') => {
    const at = src.indexOf(`${kind} ${name} = {`);
    if (at < 0) return null;
    let i = src.indexOf('{', at), depth = 0, end = i;
    for (; end < src.length; end++) {
      if (src[end] === '{') depth++;
      else if (src[end] === '}' && --depth === 0) break;
    }
    // Split the object's top level on its own commas, then take each chunk's
    // leading name. Must know about strings and comments: a comma inside either
    // is not a separator, and FACE's own comments contain several.
    const body = src.slice(i + 1, end), out = new Set();
    let d = 0, chunk = '', inStr = '', inCom = '';
    const take = () => {
      const m = chunk.match(/^\s*'?([A-Za-z][\w-]*)'?\s*[:(]/);
      if (m) out.add(m[1]);
      chunk = '';
    };
    for (let k = 0; k < body.length; k++) {
      const ch = body[k], next = body[k + 1];
      if (inCom) { if (inCom === '*' ? ch === '*' && next === '/' && ++k : ch === '\n') inCom = ''; continue; }
      if (inStr) { if (ch === '\\') k++; else if (ch === inStr) inStr = ''; chunk += ch; continue; }
      if (ch === '/' && (next === '*' || next === '/')) { inCom = next === '*' ? '*' : '/'; k++; continue; }
      if (ch === '"' || ch === "'" || ch === '`') { inStr = ch; chunk += ch; continue; }
      if ('{(['.includes(ch)) d++;
      else if ('})]'.includes(ch)) d--;
      if (ch === ',' && d === 0) take(); else chunk += ch;
    }
    take();
    return out;
  };
  /* Actually paint every art block, rather than guessing which fields matter.
     The FACE painters only touch the drawing context, the art object and a few
     ink and font constants, so they run here against a context that records
     nothing. A missing field throws, and so does a field of the wrong shape —
     `mid` as a string where the painter walks it as pairs, which is the defect
     that reached T02 and T05 and which no presence check could see. */
  const painters = (() => {
    const at = src.indexOf('const FACE = {');
    if (at < 0) return null;
    let i = src.indexOf('{', at), depth = 0, end = i;
    for (; end < src.length; end++) {
      if (src[end] === '{') depth++;
      else if (src[end] === '}' && --depth === 0) break;
    }
    const lit = src.slice(i, end + 1);
    const INK = new Proxy({}, { get: () => '#000' });
    const rand = (a = 0, b = 1) => (a + b) / 2;
    const FONT = 'f', SERIF = 's', MONO = 'm';
    try {
      return Function('INK', 'rand', 'FONT', 'SERIF', 'MONO', `return (${lit});`)(INK, rand, FONT, SERIF, MONO);
    } catch (e) { return null; }
  })();

  const stubCtx = () => {
    const grad = { addColorStop() {} };
    const noop = () => {};
    return new Proxy({}, {
      get: (_, k) => k === 'createLinearGradient' || k === 'createRadialGradient' ? () => grad
        : k === 'measureText' ? () => ({ width: 8 })
        : k === 'canvas' ? { width: 512, height: 384 }
        : noop,
      set: () => true
    });
  };

  return { face: keysOf('FACE'), holder: keysOf('HOLDER'), shell: keysOf('SHELL'),
           light: keysOf('LIGHTMOOD'), body: keysOf('PEOPLE'), dress: keysOf('DRESS'),
           painters, stubCtx };
})();

const fails = [];
const warns = [];
const fail = (q, m) => fails.push(`${q}: ${m}`);
const warn = (q, m) => warns.push(`${q}: ${m}`);
// CD19, IgG, r² and the like name a thing; they are not reported numbers
const NAMEY = new RegExp([
  'HLA-[A-Z]\\*?\\d+:?\\d*',                 // HLA-C*08:02
  'TRB[VJ]\\d+-?\\d*',                        // TRBV10-02
  '\\b[A-Z]\\d+[A-Z]\\b',                      // G12D, V600E
  '\\b(?:CD|GD|IL|TNF|IFN|PD|HLA|BCMA|MYCN|CAR|iC|EML|ALK|BRAF|KIT|VHL|HIF|PARP|BRCA|ABL|BCR|KRAS|NRAS|TP|MSGV)[-\\s]?\\d+[A-Za-z]*',
  '介白素[-\u2212\uFF0D]?\\d+', '白細胞介素[-\u2212\uFF0D]?\\d+', 'CCL\\d+', 'CXCL\\d+',
  // metabolites, residues and genes whose names carry a figure
  '[RS]\\s*\\([\u2212+\\-]\\)\\s*-?\\d*HG', '\\d+HG', '\u03b1KG', 'NADPH?', 'IDH\\d',
  'MGMT', 'U87MG', 'LN-?18', '\\b[A-Z]{2,4}-\\d+\\b',
  // drug codes, cell lines and residue positions
  '\\b[A-Z]{2,5}\\d{1,5}[A-Za-z]?\\b', '\\b[A-Z]\\d{2,4}\\b', 'G[0-2](?:/M)?', 'CDC25[A-C]', 'MEK-?DD', 'HSP-?\\d+',
  'WiDr', 'SK-MEL-\\d+', 'COLO-?\\d+', 'OXCO-\\d+', 'HTC-C\\d+', '\\b\\d{4}C\\b',
  '[Tt](?:hr|yr)\\s?\\d+', '\u919b\u80fa\u9178\\s?\\d+', '\u8607\u80fa\u9178\\s?\\d+', '\\d+-\u7f9f\u57fa\u620a\u4e8c\u9178', '\u78b3-\\d+', '\\b[A-Z]\\d+\u2032',
  'Ig[A-Z]', 'r²', '第[一二三四]'
].join('|'), 'g');
const hasDigit = s => /[0-9０-９]/.test(String(s || '').replace(NAMEY, ''));
const key = r => `${r.sample}|${r.assay}|${r.arm}`;

/* every minimal set of runs that rules out all of `rivals`, plus at least one
   run that positively supports the truth */
function routes(Q, fam, famId) {
  const rivals = Object.keys(Q.hypotheses).filter(h => Q.hypotheses[h].family === famId && h !== fam.truth);
  const useful = Q.runs.filter(r => r.rules.some(x => rivals.includes(x)));
  const found = [];
  const walk = (left, chosen, from) => {
    if (!left.length) { found.push([...chosen]); return; }
    for (let i = from; i < useful.length; i++) {
      const r = useful[i];
      if (!r.rules.some(x => left.includes(x))) continue;
      walk(left.filter(x => !r.rules.includes(x)), [...chosen, r], i + 1);
    }
  };
  walk(rivals, [], 0);
  // keep only the minimal ones
  const sets = found.map(s => new Set(s.map(key)));
  const minimal = found.filter((s, i) =>
    !sets.some((o, j) => j !== i && o.size < sets[i].size && [...o].every(k => sets[i].has(k))));
  const seen = new Set();
  return { rivals, minimal: minimal.filter(s => { const k = s.map(key).sort().join('/'); return seen.has(k) ? false : seen.add(k); }) };
}

/* what the cheapest honest playthrough costs: every sample bought once, every
   assay run as often as the route needs, plus the questions that unlock them */
function cheapest(Q) {
  const sCost = Object.fromEntries(Q.samples.map(s => [s.id, s.cost]));
  const aCost = Object.fromEntries(Q.assays.map(a => [a.id, a.cost]));
  const gatedBy = {};
  for (const c of Q.cast) for (const a of c.asks || [])
    for (const kind of ['samples', 'assays']) for (const id of (a.opens || {})[kind] || [])
      if (gatedBy[id] === undefined || a.cost < gatedBy[id]) gatedBy[id] = a.cost;
  // items unlock for free, so anything an item opens costs nothing to reach
  for (const it of Q.items) for (const kind of ['samples', 'assays'])
    for (const id of (it.opens || {})[kind] || []) gatedBy[id] = 0;

  let best = Infinity, bestPick = null;
  const fams = Object.keys(Q.families);
  const pick = (i, chosen) => {
    if (i === fams.length) {
      const runs = chosen.flat();
      const samples = new Set(runs.map(r => r.sample)), assays = new Set(runs.map(r => r.assay));
      let c = 0;
      for (const s of samples) c += (sCost[s] || 0) + (gatedBy[s] || 0);
      for (const a of assays) c += (gatedBy[a] || 0);
      for (const r of runs) c += aCost[r.assay] || 0;
      if (c < best) { best = c; bestPick = runs; }
      return;
    }
    const { minimal } = routes(Q, Q.families[fams[i]], fams[i]);
    for (const m of minimal) {
      // the route must also carry positive support for the truth
      const truth = Q.families[fams[i]].truth;
      const sup = Q.runs.filter(r => (r.supports || []).includes(truth));
      if (m.some(r => (r.supports || []).includes(truth))) pick(i + 1, [...chosen, m]);
      else for (const s of sup) pick(i + 1, [...chosen, [...m, s]]);
    }
  };
  pick(0, []);
  return { cost: best, runs: bestPick };
}

for (const [id, Q] of Object.entries(QUESTS)) {
  const ids = new Set();
  const dup = (set, v, what) => { if (set.has(v)) fail(id, `${what} id 重複：${v}`); set.add(v); };

  /* ── the parts exist and refer to each other correctly ── */
  const sIds = new Set(Q.samples.map(s => s.id)), aIds = new Set(Q.assays.map(a => a.id));
  const cIds = new Set(Q.arms.map(c => c.id)), hIds = new Set(Object.keys(Q.hypotheses));
  Q.samples.forEach(s => dup(ids, 'S' + s.id, '檢體'));
  Q.assays.forEach(a => dup(ids, 'A' + a.id, '方法'));
  if (!Q.items.length) fail(id, '房間裡沒有東西可看');

  for (const h of Object.keys(Q.hypotheses))
    if (!Q.families[Q.hypotheses[h].family]) fail(id, `可能 ${h} 的 family 不存在`);
  for (const [f, fam] of Object.entries(Q.families)) {
    if (!hIds.has(fam.truth)) fail(id, `${f} 的 truth 不是一個可能`);
    const members = Object.keys(Q.hypotheses).filter(h => Q.hypotheses[h].family === f);
    if (members.length < 3) fail(id, `${f} 只有 ${members.length} 個可能，至少要三個（一真兩假）`);
  }

  /* ── every authored run is runnable and honest ── */
  for (const r of Q.runs) {
    const tag = `${r.sample}+${r.assay}+${r.arm}`;
    if (!sIds.has(r.sample)) fail(id, `${tag}：檢體不存在`);
    if (!aIds.has(r.assay)) fail(id, `${tag}：方法不存在`);
    if (!cIds.has(r.arm)) fail(id, `${tag}：對照不存在`);
    const s = Q.samples.find(x => x.id === r.sample), a = Q.assays.find(x => x.id === r.assay);
    if (s && a && !a.needs.includes(s.what)) fail(id, `${tag}：這個方法做不了這種檢體，卻寫了結果`);
    for (const h of [...r.rules, ...(r.supports || [])])
      if (!hIds.has(h)) fail(id, `${tag}：排除/支持了不存在的可能 ${h}`);
    // a number on screen must trace to a sentence in the paper
    if (hasDigit(r.shows) && !r.where) fail(id, `${tag}：結果裡有數字卻沒有指出論文的哪一段`);
    // a result that settles nothing must say why, or the student learns nothing from it
    if (!r.rules.length && !(r.supports || []).length && !r.why)
      fail(id, `${tag}：這個結果排除不了任何可能，卻沒有寫為什麼`);
  }
  const seenRun = new Set();
  for (const r of Q.runs) { if (seenRun.has(key(r))) fail(id, `重複的組合：${key(r)}`); seenRun.add(key(r)); }

  /* ── the puzzle is solvable, twice over, and not by brute force ── */
  for (const [f, fam] of Object.entries(Q.families)) {
    const { rivals, minimal } = routes(Q, fam, f);
    for (const rv of rivals)
      if (!Q.runs.some(r => r.rules.includes(rv))) fail(id, `${f}：沒有任何結果排除得了「${Q.hypotheses[rv].text}」`);
    if (!Q.runs.some(r => (r.supports || []).includes(fam.truth)))
      fail(id, `${f}：沒有任何結果正面支持答案`);
    /* Two routes is the default, so no quest has one key sequence. But a real
       study often answers a question with exactly one experiment per rival, and
       inventing a second route means tagging a run with a rival it does not
       actually contradict — which teaches the student a false inference. A
       family may therefore declare `sole`, naming why, and the gate reports it
       rather than accepting a stretched tag. */
    if (minimal.length < 2) {
      if (fam.sole) warns.push(`${id}: ${f}：只有 1 條路（已聲明）──${fam.sole}`);
      else fail(id, `${f}：只有 ${minimal.length} 條路可以走，至少要兩條`);
    }
    if (minimal.length > 1 && fam.sole) fail(id, `${f}：聲明了只有一條路，實際有 ${minimal.length} 條，把聲明拿掉`);
  }

  const space = Q.samples.length * Q.assays.length * Q.arms.length;
  const { cost, runs } = cheapest(Q);
  if (!isFinite(cost)) fail(id, '找不到任何一條走得完的路');
  else {
    if (cost > Q.budget.credits) fail(id, `最省的走法要 ${cost} 點，額度只有 ${Q.budget.credits} 點`);
    if (cost < Q.budget.credits * 0.5) warn(id, `最省的走法只花 ${cost} 點，額度 ${Q.budget.credits} 點，太寬鬆`);
    // a student who thinks well should survive one wrong turn without going back to the supervisor
    if (cost > Q.budget.credits * 0.88) fail(id, `最省的走法要 ${cost} 點，額度只有 ${Q.budget.credits} 點，錯一次就得追加`);
    if (space < runs.length * 20) fail(id, `組合只有 ${space} 種，相對於 ${runs.length} 次必要實驗太少，學生可以硬試`);
  }

  /* ── doing research means most experiments settle nothing ── */
  const idle = Q.runs.filter(r => !r.rules.length).length;
  if (idle / Q.runs.length < 0.3)
    fail(id, `只有 ${idle}/${Q.runs.length} 個結果是分不開東西的，太少`);

  const benches = Q.items.filter(i => i.bench);
  if (benches.length !== 1) fail(id, `房間裡有 ${benches.length} 張工作檯，應該剛好一張`);
  if (!Q.cast.some(c => (c.asks || []).some(a => a.topup)))
    fail(id, '額度用完以後沒有人可以追加，學生會被卡在外面');

  /* ── nothing in the room hands over an answer ── */
  for (const it of Q.items) {
    if (!it.art) fail(id, `${it.id}：沒有畫面`);
    if (it.rules || it.gives) fail(id, `${it.id}：房間裡的東西不可以直接給證據`);
  }

  /* ── everything is reachable ── */
  const opened = new Set();
  for (const src of [...Q.items, ...Q.cast.flatMap(c => c.asks || [])])
    for (const kind of ['samples', 'assays']) for (const x of (src.opens || {})[kind] || []) opened.add(x);
  for (const s of Q.samples) if (!opened.has(s.id)) warn(id, `檢體 ${s.id} 沒有任何線索指向它`);
  for (const a of Q.assays) if (!opened.has(a.id)) warn(id, `方法 ${a.id} 沒有任何線索指向它`);
  for (const c of Q.cast) for (const a of c.asks || [])
    if (a.needs && !Q.items.some(i => i.id === a.needs)) fail(id, `${a.id}：needs 指向不存在的東西`);

  /* ── the briefing sheet matches the hypotheses ── */
  for (const slot of Q.board.slots) {
    const fam = Q.families[slot.family];
    if (!fam) { fail(id, `${slot.id}：family 不存在`); continue; }
    const members = Object.keys(Q.hypotheses).filter(h => Q.hypotheses[h].family === slot.family);
    if (slot.options.length !== members.length)
      fail(id, `${slot.id}：${slot.options.length} 個選項對 ${members.length} 個可能，對不上`);
    if (hasDigit(slot.options.map(o => o.text).join('')))
      fail(id, `${slot.id}：選項裡有數字，等於把答案寫在題目上`);
    if (!Q.board.reply || !Q.board.reply[slot.id]) fail(id, `${slot.id}：委託人沒有回話`);
  }
  for (const who of [Q.board.mentor, Q.board.voice]) {
    if (who && !Q.cast.some(c => c.id === who)) fail(id, `board 指定的 ${who} 不在這一關的人物裡`);
  }

  // A case is built from several related publications; every result says which one it came from.
  const papers = Q.papers || (Q.paper ? [Object.assign({ key: 'A' }, Q.paper)] : []);
  if (!papers.length) fail(id, '沒有附上依據的論文');
  const keys = new Set();
  for (const x of papers) {
    if (!x.pmid) fail(id, `論文「${x.title || x.key}」沒有 PMID`);
    if (!x.key) fail(id, `論文「${x.title}」沒有 key，結果就指不到它`);
    if (keys.has(x.key)) fail(id, `論文 key 重複：${x.key}`);
    keys.add(x.key);
    if (!x.role) warn(id, `論文 ${x.key} 沒有寫 role，結案時讀者看不出它負責哪一段`);
  }
  if (Q.papers) {
    if (papers.length < 5) fail(id, `只有 ${papers.length} 篇論文；一個案子要從五篇以上拼起來`);
    // every written result must name its source, and every paper must actually carry one
    const used = new Set();
    for (const r of Q.runs) {
      const tag = `${r.sample}+${r.assay}+${r.arm}`;
      if (r.where && !r.src) fail(id, `${tag}：寫了出處段落卻沒說是哪一篇`);
      if (r.src && !keys.has(r.src)) fail(id, `${tag}：指到不存在的論文 ${r.src}`);
      if (r.src) used.add(r.src);
    }
    for (const x of papers) if (!used.has(x.key)) fail(id, `論文 ${x.key}（${x.short || x.title}）沒有任何一張單子用到，不該列在這裡`);
  } else {
    warn(id, '還是單篇論文的舊格式，尚未改寫成多篇拼起來的案子');
  }

  const asks = Q.cast.reduce((n, c) => n + (c.asks || []).length, 0);
  const chars = JSON.stringify(Q).replace(/[^一-鿿]/g, '').length;
  console.log(`${id}  ${Q.title}`);
  console.log(`      組合 ${space} 種 · 寫好的結果 ${Q.runs.length} 個（其中 ${idle} 個分不開東西）`);
  console.log(`      最省 ${cost} 點 / 額度 ${Q.budget.credits} 點 · 必要實驗 ${runs ? runs.length : '—'} 次 · 可問 ${asks} 句 · 中文 ${chars} 字`);
  for (const [f, fam] of Object.entries(Q.families))
    console.log(`      ${f}：${routes(Q, fam, f).minimal.length} 條路`);
}

/* the halls themselves */
for (const H of HALLS) {
  if (H.doors.length !== 5) fails.push(`${H.name}: ${H.doors.length} 扇門，應該是 5 扇`);
  for (const d of H.doors) if (!PLANNED[d]) fails.push(`${H.name}: ${d} 沒有門牌`);
}
for (const [id, Q] of Object.entries(QUESTS)) {
  const hall = HALLS.find(h => h.id === Q.hall);
  if (!hall) { fails.push(`${id}: hall ${Q.hall} 不存在`); continue; }
  if (hall.doors[Q.door] !== id) fails.push(`${id}: 它說自己在 ${hall.name} 第 ${Q.door + 1} 扇，那扇門其實是 ${hall.doors[Q.door]}`);
  if (PLANNED[id] !== Q.title) fails.push(`${id}: 門牌寫「${PLANNED[id]}」，房間裡寫「${Q.title}」`);

  /* the engine must really implement every look the quest asks for */
  const vocab = (set, val, what) => {
    if (set && val && !set.has(val)) fail(id, `${what}「${val}」引擎裡沒有，會悄悄換成別的樣子`);
  };
  vocab(ENGINE.shell, Q.room.shell, '房型');
  vocab(ENGINE.light, Q.room.light, '光線');
  vocab(ENGINE.dress, Q.room.dress, '佈置');
  for (const it of Q.items) {
    vocab(ENGINE.holder, it.is, `${it.id} 的家具`);
    vocab(ENGINE.face, it.art && it.art.kind, `${it.id} 的畫面`);
    const paint = ENGINE.painters && it.art && ENGINE.painters[it.art.kind];
    if (paint) {
      try { paint(ENGINE.stubCtx(), 512, 384, it.art); }
      catch (e) { fail(id, `${it.id} 的 ${it.art.kind} 畫面畫不出來：${e.message}`); }
    }
  }
  for (const c of Q.cast) vocab(ENGINE.body, c.body, `${c.id} 的身形`);
}

if (warns.length) { console.log('\n提醒'); warns.forEach(w => console.log('  · ' + w)); }
if (fails.length) { console.log('\n不通過'); fails.forEach(f => console.log('  ✗ ' + f)); process.exit(1); }
console.log('\nAll checks passed');
