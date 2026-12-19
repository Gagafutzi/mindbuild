"use strict";

/*
 * Tests for the shell, run under node over the very file the browser loads —
 * the archive's convention, and for its reason: a suite that runs against a
 * transpiled copy is a suite about a copy.
 *
 *   node test/run.js
 *
 * What is tested is the meter, because the meter is the whole promise. The
 * shell's claim is that seven trainers can be counted without any of them
 * knowing this page exists; if the count is wrong the gate locks a machine over
 * a number nobody can defend.
 */

const assert = require("assert");
const path = require("path");
const { readFileSync } = require("fs");

/* `today.js` reads a global `localStorage` and calls the global `readFile` that
   `adapters.js` defines. Under node both have to be put where it will look —
   which is the same wiring the browser does with two script tags. */
const store = {};
global.localStorage = {
  get length() { return Object.keys(store).length; },
  key(i) { return Object.keys(store)[i]; },
  getItem(k) { return Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null; },
  setItem(k, v) { store[k] = String(v); },
  removeItem(k) { delete store[k]; },
};
global.readFile = require("../apps/archive/js/adapters.js").readFile;

const Today = require("../shell/js/today.js");

function reset() { for (const k of Object.keys(store)) delete store[k]; }

/* Fixed days rather than "now": a suite that passes only between 00:00 and
   23:00 UTC is a suite that fails on someone else's afternoon. */
const DAY = "2026-09-10";
const at = (h, m) => Date.parse(`${DAY}T${String(h).padStart(2, "0")}:${String(m || 0).padStart(2, "0")}:00Z`);

let passed = 0;
const cases = [];
const test = (name, fn) => cases.push([name, fn]);

/* ------------------------------------------------------------------ *
 * Fixtures — each in the shape its own trainer writes                 *
 * ------------------------------------------------------------------ */

function precision(sessions) {
  store["nback-performance"] = JSON.stringify(sessions.map((s) => ({
    date: new Date(s.at).toISOString(),
    duration: s.minutes * 60 * 1000,
    settings: { nLevel: 2 },
    totalMatches: 10,
    hits: 8,
    falseAlarms: 1,
  })));
}

function rotation(sessions) {
  store["spatial-rotation.progress.v1"] = JSON.stringify({
    history: sessions.map((s) => ({
      ts: s.at,
      seconds: s.minutes * 60,
      attempts: 20,
      accuracy: 0.8,
      mode: "molecule",
    })),
  });
}

/* ------------------------------------------------------------------ *
 * The count                                                           *
 * ------------------------------------------------------------------ */

test("an empty browser is an empty day, not an error", () => {
  reset();
  assert.deepStrictEqual(Today.minutesOn(DAY), {});
  assert.strictEqual(Today.totalMinutes(DAY), 0);
});

test("a trainer's own storage becomes that day's minutes", () => {
  reset();
  precision([{ at: at(9), minutes: 12 }]);
  assert.strictEqual(Math.round(Today.minutesOn(DAY).precision), 12);
});

test("two trainers on one day add up", () => {
  reset();
  precision([{ at: at(9), minutes: 12 }]);
  rotation([{ at: at(18), minutes: 8 }]);
  assert.strictEqual(Math.round(Today.totalMinutes(DAY)), 20);
});

test("another day's sessions do not count toward this one", () => {
  reset();
  precision([{ at: at(9), minutes: 12 }, { at: at(9) - 86400000, minutes: 40 }]);
  assert.strictEqual(Math.round(Today.totalMinutes(DAY)), 12,
    "yesterday's training was counted toward today's quota");
});

test("a source with nothing today is absent rather than zero", () => {
  reset();
  precision([{ at: at(9), minutes: 12 }]);
  rotation([{ at: at(9) - 86400000, minutes: 40 }]);
  const by = Today.minutesOn(DAY);
  assert.ok(!("rotation" in by), "a source with no time today appeared in the day");
});

test("garbage under a trainer's key does not take the day down with it", () => {
  reset();
  store["nback-performance"] = "{ this is not json";
  store["spatial-rotation.progress.v1"] = JSON.stringify({ history: "not an array" });
  assert.doesNotThrow(() => Today.minutesOn(DAY));
  assert.strictEqual(Today.totalMinutes(DAY), 0);
});

test("a chunked Syllogimous history reaches the meter", () => {
  reset();
  const q = { answeredAt: at(9), createdAt: at(9) - 30000, answered: true, type: "Syllogism" };
  store.SYL_HISTORY_IDX = JSON.stringify([0]);
  store["SYL_HISTORY_C:0"] = JSON.stringify([q, { ...q, answeredAt: at(9) + 60000, createdAt: at(9) + 30000 }]);
  assert.strictEqual(Math.round(Today.minutesOn(DAY).syllogimous * 60), 60,
    "the meter still asked for SYL_HISTORY and saw no Syllogimous");
});

/*
 * Composed World is a trainer of its own on the hub, played in Syllogimous's
 * engine: its answers live in Syllogimous's history and are split out as the
 * source "world" — from 2026-11-01 only, since the archive already folded the
 * days before under Syllogimous and would count them twice. A staged item is
 * capped at five minutes a conclusion, as the app counts it, not five in all.
 */
test("Composed World is counted as its own trainer, from the day it became one", () => {
  const { readFile, readingsOf } = require("../apps/archive/js/adapters.js");
  const day = "2026-11-02", t = (h) => Date.parse(`${day}T${String(h).padStart(2, "0")}:00:00Z`);
  const world = (end, minutes) => ({ answeredAt: end, createdAt: end - minutes * 60000, answered: true,
    type: "Composed World", series: [{}, {}, {}, {}, {}, {}] });
  const plain = { answeredAt: t(9), createdAt: t(9) - 60000, answered: true, type: "Syllogism" };
  const before = { ...world(Date.parse("2026-10-30T09:00:00Z"), 10) };
  const bag = { SYL_HISTORY_IDX: JSON.stringify([0]),
    "SYL_HISTORY_C:0": JSON.stringify([world(t(10), 12), plain, before]) };

  const parts = readingsOf(readFile(JSON.stringify(bag)));
  const by = Object.fromEntries(parts.map((r) => [r.source, r]));
  assert.deepStrictEqual(parts.map((r) => r.source).sort(), ["syllogimous", "world"], "no world source split out");
  assert.strictEqual(Math.round(by.world.minutes[day]), 12, "a 12-minute staged item was not counted whole");
  assert.strictEqual(Math.round(by.syllogimous.minutes[day]), 1, "Syllogimous kept the Composed World time");
  assert.ok(by.world.records.every((r) => r.source === "world"), "a world record kept Syllogimous's name");
  assert.strictEqual(Math.round(by.syllogimous.minutes["2026-10-30"]), 10, "a day before the split moved out of Syllogimous");

  /* And the meter, which is what the tile shows. */
  reset();
  Object.assign(store, bag);
  const today = Today.minutesOn(day);
  assert.strictEqual(Math.round(today.world), 12, "the meter does not show Composed World");
  assert.strictEqual(Math.round(today.syllogimous), 1, "the meter counts Composed World under Syllogimous too");

  /* The tile opens Syllogimous pinned, and the launcher says so. */
  const launcher = readFileSync(path.join(__dirname, "..", "apps", "world", "index.html"), "utf8");
  assert.ok(/location\.replace\("\.\.\/syllogimous\/index\.html\?trainer=world"\)/.test(launcher), "the launcher does not open Syllogimous pinned, by its file name");
  /* Named, the page reaches Angular's router as "index.html" (it strips the
     name only with nothing after it), so the app has to route that name. */
  const routes = readFileSync(path.join(__dirname, "..", "apps", "syllogimous", "src", "app", "syllogimous", "syllogimous.module.ts"), "utf8");
  assert.ok(/path: "index\.html", pathMatch: "full"/.test(routes), "Syllogimous does not route index.html, so a pinned load draws a blank page");
  const pin = readFileSync(path.join(__dirname, "..", "apps", "syllogimous", "src", "app", "syllogimous", "utils", "trainer.utils.ts"), "utf8");
  assert.ok(pin.includes("trainer=world"), "Syllogimous does not read the pin the launcher sends");
});

/*
 * And it is opened from inside Syllogimous now, not from the hub's list: the
 * hub keeps it as a source (the day counts it, on Syllogimous's row) but draws
 * no row for it, and Syllogimous's menu is the way in and back out. The menu
 * writes the same pin the launcher does, to the page itself by name, since the
 * APK's server answers a bare directory with the hub.
 */
test("Composed World is reached from Syllogimous's menu, not listed on the hub", () => {
  const shell = readFileSync(path.join(__dirname, "..", "shell", "js", "shell.js"), "utf8");
  const list = shell.slice(shell.indexOf("var TRAINERS"), shell.indexOf("var ARCHIVE"));
  assert.ok(/id: "world"[^}]*within: "syllogimous"/.test(list), "Composed World is not marked as opened from Syllogimous");
  assert.ok(/t\.group === g\.id && !t\.within/.test(shell), "the hub still draws a row for a trainer opened from inside another");
  assert.ok(/c\.within !== t\.id/.test(shell), "Syllogimous's row does not show Composed World's minutes");

  const nav = readFileSync(path.join(__dirname, "..", "apps", "syllogimous", "src", "app", "syllogimous",
    "components", "side-nav", "side-nav.component.ts"), "utf8");
  assert.ok(/label: "Composed World",\s*action: \(\) => openTrainer\("\?trainer=world"\)/.test(nav),
    "Syllogimous's menu does not open Composed World with the pin");
  assert.ok(/label: "Back to Syllogimous",\s*action: \(\) => openTrainer\(""\)/.test(nav),
    "Composed World has no way back to Syllogimous");
  assert.ok(/new URL\("index\.html" \+ query, base\)/.test(nav), "the menu opens a bare directory, which the APK answers with the hub");
});

test("Isomorph reaches the meter, and does not arrive as Syllogimous", () => {
  reset();
  const q = (at) => ({ answeredAt: at, createdAt: at - 30000, answered: true,
                       type: "RCC8 Regions", userAnswer: true, isValid: true });
  store["ISO/SYL_APP"] = "isomorph";
  store["ISO/SYL_HISTORY_IDX"] = JSON.stringify([0]);
  store["ISO/SYL_HISTORY_C:0"] = JSON.stringify([q(at(9)), q(at(9) + 60000)]);
  const by = Today.minutesOn(DAY);
  assert.strictEqual(Math.round(by.isomorph * 60), 60);
  assert.ok(!("syllogimous" in by), "Isomorph's answers were credited to Syllogimous");
});

test("both builds in one browser are two trainers, not one", () => {
  /* Isomorph and Syllogimous write the same key names and share this origin.
     The prefix on Isomorph's keys is the only thing between them, and the
     failure it prevents is silent: one app's day swallowing the other's, with
     a plausible total either way. */
  reset();
  const q = (at, type) => ({ answeredAt: at, createdAt: at - 30000, answered: true,
                             type: type, userAnswer: true, isValid: true });
  store["ISO/SYL_APP"] = "isomorph";
  store["ISO/SYL_HISTORY_IDX"] = JSON.stringify([0]);
  store["ISO/SYL_HISTORY_C:0"] = JSON.stringify([q(at(9), "Frames")]);
  store.SYL_HISTORY_IDX = JSON.stringify([0]);
  store["SYL_HISTORY_C:0"] = JSON.stringify([q(at(10), "Syllogism")]);

  const by = Today.minutesOn(DAY);
  assert.strictEqual(Math.round(by.isomorph * 60), 30);
  assert.strictEqual(Math.round(by.syllogimous * 60), 30);
  assert.strictEqual(Math.round(Today.totalMinutes(DAY) * 60), 60);
});

/* ------------------------------------------------------------------ *
 * The file a player shares                                            *
 * ------------------------------------------------------------------ */

const Share = require("../shell/js/share.js");

test("the shared file keeps the numbers and none of the words", () => {
  /* The whole promise on the hub card: per answer, how hard, how shown,
     whether right — and nothing a player wrote, read or configured. */
  reset();
  const q = (t, type, extra) => ({
    answeredAt: t, createdAt: t - 20000, answered: true, type,
    userAnswer: true, isValid: true, answerMode: "boolean",
    premises: ["<span class=\"subject\">Wallet</span> is left of Scale", "Scale is left of Puppy"],
    conclusion: "Wallet is left of Puppy",
    timerTypeOnAnswer: "2", gameModeOnAnswer: "1",
    difficulty: { level: 6.2, premises: 2, rungs: ["negation"], seconds: 40, carousel: true },
    ...extra,
  });
  store.SYL_HISTORY_IDX = JSON.stringify([0]);
  store["SYL_HISTORY_C:0"] = JSON.stringify([q(at(10), "Syllogism"), q(at(9), "Linear Arrangement", { userAnswer: false })]);
  store.SYL_KEYBINDS = JSON.stringify({ answerTrue: "ArrowUp" });
  store["ISO/SYL_APP"] = "isomorph";
  store["ISO/SYL_HISTORY_IDX"] = JSON.stringify([0]);
  store["ISO/SYL_HISTORY_C:0"] = JSON.stringify([q(at(11), "Frames", { gameModeOnAnswer: undefined })]);

  const file = Share.build(localStorage, Date.parse(DAY));
  const text = JSON.stringify(file);
  for (const leak of ["Wallet", "Puppy", "ArrowUp", "subject", String(at(9))]) {
    assert.ok(!text.includes(leak), `the shared file carries ${JSON.stringify(leak)}`);
  }

  assert.strictEqual(file.answers, 3);
  assert.deepStrictEqual(file.apps, { syllogimous: 2, isomorph: 1 });
  assert.deepStrictEqual(file.rows.map((r) => [r.mode, r.seq]),
    [["Linear Arrangement", 1], ["Syllogism", 2], ["Frames", 3]], "not in the order answered");
  const [wrong, right, iso] = file.rows;
  assert.deepStrictEqual(right, {
    app: "syllogimous", mode: "Syllogism", level: 6.2, premises: 2, rungs: ["negation"],
    clock: 40, presentation: "1", timer: "2", answerMode: "boolean", correct: 1,
    seconds: 20, day: DAY, seq: 2,
  });
  assert.strictEqual(wrong.correct, 0);
  assert.strictEqual(iso.app, "isomorph");
  assert.strictEqual(iso.presentation, null, "an unrecorded presentation was guessed");
});

test("the participant id is made once and kept", () => {
  reset();
  const a = Share.build(localStorage).participant;
  assert.match(a, /^[0-9a-f]{16}$/);
  assert.strictEqual(Share.build(localStorage).participant, a,
    "a second file got a new id, so one player's files cannot be joined or deleted together");
});

const Kit = require("../shared/share-kit/share-kit.js");

function kitFile(answers, participant) {
  return Kit.makeFile(answers, { tool: "test", participant: participant || "0123456789abcdef", now: at(23) }).file;
}
const ans = (h, mode, extra) => ({ app: "demo", mode, at: at(h), correct: true, seconds: 12.34, ...extra });

test("share-kit writes only files its own validator accepts", () => {
  const { file, skipped } = Kit.makeFile([
    ans(9, "Linear Arrangement", { level: 5.678, rungs: ["third-axis", "<b>"] }),
    ans(10, "=cmd()"),                   // would open as a formula in a spreadsheet
    ans(11, "Frames", { secret: "me" }), // an unknown field is dropped, not carried
  ], { tool: "test", participant: "0123456789abcdef", now: at(23) });
  assert.strictEqual(skipped, 1);
  assert.deepStrictEqual(Kit.validate(file), { ok: true, errors: [] });
  assert.deepStrictEqual(file.rows[0].rungs, ["third-axis"]);
  assert.strictEqual(file.rows[0].level, 5.68);
  assert.ok(!JSON.stringify(file).includes("secret"));
});

test("share-kit turns away every way a file can be tampered with", () => {
  const good = kitFile([ans(9, "Syllogism"), ans(10, "Syllogism")]);
  const bad = (edit) => { const f = JSON.parse(JSON.stringify(good)); edit(f); return Kit.validate(f).ok; };
  assert.ok(bad(() => {}), "the untouched file was rejected");
  assert.ok(!bad((f) => { f.rows[0].name = "Jo"; }), "an extra field in a row");
  assert.ok(!bad((f) => { f.email = "a@b.c"; }), "an extra top-level field");
  assert.ok(!bad((f) => { f.rows[0].mode = "<img onerror=x>"; }), "markup in a mode");
  assert.ok(!bad((f) => { f.rows[0].correct = 7; }), "a score out of range");
  assert.ok(!bad((f) => { f.rows.pop(); }), "counts that no longer match the rows");
  assert.ok(!bad((f) => { f.participant = "jo@example.com"; }), "an identifying participant");
  assert.ok(!bad((f) => { f.rows[0].day = "2999-01-01"; }), "a day after the file was made");
  /* JSON.parse makes these ordinary keys, and a bare lookup in an object
     literal finds them on the prototype — the bug this line exists for. */
  assert.ok(!Kit.validate(JSON.parse(JSON.stringify(good).replace('"rows":[{', '"rows":[{"constructor":1,'))).ok);
  assert.ok(!Kit.validate(JSON.parse(JSON.stringify(good).replace("{", '{"__proto__":{"x":1},'))).ok);
});

test("uploading twice counts each answer once", () => {
  const morning = kitFile([ans(9, "A"), ans(10, "B")]);
  const evening = kitFile([ans(9, "A"), ans(10, "B"), ans(20, "C")]);
  const other = kitFile([ans(9, "A")], "fedcba9876543210");
  const rows = Kit.merge([evening, morning, other]);
  assert.strictEqual(rows.length, 4);
  assert.deepStrictEqual(rows.filter((r) => r.participant === "0123456789abcdef").map((r) => r.mode), ["A", "B", "C"]);
});

/* ------------------------------------------------------------------ *
 * What the quota may not include                                      *
 * ------------------------------------------------------------------ */

test("the archive contributes no minutes", () => {
  reset();
  /* The archive's own keys, as `app.js` writes them. They must be invisible to
     the meter: maintaining the record is not training, and a gate that could be
     satisfied by tidying is a gate that will be. */
  store["archive.unsaved"] = "3";
  store["archive.savedAt"] = new Date(at(12)).toISOString();
  store["mindbuild.quota.minutes"] = "20";
  assert.strictEqual(Today.totalMinutes(DAY), 0);
});

/* ------------------------------------------------------------------ *
 * The streak                                                          *
 * ------------------------------------------------------------------ */

test("a streak counts back from the last day trained", () => {
  reset();
  const today = new Date();
  const days = [0, 1, 2].map((back) => {
    const d = new Date(today);
    d.setUTCDate(d.getUTCDate() - back);
    return d.getTime();
  });
  precision(days.map((t) => ({ at: t, minutes: 10 })));
  assert.strictEqual(Today.streak(), 3);
});

test("a gap ends the streak", () => {
  reset();
  const today = new Date();
  const days = [0, 1, 3].map((back) => {
    const d = new Date(today);
    d.setUTCDate(d.getUTCDate() - back);
    return d.getTime();
  });
  precision(days.map((t) => ({ at: t, minutes: 10 })));
  assert.strictEqual(Today.streak(), 2, "a missed day did not end the streak");
});

/* ------------------------------------------------------------------ *
 * Every trainer is reachable                                          *
 * ------------------------------------------------------------------ */

test("every key the shell watches is one an adapter recognises", () => {
  /* The failure this catches is silence: a trainer renames its storage key, the
     adapter stops matching, and the meter reports a smaller day rather than an
     error. Here the shape is known good, so a null means the wiring broke. */
  const probes = [
    ["nback-performance", JSON.stringify([{ date: new Date(at(9)).toISOString(), duration: 60000, settings: {}, totalMatches: 5, hits: 4, falseAlarms: 0 }])],
    ["spatial-rotation.progress.v1", JSON.stringify({ history: [{ ts: at(9), seconds: 60, attempts: 20, accuracy: 0.8, mode: "m" }] })],
  ];
  /* Isomorph needs two keys to be recognised at all — the index and the chunk
     it names — so it cannot be a one-key probe like the rest. */
  reset();
  store["ISO/SYL_HISTORY_IDX"] = JSON.stringify([0]);
  store["ISO/SYL_HISTORY_C:0"] = JSON.stringify([{ answeredAt: at(9), createdAt: at(9) - 60000,
    answered: true, type: "Frames", userAnswer: true, isValid: true }]);
  assert.ok(Today.totalMinutes(DAY) > 0,
    "Isomorph produced no minutes — its adapter stopped matching");

  for (const [key, value] of probes) {
    reset();
    store[key] = value;
    assert.ok(Today.totalMinutes(DAY) > 0, `${key} produced no minutes — its adapter stopped matching`);
  }
});

/*
 * The two trainers from Chimera Hub, through the sample records each one
 * exported from a session actually played, under the key its own source
 * writes. Read out of the trainer rather than typed here, because the way
 * this breaks is a key renamed on one side and not the other — and then the
 * meter shows a smaller day, not an error.
 */
test("Relation Algebra, Listening Integration, aPOSNER, Veridical Mapping and Loci Span reach the meter", () => {
  const fs = require("fs");
  for (const [id, src] of [["relations", "trainer.js"], ["listening", "listening.js"], ["aposner", "index.html"], ["vmt", "index.html"], ["loci", "index.html"]]) {
    const code = fs.readFileSync(path.join(__dirname, "..", "apps", id, src), "utf8");
    const key = (code.match(/RECORD_KEY\s*=\s*"([^"]+)"/) || [])[1];
    assert.strictEqual(key, `chimera.${id}.record.v1`,
      `${id} writes its record under ${key}, which the meter's pattern does not match`);

    const sample = fs.readFileSync(path.join(__dirname, "..", "apps", id, "test", "sample-record.json"), "utf8");
    const day = new Date(JSON.parse(sample).sessions[0].start).toISOString().slice(0, 10);
    reset();
    store[key] = sample;
    store[`chimera.${id}.settings.v1`] = "{}";        // a neighbour key, not a record
    assert.ok(Today.minutesOn(day)[id] > 0, `${id}'s session produced no minutes`);
  }
});

test("every trainer on the hub is in the site", () => {
  const fs = require("fs");
  const shell = fs.readFileSync(path.join(__dirname, "..", "shell", "js", "shell.js"), "utf8");
  const build = fs.readFileSync(path.join(__dirname, "..", "tools", "build-site.mjs"), "utf8");
  const listed = shell.slice(shell.indexOf("var TRAINERS"), shell.indexOf("var ARCHIVE"));
  const ids = [...listed.matchAll(/id: "([a-z]+)"/g)].map((m) => m[1]);
  assert.ok(["relations", "listening", "aposner", "vmt", "loci"].every((id) => ids.includes(id)), "the hub does not offer them");
  /* Two are built by their own toolchain and named in the build by path. */
  for (const id of ids) {
    assert.ok(new RegExp(`"${id}"`).test(build) || build.includes(`apps", "${id}"`),
      `${id} is on the hub's menu and never copied into the site — a dead card`);
  }
});

/* ------------------------------------------------------------------ *
 * The quota's caps                                                    *
 * ------------------------------------------------------------------ *
 *
 * A cap is a share of the *counted* day, not the raw one. Every case below
 * turns on that distinction, and getting it backwards is the difference
 * between "synth can never carry a quota" and "synth can carry one slowly".
 */

const Q = require("../shared/quota.js");
const near = (a, b, what) => assert.ok(Math.abs(a - b) < 0.01, `${what}: ${a} ≠ ${b}`);

test("an uncapped day counts every minute of itself", () => {
  near(Q.apply({ rnb: 12, rotation: 8 }).total, 20, "uncapped total");
});

test("synth alone can never satisfy a quota, however long it runs", () => {
  near(Q.apply({ synth: 600 }).total, 0, "ten hours of synth");
});

test("cct alone can never satisfy a quota either", () => {
  near(Q.apply({ cct: 600 }).total, 0, "ten hours of cct");
});

test("a capped source under its ceiling is counted whole", () => {
  const r = Q.apply({ rnb: 20, synth: 1 });
  near(r.total, 21, "total");
  near(r.counted.synth, 1, "synth");
  assert.deepStrictEqual(r.capped, [], "an uncapped source was reported as capped");
});

test("both caps at their ceiling supply a quarter of the day", () => {
  /* 15 uncapped, both capped sources effectively unlimited: the fixed point is
     15 / (1 - 0.25) = 20, of which synth may be 5% and cct 20%. */
  const r = Q.apply({ rnb: 15, synth: 600, cct: 600 });
  near(r.total, 20, "total");
  near(r.counted.synth, 1, "synth at 5% of 20");
  near(r.counted.cct, 4, "cct at 20% of 20");
});

test("a capped source keeps its raw figure alongside the counted one", () => {
  const r = Q.apply({ rnb: 15, cct: 600 });
  near(r.raw.cct, 600, "raw cct");
  assert.ok(r.counted.cct < r.raw.cct, "counted was not below raw");
  assert.deepStrictEqual(r.capped, ["cct"]);
});

test("capping never invents time", () => {
  for (const day of [{ rnb: 3, cct: 99 }, { synth: 7, cct: 7 }, { rotation: 1, synth: 40 }]) {
    const r = Q.apply(day);
    const rawTotal = Object.values(day).reduce((a, b) => a + b, 0);
    assert.ok(r.total <= rawTotal + 1e-9, `counted ${r.total} exceeded raw ${rawTotal}`);
    for (const s of Object.keys(r.counted)) {
      assert.ok(r.counted[s] <= day[s] + 1e-9, `${s} counted above its raw minutes`);
    }
  }
});

test("an empty day survives the policy", () => {
  const r = Q.apply({});
  near(r.total, 0, "total");
  assert.deepStrictEqual(r.capped, []);
});

test("removing the caps counts everything", () => {
  near(Q.apply({ synth: 50, cct: 50 }, {}).total, 100, "uncapped by configuration");
});

test("the archive cannot be rescued by a cap it is not in", () => {
  /* The archive never reaches the policy, but if it ever did it must not add
     minutes: it is not in the caps and would be treated as uncapped training. */
  const r = Q.apply({ rnb: 10 });
  assert.ok(!("archive" in r.counted), "the archive appeared in a counted day");
});

/* ------------------------------------------------------------------ *
 * Pausing the trainer the hub has covered                             *
 * ------------------------------------------------------------------ *
 *
 * Returning to the hub left the trainer running: the frame is hidden and its
 * `src` is deliberately not reassigned, so trials went on being presented and
 * clocks went on counting behind a menu. The shell meanwhile stops its own
 * session clock when the stage is hidden and recounts the day on the grounds
 * that nothing is being timed — an assertion that was true of the shell and
 * false of the thing it framed, while the meter credited the minutes to
 * whichever trainer was open.
 *
 * What is tested is the signal, not a trainer's reaction to it. The shell's
 * whole claim here is that it delivers the *browser's* own signal and injects
 * nothing, so a trainer that honours the standard API and knows nothing about
 * this page pauses correctly — which means the thing worth pinning down is that
 * a document behaving as the browser's does sees exactly what a real tab switch
 * would show it.
 */

const Pause = require("../shell/js/pause.js");

/**
 * A frame whose document answers visibility the way a real one does.
 *
 * `hidden` and `visibilityState` are prototype getters in the browser, so they
 * are prototype getters here: the shadow-and-delete this module turns on is
 * only correct against that shape, and a fake with own data properties would
 * pass while the real thing broke.
 */
function fakeFrame() {
  const proto = {
    get hidden() { return false; },
    get visibilityState() { return "visible"; },
  };
  const doc = Object.create(proto);
  const seen = [];
  doc.dispatchEvent = (e) => { seen.push(["doc", e.type, doc.visibilityState]); return true; };

  const win = { Event: class { constructor(type) { this.type = type; } } };
  win.dispatchEvent = (e) => { seen.push(["win", e.type, doc.visibilityState]); return true; };

  return { frame: { contentWindow: win, contentDocument: doc }, doc, seen };
}

test("covering the stage tells the frame it is hidden, as a tab switch would", () => {
  const { frame, doc, seen } = fakeFrame();
  assert.strictEqual(Pause.setFrameHidden(frame, true), true, "the signal was not delivered");

  assert.strictEqual(doc.hidden, true, "the document still reports itself showing");
  assert.strictEqual(doc.visibilityState, "hidden", "visibilityState was not changed");
  /* And the state is already right when the event arrives: a listener reads
     `document.hidden` rather than the event, so firing first would have it read
     the old answer. */
  assert.deepStrictEqual(seen, [
    ["doc", "visibilitychange", "hidden"],
    ["win", "blur", "hidden"],
  ], "the frame saw the wrong signal, or saw it in the wrong state");
});

test("re-opening the trainer hands the frame back to the browser", () => {
  const { frame, doc, seen } = fakeFrame();
  Pause.setFrameHidden(frame, true);
  seen.length = 0;

  assert.strictEqual(Pause.setFrameHidden(frame, false), true);
  assert.deepStrictEqual(seen, [
    ["doc", "visibilitychange", "visible"],
    ["win", "focus", "visible"],
  ], "the frame was not told it is showing again");
});

test("resuming uncovers the native getters rather than answering for them", () => {
  /* The failure this catches is the obvious implementation. Setting `hidden` to
     false leaves an own property that goes on saying false when the browser
     hides the tab for real — so the trainer stops pausing on a genuine tab
     switch, which is the case the API exists for and the one rnb's clock
     depends on. */
  const { frame, doc } = fakeFrame();
  Pause.setFrameHidden(frame, true);
  Pause.setFrameHidden(frame, false);

  assert.ok(!Object.prototype.hasOwnProperty.call(doc, "hidden"),
    "the shell is still answering for `hidden`, so a real tab switch is masked");
  assert.ok(!Object.prototype.hasOwnProperty.call(doc, "visibilityState"),
    "the shell is still answering for `visibilityState`");
  assert.strictEqual(doc.hidden, false, "the native getter did not come back");
});

test("pausing twice is the same as pausing once", () => {
  /* `home()` runs on every hash change, including one that does not move. */
  const { frame, doc } = fakeFrame();
  Pause.setFrameHidden(frame, true);
  Pause.setFrameHidden(frame, true);
  assert.strictEqual(doc.hidden, true);
  Pause.setFrameHidden(frame, false);
  assert.strictEqual(doc.hidden, false, "two pauses took two resumes to undo");
});

test("an empty frame is not an error", () => {
  /* The hub is the first thing shown, so `home()` runs before anything is
     loaded, and a frame between documents is an ordinary state. Throwing out of
     a navigation handler would take the hub down with it. */
  for (const frame of [null, {}, { contentWindow: null, contentDocument: null }]) {
    assert.strictEqual(Pause.setFrameHidden(frame, true), false,
      "an empty frame reported a delivered signal");
  }
});

test("the shell states the frame's visibility on both paths", () => {
  /* Read off the shipped file: the wiring is what makes the module do anything,
     and a module with no call site is the failure this whole area started as. */
  const src = require("fs").readFileSync(
    path.join(__dirname, "..", "shell", "js", "shell.js"), "utf8");

  const home = src.slice(src.indexOf("function home()"));
  assert.ok(/Pause\.setFrameHidden\(\$\("frame"\), true\)/.test(home.slice(0, 600)),
    "home() does not pause the trainer it is covering");

  const show = src.slice(src.indexOf("function show("), src.indexOf("function home()"));
  assert.ok(/Pause\.setFrameHidden\(\$\("frame"\), false\)/.test(show),
    "show() does not un-pause the trainer it is opening");

  /* And the page has to load it, or both calls are a ReferenceError that takes
     out navigation entirely. */
  const html = require("fs").readFileSync(
    path.join(__dirname, "..", "shell", "index.html"), "utf8");
  assert.ok(html.includes("js/pause.js"), "shell/index.html does not load pause.js");
  assert.ok(html.indexOf("js/pause.js") < html.indexOf("js/shell.js"),
    "pause.js loads after shell.js, so `Pause` is undefined when the shell runs");
});

/**
 * And the trainers honour it.
 *
 * The shell delivers the browser's own hidden signal and nothing more, so a
 * trainer only pauses if it listens. Two of them already did — rnb stops the
 * block and says so, synth stops its timer — and the rest were re-plumbed to
 * stop the clock and the pace while leaving the trial on screen alone.
 *
 * Checked statically, against the shipped file. Whether the clock actually
 * freezes is a browser question and was verified by driving both trainers in
 * one: the countdown held across two and a half seconds hidden and resumed
 * after, and with both stop paths removed it kept counting. What a
 * dependency-free suite can own is that the wiring is still there at all,
 * which is the way this would regress — a handler deleted in a refactor, and
 * a trainer quietly running behind the menu again.
 */
const PAUSED_TRAINERS = [
  ["cct", "apps/cct/index.html", "pauseSession", "sessionPaused"],
  ["rrt", "apps/rrt/index.html", "pauseSession", "paused"],
];

for (const [name, file, fn, flag] of PAUSED_TRAINERS) {
  test(`${name} pauses when the page it is in goes hidden`, () => {
    const src = require("fs").readFileSync(path.join(__dirname, "..", file), "utf8");

    assert.ok(/addEventListener\(\s*['"]visibilitychange['"]/.test(src),
      `${name} does not listen for the signal the shell sends`);
    assert.ok(src.includes("document.hidden"),
      `${name} listens but never asks whether it is hidden`);
    assert.ok(new RegExp(`function ${fn}\\s*\\(`).test(src),
      `${name} has no ${fn}()`);

    /* The clock has to be stopped, not merely flagged. A flag alone leaves the
       interval firing, which is what the browser does to a background tab
       anyway — the point of pausing here is that the hub is not a background
       tab, so nothing throttles it. */
    const body = src.slice(src.indexOf(`function ${fn}`));
    assert.ok(/clearInterval/.test(body.slice(0, 900)),
      `${name}'s pause does not stop its countdown`);
    assert.ok(body.slice(0, 900).includes(flag),
      `${name}'s pause does not record that it is paused`);

    /* And it has to come back. A pause with no resume is a trainer that stops
       for good the first time you look at the menu. */
    assert.ok(/function resumeSession\s*\(/.test(src),
      `${name} pauses and never resumes`);
  });
}

/**
 * Rotation gates its clocks instead of clearing them.
 *
 * Both of its timers are intervals set up inside long blocks, and re-arming
 * one from outside would mean a second copy of that setup drifting from the
 * first — so a flag the ticks read is the same freeze with nothing to keep in
 * step. That makes the shape different from cct's and rrt's, which is why it
 * is asserted separately rather than bent into the same table.
 *
 * Static only, and unusually so: this trainer's script is a module that
 * imports `three` from a CDN, so it does not execute at all without network
 * and cannot be driven here the way cct and rrt were.
 */
test("rotation stops both its clocks when the page goes hidden", () => {
  const src = require("fs").readFileSync(
    path.join(__dirname, "..", "apps", "rotation", "index.html"), "utf8");

  assert.ok(/addEventListener\(\s*\n?\s*['"]visibilitychange['"]/.test(src),
    "rotation does not listen for the signal the shell sends");
  assert.ok(/trainerPaused\s*=\s*document\.hidden/.test(src),
    "rotation listens but does not record being hidden");

  /* Both ticks have to read the flag. The trial countdown had no guard of any
     kind before this — not even the `sessionActive` one the session clock
     had — so it is the half that would silently go back to ticking. */
  const gates = src.match(/trainerPaused/g) || [];
  assert.ok(gates.length >= 4,
    `only ${gates.length} mentions of the pause flag: one clock is ungated`);
  assert.ok(/!sessionActive \|\|\s*\n?\s*trainerPaused/.test(src),
    "rotation's session clock does not read the pause flag");
});

/**
 * ewmt routes the signal into the pause it already had.
 *
 * Its `togglePause` clears the trial timeouts, cancels the speech queue, stops
 * the audio and puts the PAUSED overlay up — so reaching into the engine to
 * stop a clock beside all that would be the quieter pause that forgets the
 * sound. The thing worth asserting is therefore that it goes through the
 * existing one, and that it only un-pauses what the hiding paused: the same
 * button is on screen, and auto-resuming would restart a session the player
 * had deliberately stopped before looking away.
 */
test("ewmt pauses through its own pause, and resumes only its own", () => {
  const src = require("fs").readFileSync(
    path.join(__dirname, "..", "apps", "ewmt", "js", "08-app.js"), "utf8");

  /* Anchored on the listener rather than on the word: the comment above it
     names the event too, and a window measured from there is all prose. */
  const at = src.indexOf("addEventListener('visibilitychange'");
  assert.ok(at > 0, "ewmt does not listen for the signal the shell sends");
  const handler = src.slice(at, at + 700);

  assert.ok(/this\.togglePause\(\)/.test(handler),
    "ewmt stops something other than its own pause, which would skip the audio");
  assert.ok(/_pausedByHiding\s*=\s*true/.test(handler),
    "ewmt does not record that the hiding is what paused it");
  assert.ok(/if \(!this\._pausedByHiding\) return/.test(handler),
    "ewmt would resume a session the player paused by hand");

  /* And the flag is cleared when a session ends, or coming back would toggle a
     pause onto the next session's first trial. */
  const ended = src.slice(src.indexOf("endSession(reason"));
  assert.ok(/_pausedByHiding\s*=\s*false/.test(ended.slice(0, 400)),
    "a session ended while hidden leaves the flag armed");
});

/**
 * precision pauses its transport and does not bill the interruption.
 *
 * Two halves, and the second is the one that reaches the meter. `display: none`
 * stops `requestAnimationFrame`, so this trainer's 3D rotation freezes on its
 * own — but the trials are scheduled on `Tone.Transport`, which runs on the Web
 * Audio clock, and nothing about being hidden stops that. And the session's
 * recorded duration is wall-clock, so time in the hub menu was being written
 * into the very figure the archive's adapters turn into minutes trained today.
 */
test("precision pauses its transport and discounts the time it was hidden", () => {
  const src = require("fs").readFileSync(
    path.join(__dirname, "..", "apps", "precision", "components", "NBackGame.tsx"), "utf8");

  const at = src.indexOf('addEventListener("visibilitychange"');
  assert.ok(at > 0, "precision does not listen for the signal the shell sends");

  const effect = src.slice(src.indexOf("const onVisibility"), at);
  assert.ok(/Tone\.Transport\.pause\(\)/.test(effect),
    "precision does not stop the transport, so trials keep advancing");
  assert.ok(/Tone\.Transport\.start\(\)/.test(effect),
    "precision stops the transport and never starts it again");
  /* `pause`, not `stop`: the transport keeps its position, so the
     self-scheduling loop resumes inside the ISI it had reached rather than
     firing the next trial the moment you come back. */
  assert.ok(!/Tone\.Transport\.stop\(\)/.test(effect),
    "precision stops the transport instead of pausing it, losing its position");

  /* And the duration that reaches the record has the interruption taken off. */
  assert.ok(/const duration = Date\.now\(\) - startTimeRef\.current - awayMsRef\.current/.test(src),
    "precision still records wall-clock duration, so the hub menu counts as training");
  assert.ok(src.includes("removeEventListener(\"visibilitychange\"", ),
    "the handler outlives the component");
});

/* ------------------------------------------------------------------ *
 * One look: the shared sheet, the hub on it, and the archive's copy    *
 * ------------------------------------------------------------------ *
 *
 * shared/minimal.css holds every colour, the type and the corners, for light
 * and for dark. The hub's own stylesheet names none of them, so the hub cannot
 * drift from the sheet. The archive uses the sheet's names too, but it is also
 * its own repository, meant to open from a folder with nothing beside it, so
 * each of its names carries the sheet's light value as a fallback: a copy.
 * A copy nobody checks is how two pages one click apart end up looking like
 * two applications, so the copy is read out of both files and compared here,
 * not against a third list kept in this test.
 */

const MINIMAL_CSS = path.join(__dirname, "..", "shared", "minimal.css");
const SHELL_CSS = path.join(__dirname, "..", "shell", "css", "shell.css");
const ARCHIVE_CSS = path.join(__dirname, "..", "apps", "archive", "css", "base.css");

/**
 * The custom properties set by the first block that opens with `head` (by
 * default the stylesheet's `:root`), read to that block's own closing brace.
 */
function rootTokens(file, head = ":root {") {
  const src = readFileSync(file, "utf8");
  const at = src.indexOf(head);
  assert.ok(at >= 0, `${path.basename(file)} has no ${head} block`);
  const close = src.indexOf("}", at + head.length);
  const body = src.slice(at + head.length, close);

  const out = {};
  for (const m of body.matchAll(/(--[\w-]+)\s*:\s*([\s\S]*?);\s*(?=\n|$)/g)) {
    out[m[1]] = m[2].replace(/\s+/g, " ").trim();
  }
  return out;
}

test("the shared look has a dark twin for every colour, and its two dark blocks agree", () => {
  const light = rootTokens(MINIMAL_CSS);
  /* Dark arrives two ways: the phone's setting, unless the person chose
     light, and the person's choice of dark. Two blocks, one palette. */
  const phone = rootTokens(MINIMAL_CSS, ':root:not([data-theme="light"]) {');
  const chosen = rootTokens(MINIMAL_CSS, ':root[data-theme="dark"] {');
  assert.deepStrictEqual(phone, chosen,
    "dark by the phone and dark by choice are different palettes");

  const colours = Object.keys(light).filter(k =>
    /^#[0-9a-f]{3,8}$/i.test(light[k]) || /^\d+, \d+, \d+$/.test(light[k]));
  assert.ok(colours.length >= 10, `only ${colours.length} colours found in the light block`);
  for (const k of colours) {
    assert.ok(k in chosen, `${k} has no dark value, so dark mode keeps the light one`);
    assert.notStrictEqual(chosen[k], light[k], `${k} is the same in light and dark`);
  }
  for (const k of Object.keys(chosen)) {
    assert.ok(k in light, `dark sets ${k}, which light never does`);
  }
});

test("the hub draws in the shared look's colours and names none of its own", () => {
  const css = readFileSync(SHELL_CSS, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
  const own = css.match(/#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?)\(/gi) || [];
  assert.deepStrictEqual(own, [],
    `shell.css names a colour of its own (${own.join(", ")}), which the dark theme will not change`);

  const html = readFileSync(path.join(__dirname, "..", "shell", "index.html"), "utf8");
  const sheet = html.indexOf('href="shared/minimal.css');
  const shell = html.indexOf('href="css/shell.css');
  assert.ok(sheet >= 0 && shell > sheet,
    "the hub must load shared/minimal.css, and before its own stylesheet");
});

test("the archive's look is the hub's, by name, and its fallbacks are the hub's light values", () => {
  const light = rootTokens(MINIMAL_CSS);
  const archive = rootTokens(ARCHIVE_CSS);

  /* Sizes that are the archive's own business, and a shadow it has none of. */
  const OWN = new Set(["--sidebar-w", "--shadow"]);
  const names = Object.keys(archive).filter(k => !OWN.has(k));
  assert.ok(names.length >= 20, `only ${names.length} tokens in the archive's :root`);

  for (const k of names) {
    const m = /^var\((--mb-[\w-]+), (.+)\)$/.exec(archive[k]);
    assert.ok(m, `the archive's ${k} is ${archive[k]}, not one of the hub's names with a fallback`);
    assert.ok(m[1] in light, `the archive's ${k} names ${m[1]}, which the shared sheet does not set`);
    assert.strictEqual(m[2], light[m[1]],
      `the archive's ${k} falls back to ${m[2]}, but the hub's ${m[1]} is ${light[m[1]]}`);
  }

  /* The pairs that decide whether it reads as the same page, written out so
     that remapping one to the wrong name fails here. */
  const MEANS = {
    "--bg": "--mb-bg", "--bg-card": "--mb-surface", "--text-primary": "--mb-ink",
    "--text-muted": "--mb-ink-2", "--border": "--mb-line", "--accent": "--mb-accent",
    "--ok": "--mb-ok", "--bad": "--mb-bad", "--radius": "--mb-radius", "--font-body": "--mb-font",
  };
  for (const [k, v] of Object.entries(MEANS)) {
    assert.ok(archive[k] && archive[k].startsWith(`var(${v},`), `the archive's ${k} is not the hub's ${v}`);
  }

  const html = readFileSync(path.join(__dirname, "..", "apps", "archive", "index.html"), "utf8");
  const sheet = html.indexOf('href="../shared/minimal.css');
  const own = html.indexOf('href="css/base.css');
  assert.ok(sheet >= 0 && own > sheet,
    "the archive must load the hub's sheet, and before its own stylesheet");
  /* On a stick with nothing beside it there is no theme.js, and an unguarded
     call would stop the page's first script. */
  assert.ok(/if \(window\.HubTheme\) HubTheme\.watch\(/.test(html),
    "the archive calls the hub's theme script without checking it is there");
});

/**
 * And the shapes came over with the colours.
 *
 * Corners are the shared sheet's: one radius for panels and buttons, a
 * smaller one for chips. A rule that hard-codes its own radius slips straight
 * past that, which is how the tracker's 10px cards would come back one panel
 * at a time.
 */
test("nothing in the archive rounds a corner behind the token's back", () => {
  const src = readFileSync(ARCHIVE_CSS, "utf8");
  const hard = [...src.matchAll(/border-radius:\s*([^;]+);/g)]
    .map(m => m[1].trim())
    /* The source dot is round, and the hub's own is too: six colours telling
       six trainers apart is data rather than decoration. */
    .filter(v => v !== "50%" && !v.startsWith("var(--radius"));

  assert.deepStrictEqual(hard, [],
    `the archive rounds a corner the theme does not: ${hard.join(", ")}`);
});

/*
 * Loci Span's words: a tier is how readily a word pictures itself, so a word
 * in two tiers would be both easy and hard to place, and a tier too small
 * would repeat itself within a session, where a word already set on the route
 * is recalled from there.
 */
test("Loci Span's words: five tiers, each word in one, enough for a session without repeats", () => {
  const W = require("../apps/loci/words.js");
  const where = new Map();
  for (const level of [1, 2, 3, 4, 5]) {
    const t = W.tiers[level];
    assert.strictEqual(t.level, level, `tier ${level} is out of place`);
    assert.ok(t.words.length >= 100, `tier ${level} has only ${t.words.length} words`);
    for (const w of t.words) {
      assert.ok(/^[a-z]+$/.test(w), `"${w}" is not one lower-case word`);
      assert.ok(!where.has(w), `"${w}" is in tiers ${where.get(w)} and ${level}`);
      where.set(w, level);
    }
  }
  /* The examples the trainer was asked for, where they were asked to be. */
  for (const w of ["dragon", "gnome", "knight", "fire"]) assert.strictEqual(where.get(w), 5, `${w} is not vivid`);
  for (const w of ["molecule", "fraction", "document"]) assert.strictEqual(where.get(w), 3, `${w} is not among the hard to picture`);
});

/*
 * Loci Span in any order: a word counts wherever it is written, once however
 * often, and a word never shown counts against nothing but is named. Run on
 * the page's own matching code, cut out of it, so the test reads what ships.
 */
test("Loci Span's any-order scoring ignores order, counts a word once, and names what was never shown", () => {
  const vm = require("vm");
  const html = readFileSync(path.join(__dirname, "..", "apps", "loci", "index.html"), "utf8");
  const code = html.slice(html.indexOf("/* ---------- matching ---------- */"), html.indexOf("/* ---------- the session ---------- */"));
  const L = vm.runInNewContext(code + "; ({ score: score, scoreFree: scoreFree, same: same })",
    { LOCI_WORDS: require("../apps/loci/words.js") });
  const list = ["dragon", "gnome", "knight", "fire"].map((word) => ({ word }));

  const back = L.scoreFree(list, ["fire", "knight", "gnome", "dragon"]);
  assert.ok(back.perfect && back.recalled === 4, "every word, written backwards, is not a perfect list");
  assert.ok(!L.score(list, ["fire", "knight", "gnome", "dragon"]).perfect, "in order, backwards should not be perfect");

  const again = L.scoreFree(list, ["fire", "fire", "fire", "pizza"]);
  assert.strictEqual(again.recalled, 1, "a word typed three times counted more than once");
  assert.deepStrictEqual([...again.wrong], ["pizza"], "a repeat was named as a word never shown, or the stranger was not");

  /* An exact spelling is not lost to a slip that also fits it: "witer" is one
     letter from both "water" and "wider", and typed first it would take
     "water" from the exact "water" typed after it, which is two letters from
     "wider" and would then find nothing. */
  const slips = L.scoreFree([{ word: "water" }, { word: "wider" }], ["witer", "water"]);
  assert.strictEqual(slips.recalled, 2, "a slip took the place of an exact spelling");
});

/*
 * Loci Span's typos: a slip is forgiven where it cannot be another word —
 * by length, and never when what was typed is itself a word of the lists.
 */
test("Loci Span forgives typos, swapped letters included, but not another word", () => {
  const vm = require("vm");
  const html = readFileSync(path.join(__dirname, "..", "apps", "loci", "index.html"), "utf8");
  const code = html.slice(html.indexOf("/* ---------- matching ---------- */"), html.indexOf("/* ---------- the session ---------- */"));
  const L = vm.runInNewContext(code + "; ({ same: same, scoreFree: scoreFree })", { LOCI_WORDS: require("../apps/loci/words.js") });
  for (const [typed, word] of [["fier", "fire"], ["Fire!", "fire"], ["dragons", "dragon"], ["lighthose", "lighthouse"], ["ligthose", "lighthouse"], ["gnmoe", "gnome"]]) {
    assert.ok(L.same(typed, word), `"${typed}" is not forgiven as ${word}`);
  }
  for (const [typed, word] of [["bta", "bat"], ["skull", "skill"], ["vanity", "sanity"], ["attitude", "aptitude"], ["ligthos", "lighthouse"], ["knight", ""]]) {
    assert.ok(!L.same(typed, word), `"${typed}" was taken for ${word}`);
  }
  const r = L.scoreFree([{ word: "fire" }, { word: "lighthouse" }], ["ligthose", "fier"]);
  assert.ok(r.perfect, "two typos, in any order, did not make a perfect list");
  assert.deepStrictEqual([...r.as], ["fier", "ligthose"], "what was typed for each word was not kept to show");
});

/*
 * Loci Span in German: the same five tiers, each word in one, enough of each
 * for a session; and the matcher folds umlauts, so "Baer" is Bär.
 */
test("Loci Span's German lists, and umlauts typed either way", () => {
  const W = require("../apps/loci/words-de.js");
  const where = new Map();
  for (const level of [1, 2, 3, 4, 5]) {
    const t = W.tiers[level];
    assert.ok(t.words.length >= 100, `German tier ${level} has only ${t.words.length} words`);
    for (const w of t.words) {
      assert.ok(/^[a-zäöü]+$/.test(w), `"${w}" is not one lower-case German word without ß`);
      assert.ok(!where.has(w), `"${w}" is in German tiers ${where.get(w)} and ${level}`);
      where.set(w, level);
    }
  }
  const vm = require("vm");
  const html = readFileSync(path.join(__dirname, "..", "apps", "loci", "index.html"), "utf8");
  const code = html.slice(html.indexOf("/* ---------- matching ---------- */"), html.indexOf("/* ---------- the session ---------- */"));
  const L = vm.runInNewContext(code + "; ({ same: same })", { LOCI_WORDS: require("../apps/loci/words.js"), LOCI_WORDS_DE: W });
  for (const [typed, word] of [["Baer", "Bär"], ["bär", "Bär"], ["Tuer", "Tür"], ["Krokodiel", "Krokodil"], ["Schmetterlnig", "Schmetterling"]]) {
    assert.ok(L.same(typed, word), `"${typed}" is not taken as ${word}`);
  }
  assert.ok(!L.same("Hai", "Hut"), "a different short word was forgiven");
});

/*
 * Synaesthesia in German: Ä Ö Ü each take their base letter's colour a shade
 * off, the 36 colours already learned are not touched, and the German words
 * and phrases are all writable with the symbols there are.
 */
test("Synaesthesia's German keeps the palette and shades the umlauts off their letters", () => {
  const vm = require("vm");
  const html = readFileSync(path.join(__dirname, "..", "apps", "synth", "index.html"), "utf8");
  const pick = (from, to) => html.slice(html.indexOf(from), html.indexOf(to));
  const ctx = { Math, Set };
  vm.runInNewContext(pick("const LETTERS =", "/* Label for a symbol's colour") + "; this.DC = DEFAULT_COLORS; this.shade = umlautShade;", ctx);
  const was = { A: "255,0,0", O: "255,162,0", U: "242,242,131", Z: "131,131,131", "0": "0,0,0" };
  for (const [k, v] of Object.entries(was)) assert.strictEqual(ctx.DC[k], v, `${k} changed colour`);
  assert.strictEqual(Object.keys(ctx.DC).length, 39, "not 36 colours and three umlauts");
  const hue = (rgb) => { const [r, g, b] = rgb.split(",").map(Number); return Math.atan2(Math.sqrt(3) * (g - b), 2 * r - g - b); };
  for (const [u, base] of [["Ä", "A"], ["Ö", "O"], ["Ü", "U"]]) {
    assert.notStrictEqual(ctx.DC[u], ctx.DC[base], `${u} is ${base}'s colour exactly`);
    assert.ok(Math.abs(hue(ctx.DC[u]) - hue(ctx.DC[base])) < 0.05, `${u} is not ${base}'s hue`);
  }

  const D = require("../apps/synth/words-de.js");
  for (const w of D.words) assert.ok(/^[A-Za-zÄÖÜäöü]+$/.test(w), `German word "${w}" has a symbol the trainer has not got`);

  /* The phrases, from the page's own grammar, in both languages. */
  for (const lang of ["en", "de"]) {
    const g = { Math, Set, SYNTH_DE: D, german: () => lang === "de", streak: 0, LEXICON: { 5: ["x"] } };
    vm.runInNewContext(pick("/* ---- Sentence grammar", "const RANKS").replace(/^(const|let) /gm, "var ") + "; this.draw = drawSentence;", g);
    const seen = [];
    for (let i = 0; i < 400; i++) {
      const p = g.draw();
      assert.ok(/^[A-Za-zÄÖÜäöü ]+$/.test(p), `${lang} phrase "${p}" has a symbol the trainer has not got`);
      assert.ok(p.length >= 16 && p.length <= 46, `${lang} phrase "${p}" is outside the length window`);
      /* A weak masculine after den or dem takes -en: "den Kometen", not "den Komet". */
      if (lang === "de") assert.ok(!/\b(den|dem|Im)( [a-zäöü]+)? (Komet|Obelisk|Falke|Astronom|Philosoph|Alchemist|Kartograf|Sextant)\b/.test(p), `"${p}" leaves a weak noun bare`);
      seen.push(p);
    }
    assert.ok(new Set(seen).size >= 395, `${lang}: only ${new Set(seen).size} distinct phrases in 400`);
  }

  /* Word mode: advanced vocabulary only, short at the start of a streak and
     long further in — read through the mode's own call, not just the drawer. */
  assert.ok(/mode === 'game-word'\)\s+qTyping\(drawAdvancedWord\(\)\)/.test(html), "word mode does not draw advanced vocabulary");
  for (const lang of ["en", "de"]) {
    const lengths = (streak) => {
      const g = { Math, Set, SYNTH_DE: D, german: () => lang === "de", streak, LEXICON: { 5: ["x"] } };
      vm.runInNewContext(pick("/* ---- Sentence grammar", "const RANKS").replace(/^(const|let) /gm, "var ") + "; this.draw = drawAdvancedWord; this.ADV = ADVANCED_EN;", g);
      const words = Array.from({ length: 200 }, () => g.draw());
      for (const w of words) assert.ok(/^[A-Za-zÄÖÜäöü]{5,16}$/.test(w), `${lang} word mode drew "${w}"`);
      if (lang === "en") assert.ok(words.some((w) => g.ADV.includes(w)), "word mode never drew from the advanced list");
      return words.map((w) => w.length);
    };
    assert.ok(Math.max(...lengths(0)) <= 7, `${lang}: a fresh streak already draws long words`);
    assert.ok(Math.max(...lengths(30)) >= 11, `${lang}: a long streak never reaches long words`);
  }
});

/*
 * Synaesthesia's time window pays for every symbol, a repeat at half, and
 * typing on top. It used to pay distinct symbols only, so a long phrase
 * earned what a short word did and timed out however well it was read.
 */
test("Synaesthesia's window grows with every symbol of a phrase, not only the distinct ones", () => {
  const vm = require("vm");
  const html = readFileSync(path.join(__dirname, "..", "apps", "synth", "index.html"), "utf8");
  const code = html.slice(html.indexOf("/* Every symbol in the current question"), html.indexOf("function startTimer"));
  const g = { Math, Set, String, accOf: () => 0.8, seenOf: () => 10, cur: null, maxTime: 800,
    modeCfg: { kind: "typing", base: 5000 } };
  vm.runInNewContext(code.replace(/^const /gm, "var ") + "; this.win = windowFor; this.demand = itemDemand;", g);
  const win = (text) => { g.cur = { answer: text, meta: null }; return g.win(); };

  assert.ok(win("abcabc") > win("abc"), "repeating letters bought no time");
  assert.ok(win("abcabc") - win("abc") < win("abcdef") - win("abc"), "a repeat cost as much as a new letter");
  const phrase = "Through ingenuity we reconcile the vineyards";
  /* Distinct letters and typing alone: what the old window paid, plus typing. Repeats must add to it. */
  const distinct = new Set(phrase.toUpperCase().replace(/[^A-Z]/g, "")).size;
  const alone = 5000 + 800 * distinct + phrase.length * 220;
  assert.ok(win(phrase) > alone, `a ${phrase.length}-character phrase gets ${win(phrase)} ms, no more than its ${distinct} distinct letters and typing (${alone})`);
  assert.ok(win(phrase) <= 120000, "the window has no ceiling");
  /* Typing is paid only where something is typed. */
  g.modeCfg = { kind: "quiz", base: 400 };
  g.cur = { answer: "A", meta: { char: "A" } };
  assert.strictEqual(g.win(), 400 + 800, "a single symbol is paid exactly one unit, no typing");
});

/*
 * DorsalFlow's visual programs, set by the player's thresholds: blocks start at
 * 0.5% contrast and never go above it, and the staircase settles below
 * awareness, at about 65% correct. Run on the bundle's own staircase code
 * against a model observer, with a seeded draw so the test cannot flake.
 */
test("DorsalFlow's visual staircase stays at or under 0.5% and settles near 65% correct", () => {
  const vm = require("vm");
  const src = readFileSync(path.join(__dirname, "..", "apps", "more", "dorsalflow", "assets", "dorsalflow.js"), "utf8");
  /* Both visual programs start each block on it (the writer), and the staircase reads it (the reader). */
  assert.strictEqual((src.match(/rotInit\(rot, o, VISUAL_STAIRCASE\)/g) || []).length, 2, "a visual program starts without the visual staircase");
  assert.ok(/if \(!rot\) return \{ c: 0, g: Hn\(o\[0\], base\), results: \[\] \};/.test(src), "a visual program's own session no longer opens on the staircase it is given");
  assert.strictEqual((src.match(/Hn\([A-Z], VISUAL_STAIRCASE\)/g) || []).length, 2, "a visual program's next block drops the visual staircase");
  assert.strictEqual((src.match(/rotStart\(rot, [A-Z], VISUAL_STAIRCASE, y\.current\)/g) || []).length, 2, "a visual program's next block in the rotation drops the visual staircase");
  const consts = src.slice(src.indexOf("  Lf = 1.35,"), src.indexOf("function Hn(e, t)")).replace(/^  Lf/, "var Lf");
  const rest = src.slice(src.indexOf("function Hn(e, t)"));
  const df = rest.slice(rest.indexOf("function Df(e, t)"));
  const ctx = { Math };
  vm.runInNewContext("var wu = 0.05;\n" + consts + "\n" + rest.slice(0, rest.indexOf("function Df(e, t)"))
    + df.slice(0, df.indexOf("\n}\n") + 3) + "; this.Hn = Hn; this.Pi = Pi; this.V = VISUAL_STAIRCASE;", ctx);

  let seed = 7;
  const rand = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
  const pc = (c) => 0.5 + 0.5 * (1 - Math.exp(-Math.pow(c / 0.0028, 2.2)));   // aware near 0.4%, above chance to ~0.15%
  let top = 0, n = 0, right = 0;
  for (let b = 0; b < 400; b++) {
    let st = ctx.Hn({}, ctx.V);
    while (!st.isComplete) {
      top = Math.max(top, st.currentContrast);
      const ok = rand() < pc(st.currentContrast);
      st = ctx.Pi(st, "L", ok ? "L" : "R").updatedState;
      if (st.totalTrials > 3) { n++; right += ok ? 1 : 0; }
    }
  }
  assert.ok(top <= 0.005 + 1e-12, `the staircase went to ${(top * 100).toFixed(3)}% contrast`);
  const acc = right / n;
  assert.ok(acc > 0.6 && acc < 0.72, `it settled at ${(acc * 100).toFixed(1)}% correct, not below awareness near 65%`);
});

/*
 * Mixed Memory: a run of sight-and-sound pairs, every pair its own trial. The
 * run's scoring loop is cut out of the bundle and replayed on the bundle's own
 * staircase: four pairs answered right, wrong, right, wrong from 5% contrast
 * step four times (3.70, 4.52, 4.52, 5.51) where one verdict for the run would
 * have stepped once, to 6.10.
 */
test("DorsalFlow's Mixed Memory scores each pair of a run as its own trial", () => {
  const vm = require("vm");
  const src = readFileSync(path.join(__dirname, "..", "apps", "more", "dorsalflow", "assets", "dorsalflow.js"), "utf8");
  assert.ok(/Array\.from\(\{ length: pairs \}/.test(src), "a Mixed Memory trial is not a run of the chosen number of pairs");
  const loop = src.slice(src.indexOf("            M = g;\n            for (let k = 0;"), src.indexOf("            F = right.every(Boolean);"));
  assert.ok(loop.length > 0, "the per-pair scoring loop is gone");
  const consts = src.slice(src.indexOf("  Lf = 1.35,"), src.indexOf("function Hn(e, t)")).replace(/^  Lf/, "var Lf");
  const rest = src.slice(src.indexOf("function Hn(e, t)"));
  const df = rest.slice(rest.indexOf("function Df(e, t)"));
  const ctx = { Math };
  vm.runInNewContext("var wu = 0.05;\n" + consts + "\n" + rest.slice(0, rest.indexOf("function Df(e, t)"))
    + df.slice(0, df.indexOf("\n}\n") + 3) + `
    this.score = function (seq, next) { var g = Hn({}); var seqRef = { current: seq }; var M;
      var shown = g.currentContrast; ${loop.replace(/seq\.current/g, "seqRef.current")} return M; };`, ctx);
  const M = ctx.score(["same", "same", "opposite", "same"], ["same", "opposite", "opposite", "opposite"]);
  assert.strictEqual(M.totalTrials, 4, `a run of four counted as ${M.totalTrials} trials`);
  assert.strictEqual(M.currentContrast.toFixed(4), "0.0551", `four pairs did not step four times (${(M.currentContrast * 100).toFixed(2)}%)`);
  assert.ok(M.history.every((h) => h.contrast === 0.05), "a pair is recorded at a contrast it was not shown at");
});

/*
 * And its backgrounds: always fine grain, which blends with the Gabor where a
 * coarse one never does, and moving static unless a program asks otherwise.
 */
test("DorsalFlow's backgrounds are fine-grained moving static", () => {
  const src = readFileSync(path.join(__dirname, "..", "apps", "more", "dorsalflow", "assets", "dorsalflow.js"), "utf8");
  const vm = require("vm");
  const grains = vm.runInNewContext("(" + src.slice(src.indexOf("  ef = [1, 2, 3, 4, 5]") + "  ef = ".length, src.indexOf("  Xe = [")).replace(/,\s*$/, "") + ")");
  assert.strictEqual(grains.length, 5, "a session no longer has five passes a frequency");
  assert.ok(grains.every((g) => g.scale === 1), "a block draws a grain coarser than 1px");
  assert.ok(/backgroundType: b = "dynamic-noise"/.test(src), "the default background is not moving static");
  assert.strictEqual((src.match(/const D = Math\.max\(1, Math\.min\(8, v\)\)/g) || []).length, 0, "a noise background still takes the program's grain");
});

/*
 * The trainers that wear the hub's look over their own. Each loads the
 * shared sheet first, so its own styles can build on the tokens; its own
 * styles next; and its hub-skin.css last, because the skin redefines the
 * page's own variables onto the tokens and a page style after it would
 * quietly win them back. theme.js then paints light or dark and the accent,
 * and watch() repaints when the hub changes either.
 *
 * Every trainer also ships as its own repository, where shared/ is not
 * beside it, so a token the skin names without a fallback would come out as
 * nothing at all there.
 */
const SKINNED = [
  "cct", "rrt", "vmt", "relations", "listening", "rnb", "loci", "ewmt", "aposner",
  "synth", "rotation", "precision",
  "more/dorsalflow", "more/dorsalflow/programs", "more/hallucination", "more/reader",
];

test("every skinned trainer loads the shared look first, its hub skin last, and follows the hub's mode", () => {
  for (const app of SKINNED) {
    const dir = path.join(__dirname, "..", "apps", app);
    const html = readFileSync(path.join(dir, "index.html"), "utf8");
    const head = html.slice(0, html.indexOf("</head>"));
    const sheets = [...head.matchAll(/<link[^>]*rel="stylesheet"[^>]*>|<style[\s>]/g)].map((m) => m[0]);

    assert.ok(sheets.length >= 2, `${app} has fewer than two stylesheets in its head`);
    const first = /href="((?:\.\.\/)+shared\/minimal\.css)(?:\?[^"]*)?"/.exec(sheets[0]);
    assert.ok(first, `${app} does not load shared/minimal.css as its first stylesheet`);
    /* Resolved as the built site lays it out: apps/<app> becomes <app>. */
    readFileSync(path.join(__dirname, "..", app, first[1]), "utf8");

    assert.ok(/href="(\.\/)?hub-skin\.css(\?[^"]*)?"/.test(sheets[sheets.length - 1]),
      `${app} has a stylesheet after hub-skin.css, or none, which would win back what the skin set`);

    const skinFile = [path.join(dir, "hub-skin.css"), path.join(dir, "public", "hub-skin.css")]
      .find((f) => { try { readFileSync(f); return true; } catch (e) { return false; } });
    assert.ok(skinFile, `${app} has no hub-skin.css`);
    const bare = readFileSync(skinFile, "utf8").replace(/\/\*[\s\S]*?\*\//g, "")
      .match(/var\(--mb-[\w-]+\)/g) || [];
    assert.deepStrictEqual(bare, [],
      `${app}'s skin names tokens with no fallback (${bare.slice(0, 3).join(", ")}), which are blank where shared/ is missing`);

    const theme = html.match(/<script src="([^"]*shared\/theme\.js)[^"]*"/);
    assert.ok(theme, `${app} does not load the hub's theme script`);
    readFileSync(path.join(__dirname, "..", app, theme[1]), "utf8");
    assert.ok(/HubTheme\.watch\(/.test(html), `${app} loads theme.js and never watches it`);
    assert.ok(!/HubTheme\.follow\(/.test(html), `${app} still follows the old sage hue shift`);
  }
});

/*
 * The more dorsal programs (more/dorsalflow/programs): the arithmetic each
 * program stands on, run from the very engine.js the page loads, with a
 * seeded draw so nothing here can flake.
 */
const plusEngine = () => {
  delete require.cache[require.resolve("../apps/more/dorsalflow/programs/engine.js")];
  return require("../apps/more/dorsalflow/programs/engine.js");
};
const seeded = (s) => () => ((s = (s * 1103515245 + 12345) % 2147483648) / 2147483648);

test("the programs' staircase settles at its target, moves the right way and stays in bounds", () => {
  const E = plusEngine(), rand = seeded(11);
  for (const target of [0.75, 0.65]) {
    /* A model observer whose accuracy grows with the value: threshold near 0.2. */
    const pc = (v) => 0.5 + 0.5 * (1 - Math.exp(-Math.pow(v / 0.2, 2)));
    let n = 0, right = 0, logs = 0;
    for (let b = 0; b < 200; b++) {
      const st = new E.Staircase({ start: 0.8, min: 0.01, max: 1, harder: -1, target, step: 0.15 });
      for (let t = 0; t < 80; t++) {
        const ok = rand() < pc(st.value);
        st.update(ok);
        if (t >= 20) { n++; right += ok ? 1 : 0; }
      }
      logs += Math.log(st.threshold());
    }
    /* Where this observer is right `target` of the time. */
    const th = Math.exp(logs / 200), want = 0.2 * Math.sqrt(-Math.log(2 - 2 * target));
    assert.ok(Math.abs(Math.log(th / want)) < 0.3, `thresholds average ${th.toFixed(3)}, not near the observer's ${want.toFixed(3)}`);
    assert.ok(Math.abs(right / n - target) < 0.03, `aimed at ${target}, settled at ${(right / n).toFixed(3)}`);
  }
  /* A right answer makes it harder: smaller where small is hard, larger where large is. */
  const down = new E.Staircase({ start: 1, min: 0.01, max: 2, harder: -1 }); down.update(true);
  assert.ok(down.value < 1, "a right answer did not make a 'smaller is harder' staircase smaller");
  const up = new E.Staircase({ start: 5, min: 1, max: 30, harder: 1 }); up.update(true);
  assert.ok(up.value > 5, "a right answer did not make a 'larger is harder' staircase larger");
  up.update(false); up.update(false);
  assert.ok(up.value < 5 * Math.exp(0.24) && up.value >= 1, "errors did not bring a 'larger is harder' staircase back down");
  const pinned = new E.Staircase({ start: 0.9, min: 0.5, max: 1, harder: -1 });
  for (let i = 0; i < 20; i++) pinned.update(false);
  assert.strictEqual(pinned.value, 1, "the staircase went past its ceiling");
  for (let i = 0; i < 60; i++) pinned.update(true);
  assert.strictEqual(pinned.value, 0.5, "the staircase went past its floor");
});

test("global motion: the coherent share is the setting, and only it carries the direction", () => {
  const E = plusEngine(), rand = seeded(3);
  for (const c of [0.05, 0.3, 0.8]) {
    const dots = E.makeDots(400, 200, rand);
    let signal = 0, frames = 200, dx = 0, kept = 0;
    for (let f = 0; f < frames; f++) {
      const before = dots.map((d) => [d.x, d.age]);
      signal += E.stepDots(dots, { coherence: c, direction: 0, speed: 2, radius: 200, lifetime: 6 }, rand);
      /* Net drift of the dots that neither wrapped nor were reborn this frame. */
      dots.forEach((d, i) => { const m = d.x - before[i][0]; if (Math.abs(m) <= 2 + 1e-9) { dx += m; kept++; } });
    }
    const share = signal / (frames * dots.length);
    assert.ok(Math.abs(share - c) < 0.02, `coherence ${c} moved ${share.toFixed(3)} of the dots together`);
    const drift = dx / kept;
    assert.ok(Math.abs(drift - 2 * c) < 0.1, `coherence ${c} drifted ${drift.toFixed(3)} px a frame, not ${2 * c}`);
  }
  const dots = E.makeDots(300, 100, rand);
  for (let f = 0; f < 100; f++) E.stepDots(dots, { coherence: 0.5, direction: 1, speed: 5, radius: 100, lifetime: 6 }, rand);
  assert.ok(dots.every((d) => Math.hypot(d.x, d.y) <= 100 + 1e-9), "a dot left the aperture");
});

test("the useful field of view: eight places, clear of the triangles, timed in whole frames", () => {
  const E = plusEngine(), ecc = 300, places = E.ufovPlaces(ecc), distr = E.ufovDistractors(ecc);
  assert.strictEqual(places.length, 8);
  places.forEach((p, k) => {
    assert.strictEqual(p.k, k);
    assert.ok(Math.abs(Math.hypot(p.x, p.y) - ecc) < 1e-9, `place ${k + 1} is off the ring`);
    places.forEach((q, j) => { if (j !== k) assert.ok(Math.hypot(p.x - q.x, p.y - q.y) > 0.7 * ecc, "two places crowd each other"); });
    assert.ok(distr.every((d) => Math.hypot(d.x - p.x, d.y - p.y) > 0.15 * ecc), `a triangle sits on place ${k + 1}`);
  });
  assert.ok(Math.abs(places[0].y) < 1e-9 && places[0].x > 0, "place 1 is not to the right");
  assert.ok(places[2].y < 0, "place 3 is not above (y grows downward on the screen)");
  assert.strictEqual(distr.length, 40);
  assert.strictEqual(E.framesFor(50, 1000 / 60), 3);
  assert.strictEqual(E.framesFor(1, 1000 / 60), 1, "a display shorter than a frame must still be one frame");
  assert.strictEqual(E.framesFor(300, 1000 / 120), 36);
});

test("heading: flow dots stream away from the focus, noise dots at the same speed any way", () => {
  const E = plusEngine(), rand = seeded(5), foe = 40;
  const dots = Array.from({ length: 500 }, () => ({ x: (rand() - 0.5) * 300, y: (rand() - 0.5) * 300, age: 0 }));
  const before = dots.map((d) => ({ x: d.x, y: d.y }));
  E.stepFlow(dots, { foe, rate: 0.02, noise: 0, radius: 1e6, lifetime: 100 }, rand);
  dots.forEach((d, i) => {
    const rx = before[i].x - foe, ry = before[i].y, mx = d.x - before[i].x, my = d.y - before[i].y;
    assert.ok(Math.abs(mx * ry - my * rx) < 1e-6 && mx * rx + my * ry >= 0, "a flow dot did not move straight out from the focus");
    assert.ok(Math.abs(Math.hypot(mx, my) - 0.02 * Math.hypot(rx, ry)) < 1e-9, "a flow dot's speed does not grow with distance");
  });
  const noisy = before.map((d) => ({ x: d.x, y: d.y, age: 0 }));
  E.stepFlow(noisy, { foe, rate: 0.02, noise: 1, radius: 1e6, lifetime: 100 }, rand);
  let out = 0, ux = 0, uy = 0;
  noisy.forEach((d, i) => {
    const rx = before[i].x - foe, ry = before[i].y, mx = d.x - before[i].x, my = d.y - before[i].y;
    assert.ok(Math.abs(Math.hypot(mx, my) - 0.02 * Math.hypot(rx, ry)) < 1e-9, "a noise dot's speed gives it away");
    if (mx * rx + my * ry > 0) out++;
    const m = Math.hypot(mx, my); ux += mx / m; uy += my / m;
  });
  assert.ok(Math.hypot(ux, uy) / 500 < 0.12, "noise dots lean one way");
  assert.ok(out > 200 && out < 300, `noise dots went outward ${out} times in 500: they are not random`);
});

test("speed: the pair differs by the Weber fraction, and neither base nor duration gives it away", () => {
  const E = plusEngine(), rand = seeded(9);
  let first = 0;
  const bases = [];
  for (let i = 0; i < 400; i++) {
    const p = E.speedPair(0.2, rand), f = p.speeds[p.faster], s = p.speeds[1 - p.faster];
    assert.ok(Math.abs(f / s - 1.2) < 1e-9, `the speeds are ${f / s} apart, not 1.2`);
    p.durations.forEach((d) => assert.ok(d >= 320 && d <= 480, `a duration of ${d} ms`));
    if (p.faster === 0) first++;
    bases.push(Math.sqrt(f * s));
  }
  assert.ok(first > 160 && first < 240, `the first was faster ${first} times in 400`);
  assert.ok(Math.min(...bases) < 3.5 && Math.max(...bases) > 7.5, "the base speed does not rove");
});

test("tracking: discs stay in the box and never overlap", () => {
  const E = plusEngine(), rand = seeded(13), size = 12, w = 400, h = 400;
  const discs = E.makeDiscs(8, w, h, size, rand);
  assert.strictEqual(discs.length, 8);
  let closest = Infinity;
  for (let f = 0; f < 3000; f++) {
    E.stepDiscs(discs, { speed: 4, size, w, h }, rand);
    discs.forEach((d) => assert.ok(d.x >= size - 1e-9 && d.x <= w - size + 1e-9 && d.y >= size - 1e-9 && d.y <= h - size + 1e-9, "a disc left the box"));
    for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) closest = Math.min(closest, Math.hypot(discs[i].x - discs[j].x, discs[i].y - discs[j].y));
  }
  assert.ok(closest > 1.6 * size, `two discs came within ${closest.toFixed(1)} px, overlapping`);
});

test("the walker: mirrored by facing, built like a body, and its noise moves like its joints", () => {
  const E = plusEngine(), rand = seeded(17);
  let shin = 0, forearm = 0;
  for (let i = 0; i < 100; i++) {
    const r = E.walker(i / 100, 1), l = E.walker(i / 100, -1);
    E.JOINTS.forEach((j) => {
      assert.ok(Math.abs(r[j].x + l[j].x) < 1e-12 && Math.abs(r[j].y - l[j].y) < 1e-12, `${j} is not mirrored`);
    });
    assert.ok(r.head.y < r.shoulderL.y && r.shoulderL.y < r.hipL.y && r.hipL.y < r.kneeL.y && r.kneeL.y < r.ankleL.y, "the body is out of order");
    shin += r.ankleL.x - r.kneeL.x; forearm += r.wristL.x - r.elbowL.x;
  }
  /* What facing is: the shins trail the knees and the forearms swing ahead of the elbows. */
  assert.ok(shin < -1 && forearm > 1, "the walker's facing is not in how its limbs bend");
  const noise = E.makeNoiseDots(50, 1.6, rand);
  noise.forEach((d) => {
    const at0 = E.noiseDotAt(d, 0);
    assert.ok(Math.abs(at0.x - d.x) < 1e-12 && Math.abs(at0.y - d.y) < 1e-12, "a noise dot does not start where it was placed");
    const t = 0.37, a = E.walker((d.phase + t) % 1, d.facing)[d.joint], b = E.walker(d.phase, d.facing)[d.joint], p = E.noiseDotAt(d, t);
    assert.ok(Math.abs(p.x - d.x - (a.x - b.x)) < 1e-12 && Math.abs(p.y - d.y - (a.y - b.y)) < 1e-12, "a noise dot does not move as its joint does");
  });
  assert.ok(new Set(noise.map((d) => d.facing)).size === 2, "the noise all faces one way, which would give the walker away");
});

test("time to contact: the disc's size says exactly when it arrives", () => {
  const E = plusEngine();
  assert.strictEqual(E.loomSize(10, 2000, 0), 10);
  for (const t of [0, 400, 1200, 1900]) {
    const h = 1e-3, s = E.loomSize(10, 2000, t), rate = (E.loomSize(10, 2000, t + h) - E.loomSize(10, 2000, t - h)) / (2 * h);
    assert.ok(Math.abs(s / rate - (2000 - t)) < 1e-3 * (2000 - t), `tau at ${t} ms is ${s / rate}, not ${2000 - t}`);
  }
});

test("the programs page is reached from DorsalFlow and runs on its own engine", () => {
  const base = path.join(__dirname, "..", "apps", "more", "dorsalflow");
  const bundle = readFileSync(path.join(base, "assets", "dorsalflow.js"), "utf8");
  assert.ok(/programsCard\(\),/.test(bundle) && /href: "programs\/"/.test(bundle), "DorsalFlow's dashboard does not link the programs");
  const html = readFileSync(path.join(base, "programs", "index.html"), "utf8");
  const engine = html.indexOf('<script src="engine.js">'), programs = html.indexOf('<script src="programs.js">');
  assert.ok(engine > 0 && programs > engine, "programs.js must load after engine.js");
  assert.ok(/HubTheme\.watch\(/.test(html), "the programs page does not follow the hub's light or dark");
  const src = readFileSync(path.join(base, "programs", "programs.js"), "utf8");
  for (const id of ["coherence", "ufov", "flow", "speed", "mot", "walker", "contact"]) {
    assert.ok(src.includes(`id: "${id}"`), `the ${id} program is missing`);
  }
  /* The session record's writer and its readers agree on the key and the fields. */
  assert.ok(/STORE = "dorsalflow_programs_v1"/.test(src));
  for (const f of ["program", "threshold", "right", "items", "trials"]) assert.ok(new RegExp(`\\b${f}: `).test(src), `sessions are saved without ${f}`);
  assert.ok(/s\.right \/ Math\.max\(1, s\.items\)/.test(src) && /p\.show\(s\.threshold\)/.test(src), "the history does not read what the session saved");
});

/*
 * Loci Span's goal is a length at a pace: fifty words, in order, at three
 * seconds a word or faster. A list at five seconds or in any order counts
 * toward nothing but the "any pace" figure. And a session of fifty-word lists
 * drawn from one tier never repeats a word: the tier borrows before it starts over.
 */
test("Loci Span's goal counts only in-order lists at the goal's pace, and long lists never repeat a word", () => {
  const vm = require("vm");
  const html = readFileSync(path.join(__dirname, "..", "apps", "loci", "index.html"), "utf8");
  const code = html.slice(html.indexOf("function deutsch()"), html.indexOf("/* ---------- matching ---------- */"));
  const sessions = [];
  const L = vm.runInNewContext(code.replace(/var \$ = function[^\n]*\n/, "").replace(/var settings = [^\n]*\n/, "var settings = { lang: 'en' };\n")
    + "; ({ best: best, draw: draw, GOAL: GOAL, GOAL_RATE: GOAL_RATE, reset: function () { unused = null; } })",
    { LOCI_WORDS: require("../apps/loci/words.js"), Math, record: () => ({ sessions }) });
  assert.strictEqual(L.GOAL, 50); assert.strictEqual(L.GOAL_RATE, 3);
  sessions.push({ settings: { rate: 5, order: "serial" }, extra: { longestPerfect: 30 } });
  sessions.push({ settings: { rate: 2.5, order: "free" }, extra: { longestPerfect: 40 } });
  assert.strictEqual(L.best(), 0, "a slow list or an any-order list counted toward the goal");
  assert.strictEqual(L.best(true), 30, "the any-pace best does not count in-order lists at any pace");
  sessions.push({ settings: { rate: 3, order: "serial" }, extra: { longestPerfect: 22 } });
  assert.strictEqual(L.best(), 22, "a list at exactly the goal's pace did not count");

  for (const level of [0, 1, 3, 5]) {
    L.reset();
    const seen = new Set();
    for (let i = 0; i < 600; i++) {
      const w = L.draw(level).word;
      assert.ok(!seen.has(w), `"${w}" came back after ${i} words from tier ${level || "mixed"}`);
      seen.add(w);
    }
  }
  L.reset();
  const tiers = new Map(require("../apps/loci/words.js").tiers.slice(1).flatMap((t) => t.words.map((w) => [w, t.level])));
  const first = Array.from({ length: 100 }, () => L.draw(4));
  assert.ok(first.every((d) => d.tier === 4 && tiers.get(d.word) === 4), "a tier borrowed while it still had words");
  const next = Array.from({ length: 60 }, () => L.draw(4));
  assert.ok(next.every((d) => tiers.get(d.word) === d.tier && Math.abs(d.tier - 4) <= 1), "a spent tier did not borrow from its neighbours");
});

/*
 * DorsalFlow's rotation: every mode in turns, run on the bundle's own
 * staircase and the rotation's own helpers, cut out of the bundle.
 */
const dorsalRotation = () => {
  const vm = require("vm");
  const src = readFileSync(path.join(__dirname, "..", "apps", "more", "dorsalflow", "assets", "dorsalflow.js"), "utf8");
  const consts = src.slice(src.indexOf("  Lf = 1.35,"), src.indexOf("function Hn(e, t)")).replace(/^  Lf/, "var Lf");
  const rest = src.slice(src.indexOf("function Hn(e, t)"));
  const df = rest.slice(rest.indexOf("function Df(e, t)"));
  const next = src.slice(src.indexOf("function nextProgress(t, f)"));
  const ctx = { Math, Date, Number, Array, JSON, Ti: 0.01, AV_LEVEL_KEY: { "av-flow": "currentMixedLevel", "av-two-step": "currentMixedMemLevel" } };
  vm.runInNewContext("var wu = 0.05;\n" + consts + "\n" + rest.slice(0, rest.indexOf("function Df(e, t)"))
    + df.slice(0, df.indexOf("\n}\n") + 3) + next.slice(0, next.indexOf("\n}\n") + 3)
    + "; Object.assign(this, { Hn, Pi, Df, V: VISUAL_STAIRCASE, rotSeed, rotStart, rotInit, rotSpent, dfRecord, nextProgress, ROT_MIN_BLOCK });", ctx);
  return { ctx, src };
};

test("DorsalFlow's rotation starts each block at the player's own last threshold, and resumes a turn as it stood", () => {
  const { ctx: D } = dorsalRotation();
  const cond = (id, f) => ({ id, testSpatialFreqCpd: f });
  const sessions = [
    { mode: "motion", results: [{ conditionId: "a", testSpatialFreqCpd: 1, contrastThreshold: 0.004 }, { conditionId: "b", testSpatialFreqCpd: 2, contrastThreshold: 0.003 }] },
    { mode: "audio-flow", results: [{ conditionId: "c", testSpatialFreqCpd: 1, contrastThreshold: 0.02 }] },
    { mode: "motion", results: [{ conditionId: "z", testSpatialFreqCpd: 1, contrastThreshold: 0.0035 }] },
  ];
  const seed = D.rotSeed("motion", sessions);
  assert.strictEqual(seed(cond("a", 1), []), 0.0035, "the most recent session's same band does not come before an older same condition");
  assert.strictEqual(seed(cond("b", 2), []), 0.003);
  assert.strictEqual(seed(cond("c", 1), [{ conditionId: "x", testSpatialFreqCpd: 1, contrastThreshold: 0.0028 }]), 0.0028, "this rotation's own block does not come first");
  assert.strictEqual(seed(cond("q", 0.5), []), 0, "a seed was invented where the player has none");
  assert.strictEqual(D.rotSeed("audio-flow", sessions)(cond("a", 1), []), 0.02, "another mode's thresholds were used");

  const rot = { seed: () => 0.003, budget: 10, count() {} };
  const st = D.rotStart(rot, cond("a", 1), D.V, []);
  assert.strictEqual(st.currentContrast, 0.003);
  assert.ok(st.hasHadFirstError, "a seeded block still takes the fast first descent");
  assert.ok(st.weighted && st.ceiling === 0.005, "a seeded visual block lost the visual staircase");
  assert.strictEqual(D.rotStart({ ...rot, seed: () => 0.02 }, cond("a", 1), D.V, []).currentContrast, 0.005, "a seed above the ceiling was not held to it");
  const fresh = D.rotStart({ ...rot, seed: () => 0 }, cond("a", 1), D.V, []);
  assert.ok(fresh.currentContrast === 0.005 && !fresh.hasHadFirstError, "with no threshold it should start as its own session does");

  const o = [cond("a", 0.25), cond("b", 0.5), cond("c", 1)];
  const mid = { ...D.Hn(o[1], D.V), currentContrast: 0.0031, totalTrials: 7 };
  const back = D.rotInit({ ...rot, resume: { c: 1, g: mid, results: [{ x: 1 }] } }, o, D.V);
  assert.ok(back.c === 1 && back.g === mid && back.results.length === 1, "a turn does not resume the staircase as it stood");
  const later = D.rotInit({ ...rot, resume: { c: 2, g: null, results: [] } }, o, D.V);
  assert.ok(later.c === 2 && later.g.condition === o[2] && later.g.currentContrast === 0.003, "a new rotation does not start where the last one stopped");
  assert.strictEqual(D.rotInit(null, o, D.V).g.currentContrast, 0.005, "a mode's own session changed");

  let counted = 0;
  const turn = { current: 0 }, r2 = { budget: 9, count: (n) => (counted += n) };
  const spent = [];
  for (let i = 0; i < 4; i++) spent.push(D.rotSpent(r2, turn, 3));
  assert.deepStrictEqual(spent, [false, false, true, true], "a turn did not end on its last trial");
  assert.strictEqual(counted, 12);
  assert.strictEqual(D.rotSpent(null, { current: 0 }, 50), false, "a mode's own session was cut into turns");
});

test("DorsalFlow's rotation spends more of its trials at the player's level than the standard blocks do", () => {
  const { ctx: D } = dorsalRotation();
  let s = 21;
  const rand = () => ((s = (s * 1103515245 + 12345) % 2147483648) / 2147483648);
  /* The observer of the staircase test: aware near 0.4%, at 65% right near 0.25%. */
  const pc = (c) => 0.5 + 0.5 * (1 - Math.exp(-Math.pow(c / 0.0028, 2.2)));
  const ideal = 0.0028 * Math.pow(-Math.log(0.7), 1 / 2.2);
  const near = (c) => Math.abs(Math.log(c / ideal)) < Math.log(1.25);
  const run = (rotation) => {
    let at = 0, n = 0, last = 0;
    for (let b = 0; b < 300; b++) {
      const cond = { id: "k", testSpatialFreqCpd: 1 };
      let st = rotation && last ? D.rotStart({ seed: () => last }, cond, D.V, []) : D.Hn(cond, D.V);
      while (!st.isComplete) {
        n++; if (near(st.currentContrast)) at++;
        st = D.Pi(st, "L", rand() < pc(st.currentContrast) ? "L" : "R").updatedState;
      }
      last = st.finalThreshold;
    }
    return at / n;
  };
  const standard = run(false), rotation = run(true);
  assert.ok(rotation > standard + 0.08, `trials within 25% of the ideal contrast: ${(rotation * 100).toFixed(1)}% in the rotation, ${(standard * 100).toFixed(1)}% in standard blocks`);
});

test("DorsalFlow's rotation saves every mode at once without losing a level step, and is wired in", () => {
  const { ctx: D, src } = dorsalRotation();
  const p0 = { currentMotionLevel: 3, currentTwoStepLevel: 2, currentAudioLevel: 4, replicationsAtCurrentLevel: 1 };
  const pass = (mode) => ({ mode, passedLevel: true });
  let p = p0;
  for (const m of ["motion", "audio-flow", "av-two-step"]) p = D.nextProgress(p, pass(m));
  assert.deepStrictEqual([p.currentMotionLevel, p.currentAudioLevel, p.currentMixedMemLevel, p.currentTwoStepLevel], [4, 5, 2, 2]);
  assert.strictEqual(D.nextProgress(p0, { mode: "motion", passedLevel: false }).replicationsAtCurrentLevel, 2);
  assert.ok(/kMany = \(list\) => \{\s*let j = t;\s*\(list\.forEach\(\(f\) => \{\s*\(Xo\(f\), \(j = nextProgress\(j, f\)\)\);/.test(src),
    "the rotation's records are not each stepped on the one before");
  const rec = D.dfRecord("motion", 3, [{ testSpatialFreqCpd: 2, contrastThreshold: 0.008, contrastSensitivity: 125 }]);
  assert.ok(rec.mode === "motion" && rec.passedLevel && rec.meanCSByFreq[2] === 125 && rec.rotation, "a rotation's record is not a session of its mode");
  assert.ok(!D.dfRecord("motion", 3, [{ testSpatialFreqCpd: 1, contrastThreshold: 0.003, contrastSensitivity: 333 }]).passedLevel,
    "a record without the 2 cpd blocks passed the level");

  const starts = ["  AfSession = (", "const AvSession = (", "const Rf = (", "  Af = (", "  If = ("].map((x) => src.indexOf(x));
  assert.ok(starts.every((x, i) => x > 0 && (i === 0 || x > starts[i - 1])), "the sessions moved");
  for (const [i, name] of ["AfSession", "AvSession", "Rf", "Af"].entries()) {
    const body = src.slice(starts[i], starts[i + 1]);
    assert.ok(/rotation: rot/.test(body) && /rotInit\(rot, o/.test(body) && /rotSpent\(rot, turn, /.test(body) && /rot\.onEnd\(/.test(body),
      `${name} does not take its turn in the rotation`);
  }
  assert.ok(/rotSpent\(rot, turn, mem \? seq\.current\.length : 1\)/.test(src), "a run of Mixed Memory is not counted as its pairs");
  assert.ok(/rotationCard\(i\),/.test(src) && /o === "rotation" &&\s*r\.jsx\(RotationSession/.test(src) && /f === "rotation"\s*\? c\("rotation"\)/.test(src),
    "the dashboard does not reach the rotation");
  assert.strictEqual(D.ROT_MIN_BLOCK, 6);
});

/*
 * Relational n-back's spoken letters. The first set had F, L and X — "eh-f",
 * "eh-l", "eh-ks" — which synthetic speech says as one vowel with a faint end:
 * heard as one letter at three pitches. And the clips were trimmed into the
 * sound, so some came out as no letter at all.
 */
test("Relational n-back's spoken letters: every voice says every letter, and no two differ only at the end", () => {
  const dir = path.join(__dirname, "..", "apps", "rnb");
  const constants = readFileSync(path.join(dir, "js", "constants.js"), "utf8");
  const keys = JSON.parse(constants.match(/const LETTER_KEYS = (\[[^\]]*\]);/)[1].replace(/'/g, '"'));
  const voices = Object.keys(new Function(constants.match(/const LETTER_VOICES = (\{[^}]*\});/)[0] + "; return LETTER_VOICES;")());
  const audio = new Function(readFileSync(path.join(dir, "js", "letter-audio.js"), "utf8") + "; return LETTER_AUDIO;")();
  assert.strictEqual(keys.length, 8);
  assert.deepStrictEqual(Object.keys(audio).sort(), voices.slice().sort(), "a voice offered has no clips, or clips have no voice");
  const seen = new Set();
  for (const v of voices) {
    assert.deepStrictEqual(Object.keys(audio[v]).sort(), keys.slice().sort(), `${v} does not say exactly the letters in play`);
    for (const L of keys) {
      const b = Buffer.from(audio[v][L], "base64");
      assert.ok(b.slice(0, 3).toString() === "ID3" || (b[0] === 0xff && (b[1] & 0xe0) === 0xe0), `${v}/${L} is not an MP3`);
      assert.ok(!seen.has(audio[v][L]), `${v}/${L} is another clip's copy`);
      seen.add(audio[v][L]);
    }
  }
  /* How flite says each letter on its own (flite -ps): onset, vowel, syllables. */
  const say = {
    A: ["", "ey", 1], B: ["b", "iy", 1], C: ["s", "iy", 1], D: ["d", "iy", 1], E: ["", "iy", 1], F: ["", "eh", 1],
    G: ["jh", "iy", 1], H: ["", "ey", 1], I: ["", "ay", 1], J: ["jh", "ey", 1], K: ["k", "ey", 1], L: ["", "eh", 1],
    M: ["", "eh", 1], N: ["", "eh", 1], O: ["", "ow", 1], P: ["p", "iy", 1], Q: ["k y", "uw", 1], R: ["", "aa", 1],
    S: ["", "eh", 1], T: ["t", "iy", 1], U: ["y", "uw", 1], V: ["v", "iy", 1], W: ["d", "ah", 3], X: ["", "eh", 1],
    Y: ["w", "ay", 1], Z: ["z", "iy", 1],
  };
  for (let i = 0; i < keys.length; i++) for (let j = i + 1; j < keys.length; j++) {
    const a = say[keys[i]], b = say[keys[j]];
    assert.ok(!(a[2] === 1 && b[2] === 1 && a[0] === b[0] && a[1] === b[1]),
      `${keys[i]} and ${keys[j]} are one vowel with nothing before it to tell them apart`);
  }
  /* The renderer trims silence only, and the Synthetic voice has its high frequencies. */
  const render = readFileSync(path.join(dir, "tools", "render-letters.mjs"), "utf8");
  assert.ok(/v > peak - 45/.test(render) && /kal: "kal16"/.test(render), "the renderer cuts into the sound again, or renders the 8 kHz voice");
});

test("the field of view's shapes: new every trial, clearly apart, and the right answer among four", () => {
  /* mulberry32: `seeded` above repeats itself after some ten thousand draws,
     which over sixty trials of nine shapes each would bring shapes back. */
  let m = 23;
  const rand = () => {
    m = (m + 0x6d2b79f5) | 0;
    let t = Math.imul(m ^ (m >>> 15), 1 | m);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const E = plusEngine();
  const seen = new Set();
  for (let t = 0; t < 60; t++) {
    const u = E.ufovShapes(rand);
    const all = [u.centre, u.target, u.distractor, ...u.centreChoice.options, ...u.targetChoice.options];
    const distinct = [...new Set(all)];
    assert.strictEqual(distinct.length, 9, "a trial's shapes are not nine different ones");
    for (let i = 0; i < distinct.length; i++) for (let j = i + 1; j < distinct.length; j++)
      assert.ok(E.shapeDistance(distinct[i], distinct[j]) >= E.SHAPE_APART, "two shapes in one trial are near-twins");
    assert.strictEqual(u.centreChoice.options.length, 4); assert.strictEqual(u.targetChoice.options.length, 4);
    assert.strictEqual(u.centreChoice.options[u.centreChoice.answer], u.centre, "the centre's right answer is not among its choices");
    assert.strictEqual(u.targetChoice.options[u.targetChoice.answer], u.target, "the odd one's right answer is not among its choices");
    assert.ok(!u.targetChoice.options.includes(u.distractor), "the distractor is offered as the odd one");
    for (const sh of distinct) assert.ok(Math.abs(Math.max(...sh.map(([x, y]) => Math.hypot(x, y))) - 1) < 1e-9, "a shape's size says something");
    for (const sh of [u.centre, u.target, u.distractor]) {
      const key = JSON.stringify(sh);
      assert.ok(!seen.has(key), "a shape came back in a later trial");
      seen.add(key);
    }
  }
  const a = E.randomShape(rand), b = E.randomShape(rand);
  assert.strictEqual(E.shapeDistance(a, a), 0);
  /* Worked by hand: the left half and the top half of a square share a quarter
     of it and cover three quarters, so they are 1 − 1/3 apart. */
  const left = [[-1, -1], [0, -1], [0, 1], [-1, 1]], top = [[-1, -1], [1, -1], [1, 0], [-1, 0]];
  assert.ok(Math.abs(E.shapeDistance(left, top) - 2 / 3) < 1e-9, `the distance of two half squares is ${E.shapeDistance(left, top)}`);
  assert.ok(Math.abs(E.shapeDistance(a, b) - E.shapeDistance(b, a)) < 1e-12);
  /* Where the answer sits is not a pattern either. */
  const at = [0, 0, 0, 0];
  for (let t = 0; t < 400; t++) at[E.ufovShapes(rand).centreChoice.answer]++;
  assert.ok(at.every((n) => n > 70 && n < 130), `the right answer sat at ${at.join("/")} of 400`);
});

test("the field of view asks for the shapes, not a place, and every program can take a turn in DorsalFlow's rotation", () => {
  const base = path.join(__dirname, "..", "apps", "more", "dorsalflow");
  const src = readFileSync(path.join(base, "programs", "programs.js"), "utf8");
  const ufov = src.slice(src.indexOf('id: "ufov"'), src.indexOf('id: "flow"'));
  assert.ok(/E\.ufovShapes\(rand\)/.test(ufov) && (ufov.match(/await choose\(/g) || []).length === 2, "the field of view does not ask for both shapes");
  assert.ok(!/vehicle|spokes|clicks\(/.test(ufov), "the field of view still asks for cars or a place");
  assert.ok(/labels: \["centre", "periphery"\]/.test(ufov));
  assert.ok(/places\.filter\(function \(q\) \{ return q\.k !== where; \}\)/.test(ufov), "the odd one does not hide among the distractor at its own ring");
  assert.ok(/window\.DorsalPrograms = \{ PROGRAMS: PROGRAMS, turn: turn, finish: finish \}/.test(src), "the programs cannot take a turn");
  assert.ok(/fresh\(p, lastThreshold\(p\)\)/.test(src) && /st\.erred = true/.test(src), "a program's first turn does not start at the player's level");
  assert.ok(/runSession[\s\S]{0,200}fresh\(p, 0\)/.test(src), "a program's own session changed where it starts");

  const bundle = readFileSync(path.join(base, "assets", "dorsalflow.js"), "utf8");
  const ids = [...bundle.matchAll(/\{ id: "p-(\w+)", name: "[^"]+", prog: "(\w+)" \}/g)];
  assert.deepStrictEqual(ids.map((m) => m[2]).sort(), ["coherence", "contact", "flow", "mot", "speed", "ufov", "walker"], "a program is missing from the rotation");
  assert.ok(ids.every((m) => m[1] === m[2]));
  for (const id of ids.map((m) => m[2])) assert.ok(src.includes(`id: "${id}"`), `the rotation names a program, ${id}, the page does not have`);

  /* A choice saved before the programs joined keeps what it chose and gains them. */
  const vm = require("vm");
  const helpers = bundle.slice(bundle.indexOf("const ROT_KEY"), bundle.indexOf("function rotConditions(mode)"));
  const store = {};
  const ctx = { JSON, Math, Number, Array, localStorage: { getItem: (k) => store[k] ?? null, setItem: (k, v) => (store[k] = v) } };
  vm.runInNewContext(helpers + "; this.rotLoad = rotLoad; this.rotSave = rotSave;", ctx);
  store["mindbuild.dorsalflow.rotation"] = JSON.stringify({ modes: ["motion", "audio-flow"], budget: 12, at: {} });
  const old = ctx.rotLoad();
  assert.ok(old.modes.includes("motion") && old.modes.includes("audio-flow") && !old.modes.includes("av-flow"), "an old choice was not kept");
  assert.ok(ids.every((m) => old.modes.includes("p-" + m[2])), "the programs did not join an old choice");
  ctx.rotSave({ ...old, modes: ["motion", "p-ufov"] });
  assert.deepStrictEqual([...ctx.rotLoad().modes], ["motion", "p-ufov"], "a choice made with the programs offered is not kept as made");
});

/* ------------------------------------------------------------------ */

for (const [name, fn] of cases) {
  try { fn(); passed++; console.log(`  ok  ${name}`); }
  catch (e) { console.error(`FAIL  ${name}\n      ${e.message}`); process.exitCode = 1; }
}
console.log(`\n${passed}/${cases.length} passed`);
