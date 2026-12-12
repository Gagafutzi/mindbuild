"use strict";

/* node apps/rrt/test/run.js — the model, the glyphs, the controller, the score. */

const assert = require("assert");
const R = require("../model.js");

let failed = 0;
function test(name, fn) {
  try { fn(); console.log("  ok  " + name); }
  catch (e) { failed++; console.log("  FAIL " + name + "\n       " + e.message); }
}

/* A seeded generator, so a failure can be replayed. */
function lcg(seed) {
  let s = seed >>> 0;
  return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
}

/* Ranks on every axis must stay a permutation of 0..n-1. */
function assertPermutations(model) {
  for (let a = 0; a < model.d; a++) {
    const rs = model.items.map(it => it.ranks[a]).sort((x, y) => x - y);
    rs.forEach((r, i) => assert.strictEqual(r, i, `axis ${a} ranks ${rs}`));
  }
}

function stims(set, n, rnd) {
  const out = [];
  for (let i = 0; i < n; i++) out.push(set.next(out, rnd));
  return out;
}

function run(d, s, beats, rnd, setId) {
  const set = R.stimulusSet(setId);
  const m = R.createModel(d, s);
  R.fill(m, stims(set, s, rnd), rnd);
  assertPermutations(m);
  const out = [];
  for (let i = 0; i < beats; i++) {
    const before = new Map(m.items.map(it => [it.id, it.ranks.slice()]));
    const plan = R.planCard(m, rnd);
    const res = R.apply(m, plan, set.next(m.items.map(it => it.glyph), rnd));
    out.push({ plan, res, size: m.items.length, before });
    assertPermutations(m);
  }
  return { m, out };
}

test("the worked example: new two above the 3rd of three answers 1", () => {
  const m = R.createModel(1, 3);
  const [a, b, c] = R.fill(m, [[0], [1], [2]], lcg(1));
  a.ranks = [0]; b.ranks = [1]; c.ranks = [2];
  const res = R.apply(m, { ref: c, target: a, dist: [-2], axis: 0 }, [3]);
  assert.strictEqual(res.removed, a);
  assert.strictEqual(res.answer, 1);
  assert.deepStrictEqual(m.items.map(it => it.ranks[0]), [1, 2, 0]);
});

test("the board starts full, one symbol per slot on every axis", () => {
  for (const d of [1, 2, 3, 4]) for (const s of R.SIZES[d]) {
    const m = R.createModel(d, s);
    R.fill(m, stims(R.stimulusSet("glyphs"), s, lcg(d + s)), lcg(d * s));
    assert.strictEqual(m.items.length, s);
    assertPermutations(m);
  }
});

test("every axis stays a permutation, in every dimension, for long runs", () => {
  for (const d of [1, 2, 3, 4]) for (const s of R.SIZES[d]) run(d, s, 300, lcg(d * 10 + s));
});

test("nothing moves but the new symbol: every other slot is where it was", () => {
  const m = R.createModel(2, 4);
  R.fill(m, stims(R.stimulusSet("glyphs"), 4, lcg(2)), lcg(2));
  for (let i = 0; i < 200; i++) {
    const keep = m.items.map(it => [it, it.ranks.slice()]);
    const plan = R.planCard(m, lcg(i));
    R.apply(m, plan, [i]);
    keep.forEach(([it, r]) => { if (it !== plan.target) assert.deepStrictEqual(it.ranks, r); });
  }
});

test("the new symbol lands where the card says: reference plus steps", () => {
  const { out } = run(4, 4, 800, lcg(47));
  out.forEach(o => {
    const refRanks = o.before.get(o.plan.ref.id);
    o.res.item.ranks.forEach((r, a) => assert.strictEqual(r, refRanks[a] + o.plan.dist[a]));
    o.plan.dist.forEach(v => assert.ok(v !== 0, "a zero step"));
  });
});

test("the symbol in the landing slot is the one that leaves, and the board stays full", () => {
  const { out } = run(2, 5, 300, lcg(3));
  out.forEach(o => {
    assert.strictEqual(o.res.removed, o.plan.target);
    assert.notStrictEqual(o.plan.ref, o.plan.target);
    assert.strictEqual(o.size, 5);
  });
});

test("answers are close to uniform over the ranks", () => {
  for (const [d, s] of [[1, 3], [1, 7], [2, 4], [3, 5]]) {
    const { out } = run(d, s, 6000, lcg(d * 100 + s));
    const counts = new Array(s).fill(0);
    out.forEach(o => counts[o.res.answer - 1]++);
    const n = counts.reduce((a, b) => a + b, 0);
    counts.forEach((c, i) =>
      assert.ok(Math.abs(c / n - 1 / s) < 0.035, `${d}D s${s}: rank ${i + 1} at ${(c / n).toFixed(3)}`));
  }
});

test("pressing one key always scores chance, corrected to zero", () => {
  const s = 5;
  const { out } = run(1, s, 5000, lcg(11));
  const oks = out.map(o => o.res.answer === 3);
  assert.ok(Math.abs(R.correctedAccuracy(oks, s)) < 0.03, R.correctedAccuracy(oks, s));
});

test("the steps on the card alone never give the answer", () => {
  /* For every step count the card can show, at least two answers are possible:
     the rank still depends on where the reference is. */
  for (const s of [3, 5, 7]) {
    const { out } = run(1, s, 3000, lcg(s));
    const byDist = new Map();
    out.forEach(o => {
      const k = o.plan.dist[0];
      if (!byDist.has(k)) byDist.set(k, new Set());
      byDist.get(k).add(o.res.answer);
    });
    byDist.forEach((ans, k) => assert.ok(ans.size >= 2, `s${s} step ${k} always answers ${[...ans]}`));
  }
});

test("the landing slots do not fall into a rhythm", () => {
  /* The failure fixed slots invite: if the slot were chosen by age, the answers
     would repeat with period s. */
  const s = 4;
  const { out } = run(1, s, 400, lcg(53));
  const a = out.map(o => o.res.answer);
  const same = a.slice(s).filter((v, i) => v === a[i]).length / (a.length - s);
  assert.ok(same < 0.4, same);
});

test("the asked axis is spread over all axes", () => {
  const { out } = run(3, 4, 3000, lcg(13));
  const counts = [0, 0, 0];
  out.forEach(o => counts[o.plan.axis]++);
  counts.forEach(c => assert.ok(c > 900, counts));
});

test("glyphs are connected figures of 3–4 strokes", () => {
  const rnd = lcg(17);
  for (let i = 0; i < 500; i++) {
    const g = R.makeGlyph(rnd);
    assert.ok(g.length >= 3 && g.length <= 4, g);
    assert.strictEqual(new Set(g).size, g.length);
  }
});

test("a new glyph is at least two strokes from anything held, turned or mirrored", () => {
  const rnd = lcg(19);
  const held = [];
  for (let i = 0; i < 12; i++) held.push(R.newGlyph(held, rnd));
  for (let i = 0; i < held.length; i++)
    for (let j = i + 1; j < held.length; j++)
      assert.ok(R.glyphDistance(held[i], held[j]) >= 2, `${held[i]} vs ${held[j]}`);
});

test("a glyph is zero from its own mirror image", () => {
  const g = [0, 3, 12];
  const mirrored = R.makeGlyph(lcg(1)); // any glyph
  assert.strictEqual(R.glyphDistance(g, g), 0);
  assert.strictEqual(R.glyphDistance(mirrored, mirrored), 0);
  /* Horizontal mirror of a stroke from point 0 to 1 is 1 to 2. */
  const a = [R.SEGMENTS.findIndex(s => s[0] === 0 && s[1] === 1)];
  const b = [R.SEGMENTS.findIndex(s => s[0] === 1 && s[1] === 2)];
  assert.strictEqual(R.glyphDistance(a, b), 0);
});

test("an animal is never one that is held or has only just left", () => {
  const rnd = lcg(29);
  const m = R.createModel(1, 5);
  R.fill(m, stims(R.stimulusSet("animals"), 5, rnd), rnd);
  const gone = [];
  for (let i = 0; i < 400; i++) {
    const avoid = m.items.map(it => it.glyph).concat(gone);
    const next = R.newAnimal(avoid, rnd);
    assert.ok(!avoid.some(a => a.name === next.name), next.name);
    const res = R.apply(m, R.planCard(m, rnd), next);
    if (res.removed) { gone.push(res.removed.glyph); if (gone.length > 3) gone.shift(); }
  }
});

test("every animal is drawn, and the pool is big enough to hold plus recent", () => {
  const rnd = lcg(31);
  const seen = new Set();
  for (let i = 0; i < 4000; i++) seen.add(R.newAnimal([], rnd).name);
  assert.strictEqual(seen.size, R.ANIMALS.length);
  /* The largest level holds 7 and three departures stay in mind after that. */
  assert.ok(R.ANIMALS.length > 10, R.ANIMALS.length);
});

test("every animal is a named silhouette, and no two share either", () => {
  assert.strictEqual(new Set(R.ANIMALS.map(a => a.name)).size, R.ANIMALS.length);
  assert.strictEqual(new Set(R.ANIMALS.map(a => a.path)).size, R.ANIMALS.length);
  R.ANIMALS.forEach(a => {
    assert.ok(/^[a-z-]+$/.test(a.name), a.name);
    /* Path data on the grid the drawings were made on: starts with a move, and
       is long enough to be a figure rather than a stray stroke. */
    assert.ok(/^[Mm]/.test(a.path), a.name + ": " + a.path.slice(0, 20));
    assert.ok(a.path.length > 200, a.name + " is " + a.path.length + " chars");
    assert.ok(!/[<>"]/.test(a.path), a.name + " has markup in its path");
  });
});

test("every picture has a name and a photograph, none shared, and avoids what is held", () => {
  if (!R.PICTURES.length) { console.log("       (no pictures fetched yet)"); return; }
  const fs = require("fs"), path = require("path");
  assert.ok(R.PICTURES.length > 10, R.PICTURES.length);
  assert.strictEqual(new Set(R.PICTURES.map(p => p.name)).size, R.PICTURES.length);
  assert.strictEqual(new Set(R.PICTURES.map(p => p.image)).size, R.PICTURES.length);
  R.PICTURES.forEach(p => {
    assert.ok(fs.existsSync(path.join(__dirname, "..", p.image)), p.image + " is missing");
    assert.ok(p.author && p.licence && p.source, p.name + " has no credit");
  });
  const rnd = lcg(59);
  for (let i = 0; i < 300; i++) {
    const held = [];
    for (let k = 0; k < 10; k++) held.push(R.newPicture(held, rnd));
    assert.strictEqual(new Set(held.map(p => p.name)).size, held.length);
  }
  assert.strictEqual(R.stimulusSet("pictures").id, "pictures");
  assert.ok(R.stimulusSet("pictures").named && R.stimulusSet("animals").named);
  assert.ok(!R.stimulusSet("glyphs").named);
});

test("the model does not care which set the stimuli come from", () => {
  for (const d of [1, 2, 3, 4]) for (const s of R.SIZES[d]) run(d, s, 200, lcg(d * 20 + s), "animals");
  if (R.PICTURES.length) for (const d of [1, 2, 3, 4]) for (const s of R.SIZES[d]) run(d, s, 200, lcg(d * 30 + s), "pictures");
  const { m } = run(3, 5, 50, lcg(37), "animals");
  m.items.forEach(it => assert.ok(it.glyph && typeof it.glyph.path === "string", JSON.stringify(it.glyph)));
});

test("an unknown set id falls back to the generated marks", () => {
  assert.strictEqual(R.stimulusSet("nonsense").id, "glyphs");
  assert.strictEqual(R.stimulusSet(undefined).id, "glyphs");
  assert.strictEqual(R.stimulusSet("animals").id, "animals");
  assert.ok(Array.isArray(R.stimulusSet("glyphs").next([], lcg(41))));
});

test("a relation probe claims a real step, right or wrong", () => {
  for (const [d, span] of [[1, 3], [2, 5], [4, 5]]) {
    const rnd = lcg(d * 17 + span);
    const m = R.createModel(d, span);
    const glyphs = [];
    for (let i = 0; i < span; i++) glyphs.push(R.makeGlyph(rnd));
    R.fill(m, glyphs, rnd);
    let t = 0;
    for (let i = 0; i < 2000; i++) {
      const q = R.planRelation(m, rnd);
      assert.ok(q, `${d}D\u00b7${span} drew nothing`);
      const real = q.pair[1].ranks[q.axis] - q.pair[0].ranks[q.axis];
      assert.strictEqual(q.claim === real, q.truth, "the claim does not match the board");
      assert.notStrictEqual(q.claim, 0, "two symbols cannot share a slot");
      assert.ok(Math.abs(q.claim) < span, "a step wider than the board");
      assert.strictEqual(q.pair[0] === q.pair[1], false, "a symbol against itself");
      if (q.truth) t++;
    }
    assert.ok(Math.abs(t / 2000 - 0.5) < 0.05, `${d}\u00b7${span}: ${t / 2000} true`);
  }
});

test("a chosen dimension can be the floor as well as the ceiling", () => {
  /* Picking 3D used only to say which levels were allowed, so it still began
     at 1D\u00b73 \u2014 which is not what picking 3D looks like it means. */
  assert.deepStrictEqual(R.ladder(3, 3).map(l => `${l.d}D\u00b7${l.s}`),
    ["3D\u00b73", "3D\u00b74", "3D\u00b75"]);
  assert.deepStrictEqual(R.ladder(1, 1).map(l => l.s), [3, 4, 5, 6, 7]);
  /* A floor above the ceiling is the ceiling, not an empty ladder. */
  assert.ok(R.ladder(2, 4).length > 0);
  /* And the default is unchanged, so every saved level still resolves. */
  assert.strictEqual(R.ladder(3).length, 11);
});

test("an analogy probe is four distinct symbols and a claim about two steps", () => {
  for (const [d, span] of [[1, 4], [2, 5], [4, 5], [1, 7]]) {
    const rnd = lcg(d * 31 + span);
    const m = R.createModel(d, span);
    const glyphs = [];
    for (let i = 0; i < span; i++) glyphs.push(R.makeGlyph(rnd));
    R.fill(m, glyphs, rnd);
    let t = 0;
    for (let i = 0; i < 2000; i++) {
      const q = R.planAnalogy(m, rnd);
      assert.ok(q, `${d}D\u00b7${span} drew nothing`);
      const step = p => p[1].ranks[q.axis] - p[0].ranks[q.axis];
      assert.strictEqual(step(q.pair) === step(q.mate), q.truth,
        "the claim does not match the board");
      assert.strictEqual(new Set([q.pair[0], q.pair[1], q.mate[0], q.mate[1]]).size, 4,
        "a symbol appears in both pairs");
      assert.ok(q.axis >= 0 && q.axis < d, "axis outside the space");
      if (q.truth) t++;
    }
    /* Half true, or pressing one key would be a strategy. */
    assert.ok(Math.abs(t / 2000 - 0.5) < 0.05, `${d}\u00b7${span}: ${t / 2000} true`);
  }
});

test("a board of three is too small to state an analogy", () => {
  /* Two pairs with the same step must share a symbol on three, and "A is to B
     as B is to C" is a chain. The caller deals an ordinary card instead. */
  const rnd = lcg(7);
  const m = R.createModel(2, 3);
  const glyphs = [R.makeGlyph(rnd), R.makeGlyph(rnd), R.makeGlyph(rnd)];
  R.fill(m, glyphs, rnd);
  for (let i = 0; i < 200; i++) assert.strictEqual(R.planAnalogy(m, rnd), null);
});

test("a probe is credited for the board it interrogates, not its two options", () => {
  /* Its answer is one bit wide; the board behind it is not. A trial carrying
     an explicit `bits` is read by that, and older records by their `k`. */
  const probe = { k: 2, d: 3, s: 5, bits: R.carriedBits(3, 5), ok: true, interval: 1000 };
  const card = { k: 5, d: 3, s: 5, ok: true, interval: 1000 };
  assert.strictEqual(R.throughput([probe]), R.throughput([card]));
  const old = { k: 2, d: 3, ok: true, interval: 1000 };
  assert.strictEqual(R.throughput([old]), R.carriedBits(3, 2));
});

test("every axis has a name, a pair of words and a glyph", () => {
  assert.strictEqual(R.AXES.length, 4);
  assert.deepStrictEqual(R.AXES.map(a => a.id),
    ["height", "longitude", "latitude", "size"]);
  /* Longitude before latitude: two dimensions has to stay a flat plane, or the
     third has nothing left to turn into a box. */
  assert.ok(R.AXES.findIndex(a => a.id === "longitude")
          < R.AXES.findIndex(a => a.id === "latitude"));
});

test("the ladder rises in carried bits", () => {
  const L = R.ladder(4);
  for (let i = 1; i < L.length; i++) {
    assert.ok(R.carriedBits(L[i].d, L[i].s) > R.carriedBits(L[i - 1].d, L[i - 1].s),
      `${L[i].d}D·${L[i].s} does not carry more than ${L[i-1].d}D·${L[i-1].s}`);
  }
  /* 4D·3 carries 6.34 bits and 3D·5 carries 6.97, so a fourth dimension does
     not go on the end of the ladder — it interleaves. */
  const at = L.findIndex(l => l.d === 4 && l.s === 3);
  assert.deepStrictEqual([L[at - 1], L[at + 1]], [{ d: 3, s: 4 }, { d: 3, s: 5 }]);
});

test("the ladder rises in carried bits (3D cap)", () => {
  const L = R.ladder(3);
  for (let i = 1; i < L.length; i++)
    assert.ok(R.carriedBits(L[i].d, L[i].s) > R.carriedBits(L[i - 1].d, L[i - 1].s), JSON.stringify(L[i]));
  assert.deepStrictEqual(R.ladder(1).map(l => l.d), [1, 1, 1, 1, 1]);
});

test("a saved level above the dimension cap lands on the cap's top", () => {
  const L = R.ladder(1);
  assert.strictEqual(R.levelIndex(L, { d: 2, s: 4 }), L.length - 1);
  assert.strictEqual(R.levelIndex(R.ladder(3), { d: 2, s: 4 }), 6);
});

const opts = { maxD: 3, start: 3000, floor: 800, ceil: 6000, target: 0.8 };

test("a perfect player speeds up, then climbs at the floor", () => {
  const c = R.createController(opts);
  let moves = [];
  for (let i = 0; i < 400; i++) { const m = R.update(c, true); if (m) moves.push(m); }
  assert.ok(moves.length >= 2 && moves.every(m => m === "up"), moves);
  assert.ok(c.level >= 2);
});

test("a player at chance slows down, then descends at the ceiling", () => {
  const c = R.createController(Object.assign({}, opts, { level: { d: 2, s: 3 } }));
  const rnd = lcg(23);
  const moves = [];
  for (let i = 0; i < 600; i++) { const m = R.update(c, rnd() < 1 / 3); if (m) moves.push(m); }
  assert.ok(moves.length >= 1 && moves.every(m => m === "down"), moves);
});

test("the level never moves while level adaptation is off", () => {
  const c = R.createController(Object.assign({}, opts, { adaptLevel: false }));
  for (let i = 0; i < 400; i++) assert.strictEqual(R.update(c, true), null);
  assert.strictEqual(c.interval, 800);
});

test("every answer moves the pace its own way, even straight after a bad patch", () => {
  /* The report: "after a minute it slows to 4 s whether I'm on a winning
     streak or a losing one". The pace followed the last twenty answers, so a
     run of right answers after a bad patch went on slowing it. */
  const c = R.createController(Object.assign({}, opts, { maxD: 1, adaptLevel: false }));
  const rnd = lcg(31);
  const patch = Array(14).fill(true).concat(Array(6).fill(false)).sort(() => rnd() - 0.5);
  patch.forEach(ok => R.update(c, ok));
  for (let i = 0; i < 10; i++) {
    const before = c.interval;
    R.update(c, true);
    assert.ok(c.interval < before, `right answer ${i + 1} of a streak took the pace from ${before} to ${c.interval} ms`);
  }
  for (let i = 0; i < 3; i++) {
    const before = c.interval;
    R.update(c, false);
    assert.ok(c.interval > before, `wrong answer ${i + 1} of a streak took the pace from ${before} to ${c.interval} ms`);
  }
});

test("the pace settles where the share right is the target, at every board size", () => {
  /* A player whose accuracy rises with the time per card, from chance to
     perfect around 2.5 s: wherever the pace settles, the share right there has
     to be the target, stated above chance (87% right at three, 83% at seven). */
  for (const s of [3, 7]) {
    const c = R.createController(Object.assign({}, opts, { maxD: 1, level: { d: 1, s }, adaptLevel: false }));
    const rnd = lcg(37 + s);
    let right = 0, n = 0;
    for (let i = 0; i < 40000; i++) {
      const p = 1 / s + (1 - 1 / s) / (1 + Math.exp(-(c.interval - 2500) / 500));
      const ok = rnd() < p;
      R.update(c, ok);
      if (i >= 2000) { n++; if (ok) right++; }
    }
    const want = 1 / s + 0.8 * (1 - 1 / s);
    assert.ok(Math.abs(right / n - want) < 0.004,
      `board of ${s}: ${(100 * right / n).toFixed(1)}% right where the target is ${(100 * want).toFixed(1)}%`);
  }
});

test("the interval stays inside its bounds", () => {
  const c = R.createController(opts);
  const rnd = lcg(29);
  for (let i = 0; i < 2000; i++) {
    R.update(c, rnd() < 0.6);
    assert.ok(c.interval >= 800 && c.interval <= 6000, c.interval);
  }
});

test("throughput: a perfect second at 1D·4 carries two bits", () => {
  const t = { k: 4, d: 1, ok: true, given: 2, interval: 1000 };
  assert.strictEqual(R.throughput([t, t]), 2);
});

test("throughput: wrong guesses cancel right ones, misses cost only time", () => {
  const right = { k: 3, d: 1, ok: true, given: 1, interval: 1000 };
  const wrong = { k: 3, d: 1, ok: false, given: 2, interval: 1000 };
  const miss = { k: 3, d: 1, ok: false, given: null, interval: 1000 };
  assert.ok(Math.abs(R.throughput([right, wrong, wrong])) < 1e-9);
  assert.ok(Math.abs(R.throughput([right, miss]) - Math.log2(3) / 2) < 1e-9);
});

test("peak throughput finds the best stretch", () => {
  const slow = { k: 3, d: 1, ok: true, given: 1, interval: 3000 };
  const fast = { k: 3, d: 1, ok: true, given: 1, interval: 1000 };
  const trials = Array(30).fill(slow).concat(Array(20).fill(fast));
  assert.ok(Math.abs(R.peakThroughput(trials, 20) - Math.log2(3)) < 1e-9);
});

/* The forgetting horizon. */
function forgetRun(d, s, memory, beats, seed, probes) {
  const rnd = lcg(seed);
  const m = R.createModel(d, s, memory);
  R.fill(m, stims(R.stimulusSet("glyphs"), s, rnd), rnd);
  const out = [];
  for (let i = 0; i < beats; i++) {
    const age = it => m.clock - it.born;
    if (probes) {
      const q = R.planAnalogy(m, rnd) || R.planRelation(m, rnd);
      if (q) out.push({ kind: "probe", ages: [q.pair[0], q.pair[1]].concat(q.mate || []).map(age) });
    }
    const plan = R.planCard(m, rnd);
    out.push({ kind: "card", ages: [age(plan.ref)] });
    R.apply(m, plan, R.newGlyph(m.items.map(it => it.glyph), rnd));
    if (d === 1) assertPermutations(m);
    else assertOpenBoard(m);
  }
  return out;
}

/* Two dimensions and up with a horizon: the board is the held symbols only,
   one to a cell, wherever they landed. */
function assertOpenBoard(m) {
  const keys = m.items.map(it => it.ranks.join(","));
  assert.strictEqual(new Set(keys).size, keys.length, "two symbols in one cell: " + keys);
  assert.strictEqual(R.remembered(m).length, m.items.length, "a forgotten symbol is still on the board");
  m.items.forEach(it => it.ranks.forEach(r => assert.ok(r >= 0 && r < m.s, "rank " + r)));
}

test("with a horizon, no card is placed against a forgotten symbol", () => {
  for (const [d, s, mem] of [[1, 3, 1], [1, 5, 4], [1, 7, 6], [2, 4, 3], [3, 5, 8], [4, 3, 2]]) {
    for (let seed = 1; seed <= 20; seed++) {
      forgetRun(d, s, mem, 200, seed, false).forEach(b =>
        b.ages.forEach(a => assert.ok(a < mem, `${d}D·${s} forget ${mem}: ref aged ${a}`)));
    }
  }
});

test("with a horizon, no conclusion asks about a forgotten symbol", () => {
  for (const [d, s, mem] of [[1, 5, 3], [2, 5, 4], [1, 7, 10]]) {
    for (let seed = 1; seed <= 20; seed++) {
      forgetRun(d, s, mem, 150, seed, true).filter(b => b.kind === "probe").forEach(b =>
        b.ages.forEach(a => assert.ok(a < mem, `probe on a symbol aged ${a}`)));
    }
  }
});

test("without a horizon, old references still happen (the cap is what stops them)", () => {
  const ages = forgetRun(1, 7, 0, 2000, 3, false).map(b => b.ages[0]);
  assert.ok(Math.max(...ages) >= 20, "max ref age " + Math.max(...ages));
});

test("with a horizon, a held symbol is never replaced while a forgotten slot is free", () => {
  for (const [d, s, mem] of [[1, 5, 2], [1, 7, 3], [2, 5, 4], [3, 4, 2]]) {
    for (let seed = 1; seed <= 20; seed++) {
      const rnd = lcg(seed);
      const m = R.createModel(d, s, mem);
      R.fill(m, stims(R.stimulusSet("glyphs"), s, rnd), rnd);
      for (let i = 0; i < 200; i++) {
        const held = R.remembered(m);
        const plan = R.planCard(m, rnd);
        if (m.items.length - held.length >= 2) {
          assert.ok(held.indexOf(plan.target) < 0, `${d}D·${s} forget ${mem}: evicted a held symbol`);
        }
        R.apply(m, plan, R.newGlyph(m.items.map(it => it.glyph), rnd));
      }
    }
  }
});

test("with a horizon, the landing slots still spread over the whole board", () => {
  const rnd = lcg(5), s = 5;
  const m = R.createModel(1, s, 3);
  R.fill(m, stims(R.stimulusSet("glyphs"), s, rnd), rnd);
  const counts = Array(s).fill(0), n = 5000;
  for (let i = 0; i < n; i++) {
    const res = R.apply(m, R.planCard(m, rnd), R.newGlyph(m.items.map(it => it.glyph), rnd));
    counts[res.answer - 1]++;
  }
  counts.forEach(c => assert.ok(c > n / s * 0.7 && c < n / s * 1.3, "counts " + counts));
});

test("with a horizon, the landing slot is never the only one it could have been", () => {
  /* Forget after 4 on a board of 5 leaves one forgotten slot; landing only there
     would give the answer away without the card. */
  for (const [s, mem] of [[5, 4], [3, 2], [4, 3], [5, 5], [7, 6]]) {
    const rnd = lcg(11);
    const m = R.createModel(1, s, mem);
    R.fill(m, stims(R.stimulusSet("glyphs"), s, rnd), rnd);
    const counts = Array(s).fill(0);
    for (let i = 0; i < 3000; i++) {
      const res = R.apply(m, R.planCard(m, rnd), R.newGlyph(m.items.map(it => it.glyph), rnd));
      counts[res.answer - 1]++;
    }
    // Replay: how often was the answer the single forgotten slot? Bounded by a coin flip.
    const rnd2 = lcg(12), m2 = R.createModel(1, s, mem);
    R.fill(m2, stims(R.stimulusSet("glyphs"), s, rnd2), rnd2);
    let forced = 0, n = 0;
    for (let i = 0; i < 3000; i++) {
      const free = m2.items.filter(it => R.remembered(m2).indexOf(it) < 0);
      const plan = R.planCard(m2, rnd2);
      if (free.length === 1) { n++; if (plan.target === free[0]) forced++; }
      R.apply(m2, plan, R.newGlyph(m2.items.map(it => it.glyph), rnd2));
    }
    if (n > 100) assert.ok(forced / n < 0.67, `${s}/${mem}: lone free slot taken ${(forced / n * 100).toFixed(0)}%`);
  }
});

test("2D and up with a horizon: new symbols open cells the opening board never used", () => {
  for (const [d, s, mem] of [[2, 3, 2], [2, 5, 4], [3, 4, 3], [4, 3, 2]]) {
    const rnd = lcg(21);
    const m = R.createModel(d, s, mem);
    R.fill(m, stims(R.stimulusSet("glyphs"), s, rnd), rnd);
    const opening = new Set(m.items.map(it => it.ranks.join(",")));
    const seen = new Set();
    let fresh = 0;
    for (let i = 0; i < 4000; i++) {
      const res = R.apply(m, R.planCard(m, rnd), R.newGlyph(m.items.map(it => it.glyph), rnd));
      const key = res.item.ranks.join(",");
      seen.add(key);
      if (!opening.has(key)) fresh++;
    }
    assert.strictEqual(seen.size, Math.pow(s, d), `${d}D·${s}: only ${seen.size} of ${Math.pow(s, d)} cells ever used`);
    assert.ok(fresh > 4000 * 0.5, `${d}D·${s}: ${fresh} of 4000 landed off the opening cells`);
  }
});

test("2D and up with a horizon: a held symbol is never replaced while an open cell will do", () => {
  for (const [d, s, mem] of [[2, 3, 2], [2, 4, 3], [2, 5, 6], [3, 3, 4], [4, 3, 5]]) {
    for (let seed = 1; seed <= 20; seed++) {
      const rnd = lcg(seed);
      const m = R.createModel(d, s, mem);
      R.fill(m, stims(R.stimulusSet("glyphs"), s, rnd), rnd);
      for (let i = 0; i < 200; i++) {
        const before = m.items.length;
        const res = R.apply(m, R.planCard(m, rnd), R.newGlyph(m.items.map(it => it.glyph), rnd));
        assert.strictEqual(res.removed, null, `${d}D·${s} forget ${mem}: replaced a held symbol`);
        assert.ok(m.items.length <= Math.max(before + 1, mem), "board grew past the horizon");
        assertOpenBoard(m);
      }
    }
  }
});

test("2D and up with a horizon: a full board still gives two ranks to land on", () => {
  /* Forget after 12 on 2D·3: every one of the nine cells ends up held. */
  const rnd = lcg(4);
  const m = R.createModel(2, 3, 12);
  R.fill(m, stims(R.stimulusSet("glyphs"), 3, rnd), rnd);
  for (let i = 0; i < 500; i++) {
    const plan = R.planCard(m, rnd);
    assert.ok(plan.ref !== plan.target && R.remembered(m).indexOf(plan.ref) >= 0);
    R.apply(m, plan, R.newGlyph(m.items.map(it => it.glyph), rnd));
    assertOpenBoard(m);
  }
});

test("2D and up with a horizon: the answers spread evenly over the ranks", () => {
  for (const [d, s, mem] of [[2, 5, 4], [3, 4, 3]]) {
    const rnd = lcg(8);
    const m = R.createModel(d, s, mem);
    R.fill(m, stims(R.stimulusSet("glyphs"), s, rnd), rnd);
    const counts = Array(s).fill(0), n = 6000;
    for (let i = 0; i < n; i++) {
      const res = R.apply(m, R.planCard(m, rnd), R.newGlyph(m.items.map(it => it.glyph), rnd));
      counts[res.answer - 1]++;
    }
    counts.forEach(c => assert.ok(c > n / s * 0.8 && c < n / s * 1.2, `${d}D·${s} counts ` + counts));
  }
});

test("2D and up with a horizon: a relation is never claimed between symbols on one rank", () => {
  for (let seed = 1; seed <= 20; seed++) {
    const rnd = lcg(seed);
    const m = R.createModel(2, 4, 4);
    R.fill(m, stims(R.stimulusSet("glyphs"), 4, rnd), rnd);
    for (let i = 0; i < 100; i++) {
      const q = R.planRelation(m, rnd);
      if (q) {
        assert.notStrictEqual(q.claim, 0);
        assert.notStrictEqual(q.pair[1].ranks[q.axis] - q.pair[0].ranks[q.axis], 0);
      }
      R.apply(m, R.planCard(m, rnd), R.newGlyph(m.items.map(it => it.glyph), rnd));
    }
  }
});

test("2D and up without a horizon, a card still replaces a symbol in its own slot", () => {
  const rnd = lcg(3);
  const m = R.createModel(2, 4);
  R.fill(m, stims(R.stimulusSet("glyphs"), 4, rnd), rnd);
  for (let i = 0; i < 200; i++) {
    const res = R.apply(m, R.planCard(m, rnd), R.newGlyph(m.items.map(it => it.glyph), rnd));
    assert.ok(res.removed && res.gone.length === 1);
    assertPermutations(m);
  }
});

test("the opening board ages as one: none of it is forgotten before the first card", () => {
  const rnd = lcg(9);
  const m = R.createModel(1, 7, 2);
  R.fill(m, stims(R.stimulusSet("glyphs"), 7, rnd), rnd);
  assert.strictEqual(R.remembered(m).length, 7);
});

/* ---- the 3D stage (cube.js): only its geometry; the drawing is the browser's */
const C = require("../cube.js");

test("a 3D card's box counts the steps on every axis, the new symbol toward rank 1 on a negative step", () => {
  for (const h of [-3, -1, 0, 2]) for (const l of [-2, 0, 1, 4]) for (const w of [-4, -1, 0, 3]) {
    const c = C.cardCells([h, l, w, 1]);
    /* dims and cells are [longitude, height, depth]; the model's dist is [height, longitude, depth]. */
    [[1, l], [0, h], [2, w]].forEach(([i, step], a) => {
      const name = ["longitude", "height", "depth"][a];
      assert.strictEqual(c.dims[a], Math.abs(step) + 1, `${name}: ${c.dims[a]} cells for a step of ${step}`);
      assert.strictEqual(c.now[a] - c.ref[a], step, `${name}: the new symbol is ${c.now[a] - c.ref[a]} cells from the reference, not ${step}`);
      assert.ok(c.now[a] >= 0 && c.now[a] < c.dims[a] && c.ref[a] >= 0 && c.ref[a] < c.dims[a]);
    });
  }
});

test("the box is seen from above, left and front: the back is further, smaller, higher and to the right", () => {
  const dims = [3, 3, 3], dist = C.PERSPECTIVE * 3;
  const back = C.project(C.centre([1, 1, 0], dims), C.VIEW, dist);
  const front = C.project(C.centre([1, 1, 2], dims), C.VIEW, dist);
  assert.ok(back[2] < 1 && front[2] > 1, `scale at the back ${back[2]}, at the front ${front[2]}`);
  assert.ok(back[1] < front[1], "the back is not higher on the screen");
  assert.ok(back[0] > front[0], "the back is not to the right");
  /* Rank 1 on height is the top, on longitude the left. */
  assert.ok(C.project(C.centre([1, 0, 1], dims), C.VIEW, dist)[1] < C.project(C.centre([1, 2, 1], dims), C.VIEW, dist)[1]);
  assert.ok(C.project(C.centre([0, 1, 1], dims), C.VIEW, dist)[0] < C.project(C.centre([2, 1, 1], dims), C.VIEW, dist)[0]);
});

test("the camera turns a point as CSS's rotateX(pitch) rotateY(yaw) does", () => {
  const near = (a, b) => a.every((v, i) => Math.abs(v - b[i]) < 1e-9);
  /* rotateY(90deg) takes +x to −z; rotateX(90deg) takes +y to +z. */
  assert.ok(near(C.rotate([1, 0, 0], { pitch: 0, yaw: 90 }), [0, 0, -1]), C.rotate([1, 0, 0], { pitch: 0, yaw: 90 }));
  assert.ok(near(C.rotate([0, 1, 0], { pitch: 90, yaw: 0 }), [0, 0, 1]), C.rotate([0, 1, 0], { pitch: 90, yaw: 0 }));
  /* And yaw first: +x under yaw 90 then pitch 90 ends at −z turned by pitch, which is +y. */
  assert.ok(near(C.rotate([1, 0, 0], { pitch: 90, yaw: 90 }), [0, 1, 0]), C.rotate([1, 0, 0], { pitch: 90, yaw: 90 }));
});

test("a crowded board is turned until its symbols stand apart, and an uncrowded one is not turned", () => {
  const rnd = lcg(71);
  let turned = 0, kept = 0;
  for (const s of [3, 4, 5]) for (let t = 0; t < 200; t++) {
    const m = R.createModel(3, s);
    R.fill(m, stims(R.stimulusSet("glyphs"), s, rnd), rnd);
    const cells = m.items.map(it => [it.ranks[1], it.ranks[0], it.ranks[2]]);
    const dims = [s, s, s], dist = C.PERSPECTIVE * s;
    const sep = v => {
      const p = cells.map(c => C.project(C.centre(c, dims), v, dist));
      let min = Infinity;
      for (let i = 0; i < p.length; i++) for (let j = i + 1; j < p.length; j++) min = Math.min(min, Math.hypot(p[i][0] - p[j][0], p[i][1] - p[j][1]));
      return min;
    };
    const b = C.boardView(cells, dims);
    if (sep(C.VIEW) >= C.APART) {
      assert.deepStrictEqual(b.view, C.VIEW, `a board already apart (${sep(C.VIEW).toFixed(2)}) was turned`);
      kept++;
    } else {
      turned++;
      assert.ok(b.sep > sep(C.VIEW), "turning made a crowded board no better");
      assert.ok(b.sep >= 0.5, `${s}-board left ${b.sep.toFixed(2)} cells apart`);
    }
    assert.ok(Math.abs(b.view.yaw - C.VIEW.yaw) <= 12 && Math.abs(b.view.pitch - C.VIEW.pitch) <= 8, "turned out of sight of the usual view");
  }
  assert.ok(turned > 30 && kept > 30, `turned ${turned}, kept ${kept}`);
});

if (failed) { console.log(`\n${failed} failed`); process.exit(1); }
console.log("\nall passed");
