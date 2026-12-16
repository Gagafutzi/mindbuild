#!/usr/bin/env node
/*
 * Everything Listen can say, collected from the generators themselves.
 *
 *   npx tsc -p tsconfig.node.json && node tools/listen-phrases.mjs
 *
 * Builds a few hundred items of every Listen mode at every premise count, with
 * meta-relations on and off, through the same code the page calls
 * (generators/listen.ts), and writes every phrase and name they use to
 * src/assets/listen/phrases.json. tools/listen-voice.py records that list.
 *
 * Sampled, so a rare wording could be missed; it keeps going until a full
 * round of every mode turns up nothing new, and tests/listen.test.ts checks a
 * fresh sample against the list. The page refuses an item with a phrase that
 * has no recording rather than reading around it.
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, "..");
/* The compiled modules import each other as "src/app/…", which resolves only
   from .tmp-tests, as the suite runs them (NODE_PATH in package.json). */
process.env.NODE_PATH = path.join(root, ".tmp-tests");
createRequire(import.meta.url)("node:module").Module._initPaths();
const require = createRequire(import.meta.url);
const built = path.join(root, ".tmp-tests", "src", "app", "syllogimous");
const L = require(path.join(built, "utils", "listen.utils.js"));
const G = require(path.join(built, "generators", "listen.js"));
const S = require(path.join(built, "constants", "settings.constants.js"));
const Syl = require(path.join(built, "generators", "syllogism.js"));

const keys = new Set(Object.values(L.LISTEN_FRAME).map(L.clipKey));
const names = new Set(L.LISTEN_NAMES.map(L.clipKey));
names.forEach(k => keys.add(k));
/* The belief syllogisms' categories, all of them: a draw picks a handful of
   forty-odd, so sampling alone would leave the rarest unrecorded for a while. */
Object.keys(Syl.BELIEF_TAXONOMY).forEach(k => keys.add(L.clipKey(k)));
/* The counted clauses of a claim that says distances, every count a layout of
   up to eight premises can reach, on every axis and in every place a clause can
   stand: first ("is two steps west"), between ("two steps north"), last ("two
   steps above relative to"). Sampled, the eights and sevens turn up once in a
   few thousand items. */
const Nd = require(path.join(built, "utils", "ndspace.utils.js"));
const Q = require(path.join(built, "constants", "question.constants.js"));
for (const dims of [2, 3, 4]) {
  const axes = Nd.axesForDimensions(dims);
  axes.forEach((scale, i) => {
    for (let n = 1; n <= 8; n++) for (const dir of scale.direction) {
      const clause = `${Q.NUMBER_WORDS[n]} ${scale.unit}${n === 1 ? "" : "s"} ${dir}`;
      keys.add(L.clipKey(i === 0 ? `is ${clause}` : i === axes.length - 1 ? `${clause} relative to` : clause));
    }
  });
}

const PER = Number(process.env.PER || 60);
let round = 0, fresh = Infinity;
while (fresh > 0 && round < 12) {
  fresh = 0; round++;
  for (const type of L.LISTEN_TYPES) {
    const p = S.QUESTION_TYPE_SETTING_PARAMS[type];
    for (let n = p.minNumOfPremises; n <= Math.min(p.maxNumOfPremises, 8); n++)
      for (const meta of [false, true])
        for (let k = 0; k < PER; k++) {
          /* Several claims, for more wording an item; distances on every
             other draw, for the counted clauses that option says. */
          const item = G.buildListenItem(type, n, { meta, series: true, distances: k % 2 === 1 });
          if (!item) continue;
          /* With what is said after a false claim, so the option to say it
             never meets a phrase with no recording. */
          for (const c of L.clipsOf(item, true)) if (!keys.has(c)) { keys.add(c); fresh++; }
        }
  }
  console.log(`round ${round}: ${fresh} new, ${keys.size} in all`);
}

/* Names keep their capital: it is how the recording is read, as a name. */
const out = [...keys].sort().map(k => names.has(k) ? L.LISTEN_NAMES.find(n => L.clipKey(n) === k) : k);
const file = path.join(root, "src", "assets", "listen", "phrases.json");
fs.mkdirSync(path.dirname(file), { recursive: true });
fs.writeFileSync(file, JSON.stringify(out, null, 0).replace(/","/g, "\",\n\"") + "\n");
console.log(`wrote ${out.length} phrases to ${path.relative(root, file)}`);
