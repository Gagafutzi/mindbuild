"use strict";

/*
 * The prospective-memory layer (shared/prospective.js), run under node over the
 * file the browser loads.
 *
 *   node test/prospective.test.js
 */

const assert = require("assert");
const PM = require("../shared/prospective.js");

let passed = 0, failed = 0;
function test(name, fn) {
  try { fn(); passed++; console.log("  ok   " + name); }
  catch (e) { failed++; console.log("  FAIL " + name + "\n       " + (e && e.message || e)); }
}

/* Seeded, so a failure is the same failure every run. */
function seeded(seed) {
  let s = seed >>> 0 || 1;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
const fmt = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

/* A layer, run until it gives its first instruction. */
function first(cfg, opts) {
  const pm = PM.create(Object.assign({ on: true }, cfg), Object.assign({ random: seeded(7), label: c => c.slice(3) }, opts));
  for (let t = 0; t < 600000; t += 100) { const it = pm.update(t); if (it) return { pm, it, t }; }
  throw new Error("no instruction in ten minutes");
}
const countdown = (min) => ({ clock: { down: true, totalMs: min * 60000, format: fmt } });

test("settings out of range are brought into it, and unknown ones take the default", () => {
  const c = PM.clean({ windowS: 40, maxPending: 0, keys: 2.6, cues: "nonsense", clock: "maybe", showS: "x" });
  assert.strictEqual(c.windowS, 10);
  assert.strictEqual(c.maxPending, 1);
  assert.strictEqual(c.keys, 3);
  assert.strictEqual(c.cues, "both");
  assert.strictEqual(c.clock, "shown");
  assert.strictEqual(c.showS, PM.DEFAULTS.showS);
});

test("an app's own keys are never asked for", () => {
  const pool = PM.pool(["KeyW", "KeyA", "KeyS", "KeyD", "KeyP"]);
  assert.strictEqual(pool.length, 21);
  assert.ok(!pool.includes("KeyW") && !pool.includes("KeyP") && pool.includes("KeyQ"));
  const pm = PM.create({ on: true, maxPending: 5, keys: 4, horizonS: 600 }, Object.assign({ random: seeded(3), pool }, countdown(60)));
  for (let t = 0; t < 3600000; t += 500) pm.update(t);
  const used = new Set(pm._list.flatMap(i => i.keys));
  assert.ok(used.size > 10, `only ${used.size} keys used`);
  for (const k of ["KeyW", "KeyA", "KeyS", "KeyD", "KeyP"]) assert.ok(!used.has(k), `${k} was asked for`);
});

test("a clock instruction names the reading on the clock, and its moment is when the clock first shows it", () => {
  const { it } = first({ cues: "clock" }, countdown(10));
  assert.strictEqual(it.kind, "clock");
  const m = /^Press ([A-Z]) at (\d+):(\d\d)$/.exec(it.text);
  assert.ok(m, `instruction reads "${it.text}"`);
  const shown = +m[2] * 60 + +m[3];
  assert.strictEqual(shown, it.reading);
  /* The countdown shows 600 − ⌊t/1000⌋; it turns to `shown` at this moment. */
  assert.strictEqual(it.target, (600 - shown) * 1000);
  assert.strictEqual(600 - Math.floor(it.target / 1000), shown);
  assert.strictEqual(600 - Math.floor((it.target - 1) / 1000), shown + 1, "the clock showed it a moment early");
});

test("on a clock counting up, the moment is when it first shows the reading", () => {
  const { it } = first({ cues: "clock" }, { clock: { down: false, totalMs: null, format: fmt } });
  assert.strictEqual(it.target, it.reading * 1000);
});

test("a press inside a symmetric window is a hit, and how early it was is kept", () => {
  const { pm, it } = first({ cues: "clock", windowS: 3, symmetric: true }, countdown(10));
  assert.strictEqual(pm.press(it.keys[0], it.target - 2500), "hit");
  assert.strictEqual(it.status, "hit");
  assert.strictEqual(it.offsetMs, -2500);
});

test("just before a symmetric window is early, and the instruction stays to be done", () => {
  const { pm, it } = first({ cues: "clock", windowS: 3, symmetric: true }, countdown(10));
  assert.strictEqual(pm.press(it.keys[0], it.target - 3100), "early");
  assert.strictEqual(it.status, "pending");
  assert.strictEqual(pm.press(it.keys[0], it.target + 200), "hit");
  const s = pm.summary();
  assert.strictEqual(s.hits, 1);
  assert.strictEqual(s.early, 1);
});

test("without the symmetric range the window opens at the moment, not before", () => {
  const { pm, it } = first({ cues: "clock", windowS: 3, symmetric: false }, countdown(10));
  assert.strictEqual(it.start, it.target);
  assert.strictEqual(pm.press(it.keys[0], it.target - 500), "early");
  assert.strictEqual(pm.press(it.keys[0], it.target + 2900), "hit");
});

test("a window that closes unanswered is a miss, and the key pressed after it is late", () => {
  const { pm, it } = first({ cues: "clock", windowS: 2 }, countdown(10));
  pm.update(it.end + 1);
  assert.strictEqual(it.status, "miss");
  assert.strictEqual(pm.press(it.keys[0], it.end + 4000), "late");
  const s = pm.summary();
  assert.deepStrictEqual([s.given, s.hits, s.misses, s.late], [1, 0, 1, 1]);
});

test("a press after the window but before the next tick is still a miss, not a hit or a stray", () => {
  const { pm, it } = first({ cues: "clock", windowS: 2 }, countdown(10));
  assert.strictEqual(pm.press(it.keys[0], it.end + 300), "late");
  assert.strictEqual(it.status, "miss");
});

test("a delay instruction comes due that many whole seconds after it appears", () => {
  const { it, t } = first({ cues: "delay" }, countdown(10));
  const m = /^Press ([A-Z]) in (\d+) s$/.exec(it.text);
  assert.ok(m, `instruction reads "${it.text}"`);
  assert.strictEqual(it.target, t + +m[2] * 1000);
});

test("no window opens while its instruction is still on screen", () => {
  const pm = PM.create({ on: true, cues: "both", showS: 10, windowS: 10, horizonS: 15 }, Object.assign({ random: seeded(11) }, countdown(30)));
  for (let t = 0; t < 1800000; t += 250) pm.update(t);
  assert.ok(pm._list.length > 20);
  for (const i of pm._list) assert.ok(i.start > i.hideAt, `${i.text}: window opens at ${i.start}, still shown until ${i.hideAt}`);
});

test("a digit instruction comes due on the next time that digit is heard after it has gone", () => {
  const { pm, it } = first({ cues: "digit", showS: 3 }, Object.assign({ digits: [1, 9] }, countdown(10)));
  assert.strictEqual(it.kind, "digit");
  assert.ok(new RegExp(`^The next ${it.digit} you hear: press [A-Z]$`).test(it.text), it.text);
  const other = it.digit === 9 ? 1 : it.digit + 1;
  pm.stimulus(it.digit, it.shownAt + 1000);          // still on screen
  assert.strictEqual(it.target, null, "the digit heard while the instruction showed opened the window");
  pm.stimulus(other, it.hideAt + 500);
  assert.strictEqual(it.target, null, "another digit opened the window");
  pm.stimulus(it.digit, it.hideAt + 2000);
  assert.strictEqual(it.target, it.hideAt + 2000);
  assert.strictEqual(pm.press(it.keys[0], it.hideAt + 3000), "hit");
  assert.strictEqual(it.offsetMs, 1000);
});

test("a number that never comes round lets its instruction lapse, uncounted, after the longest wait", () => {
  const { pm, it } = first({ cues: "digit", horizonS: 30 }, Object.assign({ digits: [1, 9] }, countdown(10)));
  pm.update(it.hideAt + 29000);
  assert.strictEqual(it.status, "pending");
  pm.update(it.hideAt + 30100);
  assert.strictEqual(it.status, "lapsed");
  const s = pm.summary();
  assert.deepStrictEqual([s.given, s.misses, s.lapsed], [0, 0, 1]);
});

test("without the task's digits there are no digit instructions", () => {
  const pm = PM.create({ on: true, cues: "digit" }, Object.assign({ random: seeded(5) }, countdown(10)));
  assert.deepStrictEqual(pm.kinds, ["delay"]);
});

test("a sequence is pressed in order: out of order is wrong, in order is one hit timed from its first key", () => {
  const { pm, it } = first({ cues: "delay", keys: 3, windowS: 5 }, countdown(10));
  assert.strictEqual(it.keys.length, 3);
  assert.strictEqual(new Set(it.keys).size, 3, "a key repeated within one instruction");
  assert.ok(/^Press [A-Z], [A-Z] then [A-Z] in \d+ s$/.test(it.text), it.text);
  const T = it.target;
  assert.strictEqual(pm.press(it.keys[1], T - 400), "wrong");
  assert.strictEqual(pm.press(it.keys[0], T - 300), "progress");
  assert.strictEqual(pm.press(it.keys[1], T), "progress");
  assert.strictEqual(pm.press(it.keys[2], T + 900), "hit");
  assert.strictEqual(it.offsetMs, -300);
  assert.strictEqual(pm.summary().wrong, 1);
});

test("never more instructions held than allowed, and never two held on one key", () => {
  for (const maxPending of [1, 2, 4]) {
    const pm = PM.create({ on: true, cues: "all", maxPending, keys: 2, horizonS: 300 },
      Object.assign({ random: seeded(maxPending), digits: [1, 9] }, countdown(180)));
    let most = 0;
    for (let t = 0; t < 10800000; t += 200) {
      pm.update(t);
      if (t % 1000 === 0) pm.stimulus(1 + (t / 1000) % 9, t);
      const held = pm._list.filter(i => i.status === "pending");
      most = Math.max(most, held.length);
      const keys = held.flatMap(i => i.keys);
      assert.strictEqual(new Set(keys).size, keys.length, `two held instructions share a key at ${t} ms`);
    }
    assert.ok(most <= maxPending, `${most} held with a limit of ${maxPending}`);
    assert.strictEqual(most, maxPending, `the limit of ${maxPending} was never reached`);
  }
});

test("nothing is given that could not come due before the session ends", () => {
  let given = 0;
  for (let seed = 1; seed <= 40; seed++) {
    const pm = PM.create({ on: true, cues: "both", windowS: 3, horizonS: 120 }, Object.assign({ random: seeded(seed) }, countdown(2)));
    for (let t = 0; t < 120000; t += 100) pm.update(t);
    given += pm._list.length;
    for (const i of pm._list) assert.ok(i.end <= 120000 - 1000, `${i.text} closes at ${i.end}, after the session`);
  }
  assert.ok(given >= 80, `${given} given`);
});

test("an instruction the session ended on is cut, not missed", () => {
  const { pm, it } = first({ cues: "delay" }, countdown(10));
  pm.finish(it.start + 100);
  assert.strictEqual(it.status, "cut");
  const s = pm.summary();
  assert.deepStrictEqual([s.given, s.misses, s.cut], [0, 0, 1]);
  assert.strictEqual(s.hitRate, null);
});

test("a letter that answers nothing is a stray press, and is counted", () => {
  const pm = PM.create({ on: true }, Object.assign({ random: seeded(1) }, countdown(10)));
  assert.strictEqual(pm.press("KeyZ", 500), "stray");
  assert.strictEqual(pm.summary().stray, 1);
  assert.deepStrictEqual(pm.log().presses, [[500, "Z", "stray"]]);
});

test("the summary counts by kind, and the log keeps what each instruction was", () => {
  const pm = PM.create({ on: true, cues: "all", maxPending: 1 }, Object.assign({ random: seeded(21), digits: [1, 3], label: c => c.slice(3) }, countdown(30)));
  for (let t = 0; t < 1800000; t += 100) {
    pm.update(t);
    if (t % 1500 === 0) pm.stimulus(1 + (t / 1500) % 3, t);
    for (const i of pm._list) if (i.status === "pending" && i.target !== null && t >= i.target && i.id % 2) pm.press(i.keys[0], t);
  }
  pm.finish(1800000);
  const s = pm.summary(), log = pm.log();
  assert.ok(s.given > 20, `${s.given} given`);
  for (const k of ["clock", "delay", "digit"]) assert.ok(s.byKind[k].given > 0, `no ${k} instructions`);
  assert.strictEqual(Object.values(s.byKind).reduce((a, b) => a + b.hits, 0), s.hits);
  assert.ok(s.hits > 0 && s.misses > 0);
  assert.strictEqual(log.instructions.length, pm._list.length);
  assert.ok(log.instructions.every(i => /^[A-Z]$/.test(i.keys)));
  assert.strictEqual(s.meanAbsOffsetMs, 0, "presses were made on the moment");
});

test("the paced task's accuracy is split by whether an instruction was being held", () => {
  const c = PM.cost([{ ok: true, held: 1 }, { ok: false, held: 2 }, { ok: true, held: 0 }, { ok: true, held: 0 }]);
  assert.deepStrictEqual(c, { held: { n: 2, acc: 0.5 }, free: { n: 2, acc: 1 } });
});

test("a key is named as the keyboard in use names it", () => {
  assert.strictEqual(PM.label("KeyQ"), "Q");
});

console.log(`\n${passed}/${passed + failed} passed`);
if (failed) process.exit(1);
