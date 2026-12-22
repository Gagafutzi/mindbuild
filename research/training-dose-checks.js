"use strict";
/*
 * The numbers in research/training-dose.md that are worked out rather than
 * quoted from a source. The trainers' own constants are read from their
 * source, so a changed default changes the result here.
 *
 *   node research/training-dose-checks.js
 *   node research/training-dose-checks.js history.csv    and your own pace
 *
 * The second reads Syllogimous's own history export and shows whether short
 * items really give you more joining a minute. What the app serves (modes, premises, formats) is measured separately, by
 * apps/syllogimous/progression/dose.ts, because that needs the app compiled.
 */
const fs = require("fs");
const path = require("path");

const read = f => fs.readFileSync(path.join(__dirname, "..", f), "utf8");
const constant = (src, name) => {
  const m = src.match(new RegExp("\\b" + name + ":\\s*([0-9.]+)"));
  if (!m) throw new Error("constant not found: " + name);
  return +m[1];
};

let failed = 0;
function claim(text, ok, detail) {
  if (!ok) failed++;
  console.log((ok ? "ok    " : "FAIL  ") + text + (detail ? "  (" + detail + ")" : ""));
}
const table = rows => rows.forEach(r => console.log("      " + r.map((c, i) => String(c).padEnd(i ? 11 : 30)).join("")));
const pct = x => Math.round(100 * x) + "%";
/* mulberry32. A plain congruential generator feeding Box-Muller gave tails thin
   enough to misstate the power below by three points. */
const generator = seed => () => {
  seed = (seed + 0x6D2B79F5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const H = p => (p <= 0 || p >= 1 ? 0 : -p * Math.log2(p) - (1 - p) * Math.log2(1 - p));

const SYL = "apps/syllogimous/src/app/syllogimous/";
const cal = read(SYL + "utils/calibration.utils.ts");
const abl = read(SYL + "utils/ability.utils.ts");
const prog = read(SYL + "services/progression.service.ts");
const rnb = read("apps/rnb/js/state.js");

const BASE = constant(cal, "baseSeconds");
const READ = constant(cal, "readSecondsPerPremise");
const SOLVE = constant(cal, "solveSecondsPerLevel");
const SLOPE = constant(abl, "slope");
const LAPSE = constant(abl, "lapseRate");
const TARGET = constant(prog, "targetAccuracy");
const RNB_SLOW = constant(rnb, "startInterval") / 1000;
const RNB_FAST = constant(rnb, "targetInterval") / 1000;

/* ── 1. Does a shorter item buy more joining per minute? ──
 * A plain chain of n premises has n - 1 joins: the first premise joins nothing. */
console.log("\n1. Joins per minute by length, on Syllogimous's own time model");
{
  const seconds = (n, a = 1) => BASE + READ * n + SOLVE * Math.pow(n, a);
  const rate = (n, a) => (60 * (n - 1)) / seconds(n, a);
  const lengths = [2, 3, 4, 5, 6, 8, 10];
  table([["premises", ...lengths], ["seconds per item", ...lengths.map(n => seconds(n).toFixed(0))],
    ["joins per minute", ...lengths.map(n => rate(n).toFixed(1))]]);
  claim("a shorter chain gives fewer joins per minute, not more",
    lengths.every((n, i) => !i || rate(n) > rate(lengths[i - 1])), `${rate(2).toFixed(1)} at two premises, ${rate(5).toFixed(1)} at five`);
  let a = 1; while (rate(3, a) < rate(6, a)) a += 0.01;
  claim("that reverses only if solving time grows much faster than length", a > 1.4,
    `three premises match six once solving time grows as n^${a.toFixed(2)}`);
}

/* ── 2. What does an answer say about which step went wrong? ──
 * An item is k steps, each right with chance q; it is solved when all are, and
 * otherwise guessed right with chance g. "Located" information is the sum over
 * steps of the mutual information between that step and the feedback. */
const stepFor = (k, g, target) => Math.pow((target - g) / (1 - g), 1 / k);
const right = (k, q, g) => Math.pow(q, k) + (1 - Math.pow(q, k)) * g;
function locatedBits(k, q, g) {
  const p = right(k, q, g), pr = right(k - 1, q, g);
  return k * (H(p) - q * H(k === 1 ? 1 : pr) - (1 - q) * H(g));
}
console.log("\n2. Information about each step, per item, everything served at " + pct(TARGET) + " right");
{
  const ks = [1, 2, 3, 4, 6];
  const forms = [["true/false, verdict only", 1 / 2], ["four choices, verdict only", 1 / 4], ["constructed (3 slots), verdict", 1 / 27]];
  const rows = [["joins in the item", ...ks]];
  forms.forEach(([name, g]) => rows.push([name, ...ks.map(k => locatedBits(k, stepFor(k, g, TARGET), g).toFixed(2))]));
  /* A wrong answer opens a derivation. Read against your own steps it settles
     all of them, but a lucky right answer still opens nothing. */
  const withDerivation = (k, q, g) => { const p = right(k, q, g);
    return k * (H(q) - p * H(q * (k === 1 ? 1 : right(k - 1, q, g)) / p)); };
  rows.push(["  + derivation read on errors", ...ks.map(k => withDerivation(k, stepFor(k, 0.5, TARGET), 0.5).toFixed(2))]);
  rows.push(["true/false, every step marked", ...ks.map(k => (k * H(stepFor(k, 0.5, TARGET))).toFixed(2))]);
  table(rows);

  /* Per item flatters the long one, which takes longer. k joins are k + 1
     premises; reading the explanation or marking the steps is not timed. */
  const perMinute = (k, bits) => (60 * bits) / (BASE + (READ + SOLVE) * (k + 1));
  const kinds = [["true/false, verdict only", k => locatedBits(k, stepFor(k, 0.5, TARGET), 0.5)],
    ["constructed (3 slots), verdict", k => locatedBits(k, stepFor(k, 1 / 27, TARGET), 1 / 27)],
    ["true/false + derivation read", k => withDerivation(k, stepFor(k, 0.5, TARGET), 0.5)],
    ["true/false, every step marked", k => k * H(stepFor(k, 0.5, TARGET))]];
  console.log("\n   The same per minute, on the app's time model");
  table([["joins in the item", ...ks], ...kinds.map(([name, f]) => [name, ...ks.map(k => perMinute(k, f(k)).toFixed(2))])]);
  const ratio = f => perMinute(1, f(1)) / perMinute(4, f(4));
  claim("on a verdict alone, a one-join item tells more a minute than a four-join one", ratio(kinds[0][1]) > 3,
    `${ratio(kinds[0][1]).toFixed(1)} times as much; constructed ${ratio(kinds[1][1]).toFixed(1)} times`);
  claim("with every step marked the two are level, and the long one gives twice the joins", Math.abs(ratio(kinds[3][1]) - 1) < 0.1,
    `${perMinute(1, kinds[3][1](1)).toFixed(1)} against ${perMinute(4, kinds[3][1](4)).toFixed(1)} bits a minute`);

  // Enumerate every pattern of right and wrong steps, as a check on the formula.
  const brute = (k, q, g) => {
    let bits = 0; const p = right(k, q, g);
    for (let i = 0; i < k; i++) {
      const joint = { "1,1": 0, "1,0": 0, "0,1": 0, "0,0": 0 };
      for (let m = 0; m < 1 << k; m++) {
        let w = 1; for (let j = 0; j < k; j++) w *= m >> j & 1 ? q : 1 - q;
        const win = m === (1 << k) - 1 ? 1 : g, s = m >> i & 1;
        joint[s + ",1"] += w * win; joint[s + ",0"] += w * (1 - win);
      }
      for (const [key, v] of Object.entries(joint)) {
        const [s, f] = key.split(",").map(Number);
        if (v > 0) bits += v * Math.log2(v / ((s ? q : 1 - q) * (f ? p : 1 - p)));
      }
    }
    return bits;
  };
  claim("the formula agrees with enumerating every pattern of steps",
    [[1, .6, .5], [3, .84, .5], [4, .9, .25], [6, .95, 1 / 27]].every(([k, q, g]) => Math.abs(brute(k, q, g) - locatedBits(k, q, g)) < 1e-9));
  const lucky = g => ((1 - (TARGET - g) / (1 - g)) * g) / TARGET;
  claim("on true/false at the target, a quarter of right answers are lucky", Math.abs(lucky(0.5) - 0.25) < 1e-9,
    `${pct(lucky(0.5))}; four choices ${pct(lucky(0.25))}; constructed ${pct(lucky(1 / 27))}`);
  const q4 = stepFor(4, 0.5, TARGET);
  claim("marking every step of a four-join item says about ten times what its verdict does",
    4 * H(q4) / locatedBits(4, q4, 0.5) > 9, (4 * H(q4) / locatedBits(4, q4, 0.5)).toFixed(1) + " times");
  claim("but only two to three times what the derivation gives a player who checks every step against it",
    4 * H(q4) / withDerivation(4, q4, 0.5) > 2 && 4 * H(q4) / withDerivation(4, q4, 0.5) < 3, (4 * H(q4) / withDerivation(4, q4, 0.5)).toFixed(1) + " times");
  claim("a constructed answer says about three times what true/false does at four joins",
    locatedBits(4, stepFor(4, 1 / 27, TARGET), 1 / 27) / locatedBits(4, q4, 0.5) > 2.5,
    (locatedBits(4, stepFor(4, 1 / 27, TARGET), 1 / 27) / locatedBits(4, q4, 0.5)).toFixed(1) + " times");

  /* Relational N-Back: three axes a trial, each marked, about 80% of trials
     wholly right (the ladder's own note on its 0.70 chance-corrected target). */
  const axis = Math.pow(0.8, 1 / 3), perTrial = 3 * H(axis);
  const rnbRate = [60 / RNB_SLOW, 60 / RNB_FAST].map(n => n * perTrial);
  // Syllogimous: three joins (dose.ts, level 8), true/false, one question, at its most
  // generous: a real account's 37 s median an item, and every derivation read step by step.
  const sylRate = [locatedBits, withDerivation].map(f => (60 / 37) * f(3, stepFor(3, 0.5, TARGET), 0.5));
  claim("Relational N-Back returns about ten times more located correction a minute, at the least",
    rnbRate[0] / sylRate[1] > 9, `${rnbRate.map(x => x.toFixed(0)).join("-")} bits against ${sylRate.map(x => x.toFixed(1)).join("-")}`);
}

/* ── 2b. Missing one question of a set ──
 * The explanation opens on the last question's verdict, and in most modes is one
 * derivation for the whole set. dose.ts measures how much of the set it names. */
console.log("\n   When one question of a set is missed, is it explained?");
{
  const P = 0.82; // served success at level 8, dose.ts
  const opens = m => (1 + (m - 1) * (1 - P)) / m;
  claim("in a set, most misses before the last question open no explanation", 1 - P < 0.5,
    `it opens after ${pct(opens(2))} of misses in a pair and ${pct(opens(3))} in a three, before asking whether it covers them`);
}

/* ── 3. What a flat target does to short and long items ── */
console.log("\n3. One target for every length sets a different difficulty for every step");
{
  const ks = [1, 2, 3, 4, 6, 8], STEP = 0.85;
  table([["joins in the item", ...ks],
    [`step success at a flat ${pct(TARGET)}`, ...ks.map(k => pct(stepFor(k, 0.5, TARGET)))],
    [`item target, step at ${pct(STEP)}, t/f`, ...ks.map(k => pct(right(k, STEP, 0.5)))],
    ["  the same, constructed", ...ks.map(k => pct(right(k, STEP, 1 / 27)))]]);
  claim("at a flat target a one-join item's step is far harder than a six-join item's",
    stepFor(6, 0.5, TARGET) - stepFor(1, 0.5, TARGET) > 0.3, `${pct(stepFor(1, 0.5, TARGET))} against ${pct(stepFor(6, 0.5, TARGET))}`);
}

/* ── 4. How often one structure comes round ── */
console.log("\n4. Items a week on any one structure, twenty minutes a day");
{
  const TICKETS = 22; // draw tickets at level 8, measured by progression/dose.ts
  const perWeek = s => (20 * 7 * 60) / s / TICKETS;
  claim("a level-8 player meets each structure only a handful of times a week",
    perWeek(37) < 12, `${perWeek(61).toFixed(0)} to ${perWeek(37).toFixed(0)} items, at 61 and 37 seconds an item`);
}

/* ── 5. Could one person tell two regimes apart? ──
 * Structures, not weeks, are assigned to a regime, in matched pairs, and each is
 * measured before and after on fixed items. Growth differs between structures
 * by 0.8 of a level whatever the regime does. */
console.log("\n5. The smallest difference between two regimes that would show (80% power, two-sided 5%)");
{
  const phi = z => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI);
  const Phi = z => { const t = 1 / (1 + 0.2316419 * Math.abs(z));
    const u = phi(z) * t * (0.319381530 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
    return z >= 0 ? 1 - u : u; };
  const bestInfo = g => { let best = 0;
    for (let z = -3; z <= 3; z += 0.01) { const p = g + (1 - g - LAPSE) * Phi(z), d = (1 - g - LAPSE) * phi(z) / SLOPE; best = Math.max(best, d * d / (p * (1 - p))); }
    return best; };
  const HET = 0.8;
  // t quantiles at 97.5% and 80% for this many pairs; the normal's 2.8 is too kind to twelve.
  const NEED = { 8: 2.365 + 0.896, 12: 2.201 + 0.876, 120: 1.980 + 0.845 };
  const detectable = (pairs, items, g, people = 1) =>
    NEED[pairs * people] * Math.sqrt((2 * HET * HET + 4 / (items * bestInfo(g))) / (pairs * people));
  table([["pairs of structures x items", "true/false", "constructed"],
    ...[[8, 20], [12, 20], [12, 40]].map(([p, n]) => [`${p} x ${n}, one person`, detectable(p, n, 0.5).toFixed(1), detectable(p, n, 1 / 27).toFixed(1)]),
    ["12 x 20, ten people", detectable(12, 20, 0.5, 10).toFixed(1), detectable(12, 20, 1 / 27, 10).toFixed(1)]]);
  claim("one person can detect only a large difference, over a level", detectable(12, 40, 1 / 27) > 0.9);

  // Simulate the same test, to check the formula rather than trust it.
  const rnd = generator(42);
  const gauss = () => Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(2 * Math.PI * rnd());
  const pairs = 12, items = 20, g = 1 / 27, delta = detectable(pairs, items, g), se = Math.sqrt(1 / (items * bestInfo(g)));
  let hits = 0; const RUNS = 20000;
  for (let r = 0; r < RUNS; r++) {
    const d = Array.from({ length: pairs }, () => delta + HET * (gauss() - gauss()) + se * (gauss() + gauss() + gauss() + gauss()));
    const m = d.reduce((x, y) => x + y, 0) / pairs, sd = Math.sqrt(d.reduce((x, y) => x + (y - m) ** 2, 0) / (pairs - 1));
    if (Math.abs(m / (sd / Math.sqrt(pairs))) > 2.201) hits++; // t, 11 df
  }
  claim("a simulated run of that test finds it about as often as the formula says", hits / RUNS > 0.77 && hits / RUNS < 0.83, pct(hits / RUNS));
}

/* ── 6. The bets ──
 * Judgements, not measurements: how likely each cause is to be what most limits
 * carry-over, and how likely each change is to help if it is. 0.5 means the
 * change makes no difference under that cause. Edit them and run again. */
console.log("\n6. Chance that each change beats today's version, minute for minute");
{
  const causes = { located: 0.25, spare: 0.25, variety: 0.20, demand: 0.08, count: 0.12, durable: 0.10 };
  const names = Object.keys(causes);
  const changes = {
    "S  shorter items, same format":   [0.70, 0.75, 0.45, 0.15, 0.30, 0.30],
    "S  shorter, answers constructed": [0.80, 0.75, 0.45, 0.15, 0.30, 0.35],
    "S  explain the question missed":  [0.80, 0.55, 0.50, 0.50, 0.50, 0.55],
    "S  ask which step failed":        [0.80, 0.60, 0.50, 0.50, 0.40, 0.55],
    "S  several questions per set":    [0.75, 0.55, 0.45, 0.50, 0.70, 0.55],
    "S  target set per step, spread":  [0.60, 0.70, 0.55, 0.45, 0.55, 0.50],
    "S  few structures, short runs":   [0.60, 0.70, 0.60, 0.50, 0.55, 0.45],
    "S  those five together":          [0.88, 0.80, 0.70, 0.45, 0.65, 0.52],
    "S  harder items":                 [0.30, 0.20, 0.45, 0.85, 0.40, 0.65],
    "R  vary the relation first":      [0.50, 0.50, 0.75, 0.60, 0.45, 0.60],
    "R  raise the pace first (now)":   [0.50, 0.30, 0.40, 0.65, 0.65, 0.50],
    "RS N-back drills today's relation": [0.50, 0.55, 0.60, 0.50, 0.60, 0.50],
  };
  claim("the credences add up to one", Math.abs(names.reduce((t, n) => t + causes[n], 0) - 1) < 1e-9);
  // Credences are themselves uncertain: redraw them around these, worth ten observations.
  const rnd = generator(7);
  const gamma = a => { // Marsaglia and Tsang, with the usual lift below one
    if (a < 1) return gamma(a + 1) * Math.pow(1 - rnd(), 1 / a);
    const d = a - 1 / 3, c = 1 / Math.sqrt(9 * d);
    for (;;) { const x = Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(2 * Math.PI * rnd()), v = (1 + c * x) ** 3;
      if (v > 0 && Math.log(1 - rnd()) < 0.5 * x * x + d - d * v + d * Math.log(v)) return d * v; } };
  const draws = Array.from({ length: 4000 }, () => { const g = names.map(n => gamma(causes[n] * 10)), t = g.reduce((x, y) => x + y, 0); return g.map(x => x / t); });
  const rows = [["change", "chance", "range", "worst cause"]];
  const totals = {};
  for (const [name, p] of Object.entries(changes)) {
    const total = p.reduce((t, x, i) => t + x * causes[names[i]], 0);
    const sims = draws.map(w => w.reduce((t, x, i) => t + x * p[i], 0)).sort((x, y) => x - y);
    totals[name] = total;
    const worst = p.indexOf(Math.min(...p));
    rows.push([name, total.toFixed(2), sims[200].toFixed(2) + "-" + sims[3800].toFixed(2), `${names[worst]} ${p[worst].toFixed(2)}`]);
  }
  rows.forEach(r => console.log("      " + r.map((c, i) => String(c).padEnd(i ? 12 : 36)).join("")));
  const five = ["explain the question", "ask which step", "several questions", "target set", "few structures"]
    .map(t => totals[Object.keys(totals).find(n => n.includes(t))]);
  claim("the five best single changes cannot be told apart, so cost decides between them",
    Math.max(...five) - Math.min(...five) < 0.03, five.map(x => x.toFixed(2)).join(", "));
  claim("shorter items alone are close to a coin toss", Math.abs(totals["S  shorter items, same format"] - 0.5) < 0.06);
}

/* ── 7. Your own pace ──
 * From Syllogimous's history export. Lengths are compared inside each mode, so
 * a mode that is both short and quick cannot pass for shortness being quick.
 * Medians, because one phone call is worth a hundred items. */
if (process.argv[2]) {
  const [head, ...lines] = fs.readFileSync(process.argv[2], "utf8").trim().split(/\r?\n/).map(l => l.split(","));
  const at = name => { const i = head.indexOf(name); if (i < 0) throw new Error("not a Syllogimous history export: no column " + name); return i; };
  const [type, prem, secs, result] = ["Type", "Number of Premises", "Time Taken (seconds)", "Result"].map(at);
  const byMode = new Map();
  for (const l of lines) {
    const n = +l[prem], t = +l[secs];
    if (!(n >= 2) || !(t > 0) || l[result] === "Timeout") continue;
    const m = byMode.get(l[type]) || byMode.set(l[type], new Map()).get(l[type]);
    (m.get(n) || m.set(n, []).get(n)).push(t);
  }
  const median = a => { const b = [...a].sort((x, y) => x - y), h = b.length >> 1; return b.length % 2 ? b[h] : (b[h - 1] + b[h]) / 2; };
  const MIN = 8;
  let shorter = 0, longer = 0;
  console.log("\n7. Your joins per minute, shortest and longest length of each mode with " + MIN + " answers or more");
  const rows = [["mode", "premises", "seconds", "joins/min"]];
  for (const [mode, lengths] of byMode) {
    const kept = [...lengths].filter(([, a]) => a.length >= MIN).sort((a, b) => a[0] - b[0]);
    if (kept.length < 2) continue;
    const ends = [kept[0], kept[kept.length - 1]], rate = ends.map(([n, a]) => (60 * (n - 1)) / median(a));
    rate[0] > rate[1] ? shorter++ : longer++;
    rows.push([mode, ends.map(e => e[0]).join(" / "), ends.map(e => median(e[1]).toFixed(0)).join(" / "), rate.map(r => r.toFixed(1)).join(" / ")]);
  }
  table(rows);
  console.log(shorter + longer
    ? `      short items gave more joining a minute in ${shorter} of ${shorter + longer} modes`
    : `      no mode has two lengths with ${MIN} answers each yet`);
}

console.log(failed ? `\n${failed} failed` : "\nall checks passed");
process.exit(failed ? 1 : 0);
