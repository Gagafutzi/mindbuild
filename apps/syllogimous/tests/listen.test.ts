/**
 * Listen: the game read aloud from recorded clips (utils/listen.utils.ts).
 *
 * What could go wrong without anything sounding wrong: a premise read as the
 * opposite of what the card says (an inversion stripped of its red), an answer
 * read for the wrong claim, a name or phrase with no recording, a mode that
 * quietly builds nothing. Each is checked here through the real generators,
 * both what they write and what the reader makes of it.
 */

import { readFileSync } from "fs";
import * as path from "path";
import { assert, equal, test } from "./harness";
import { BUILD } from "./modes";
import { Settings } from "../src/app/syllogimous/models/settings.models";
import { EnumQuestionType } from "../src/app/syllogimous/constants/question.constants";
import { QUESTION_TYPE_SETTING_PARAMS } from "../src/app/syllogimous/constants/settings.constants";
import { Logger } from "../src/app/syllogimous/utils/logger";
import { createDistinction } from "../src/app/syllogimous/generators/distinction";
import {
    LISTEN_TYPES, LISTEN_NAMES, LISTEN_FRAME, speakHtml, spokenItem, clipsOf, clipKey, planItem, planMs, nextChunk, Token, Step, TONE_MS,
    hiddenByHub, GAPS,
} from "../src/app/syllogimous/utils/listen.utils";
import { renderSteps, trimSilence, wavBytes } from "../src/app/syllogimous/utils/listen-render.utils";
import { LISTEN_BUILD, listenContext, buildListenItem, drawListenItem, listenPremisesFor, listenTypesAt } from "../src/app/syllogimous/generators/listen";
import { BELIEF_TAXONOMY } from "../src/app/syllogimous/generators/syllogism";
import { areGraphsIsomorphic } from "../src/app/syllogimous/utils/question.utils";

const said = (ts: Token[] | null) => ts && ts.map(t => t.kind === "pause" ? "|" : t.kind === "name" ? `<${t.text}>` : t.text).join(" ");

test("listen: a line is read as names, phrases and breaths, with a new phrase at every 'and'", () => {
    equal(said(speakHtml('<span class="subject">Comet</span> <span class="relation">is on top of</span> <span class="subject">Daisy</span>')),
        "<Comet> is on top of <Daisy>");
    equal(said(speakHtml('<span class="subject">Ear</span> is on the same level, one step south and two steps east of <span class="subject">Rag</span>')),
        "<Ear> is on the same level | one step south and two steps east of <Rag>");
    equal(said(speakHtml('<span class="subject">Bush</span> is two levels below and one step west of <span class="subject">Timer</span>')),
        "<Bush> is two levels below and one step west of <Timer>");
    /* The split is a separate phrase, not a breath. */
    const t = speakHtml('<span class="subject">A</span> is two levels below and one step west of <span class="subject">B</span>')!;
    equal(t.filter(x => x.kind === "phrase").map(x => (x as any).text).join(" / "), "is two levels below / and one step west of");
});

test("listen: a line with an inversion, or anything a voice cannot say, is refused", () => {
    assert(speakHtml('<span class="subject">A</span> is <span class="is-negated">same as</span> <span class="subject">B</span>') === null,
        "an inversion was read as a plain relation");
    assert(speakHtml('<span class="subject">A</span> is moved to 3 units smaller than <span class="subject">B</span>') === null, "a digit was let through");
    assert(speakHtml('<span class="subject">A</span> → <span class="subject">B</span>') === null, "a symbol was let through");
});

/* The player's context, inversions on: what a real negated item looks like. */
function playerCtx() {
    const settings = new Settings();
    for (const t of Object.values(EnumQuestionType)) settings.question[t].enabled = true;
    settings.setEnable("negation", true); settings.setEnable("meta", false);
    const ctx: any = { settings, logger: new Logger("error", false),
        settingsOverrideService: { linearOverride: () => null, axesFor: () => null, circularAxes: () => 0, spread: () => null, depthFor: () => 0, scramble: 100, rungOverride: () => null },
        progressionService: { hasRung: () => false, depthBonusFor: () => 0, dialFor: () => 0, mergeTarget: () => null },
        forceConstruction: "off", hasRung: () => false, dialFor: () => 0, mergeTarget: () => null };
    ctx.random = (n?: number) => createDistinction(ctx, n ?? 2);
    return ctx;
}
const linesOf = (q: any): string[] => [...(q.setup || []), ...q.premises, ...(q.series?.length ? q.series.map((s: any) => s.text) : [].concat(q.conclusion))];

test("listen: real inverted items are refused, and Listen's own items never carry one", () => {
    /* The reader, on markup the generators really write. */
    let negated = 0, readAnyway = 0;
    for (const type of [EnumQuestionType.Distinction, EnumQuestionType.ComparisonNumerical, EnumQuestionType.Syllogism, EnumQuestionType.LinearArrangement, EnumQuestionType.Direction3DSpatial])
        for (let k = 0; k < 40; k++) {
            const q = BUILD[type](playerCtx(), 4);
            if (!linesOf(q).some(l => /is-negated/.test(String(l)))) continue;
            negated++;
            if (spokenItem(q)) readAnyway++;
        }
    assert(negated > 20, `too few inverted items to test the reader (${negated})`);
    equal(readAnyway, 0, "inverted items read aloud");
    /* The writer: Listen's context turns them off. */
    let carried = 0;
    for (const type of LISTEN_TYPES) for (let k = 0; k < 20; k++) {
        const q = LISTEN_BUILD[type]!(listenContext({ meta: true }), QUESTION_TYPE_SETTING_PARAMS[type].minNumOfPremises + 1);
        if (linesOf(q).some(l => /is-negated/.test(String(l)))) carried++;
    }
    equal(carried, 0, "Listen items carrying an inversion");
});

test("listen: every mode builds at its fewest and most premises, from recorded names only", () => {
    /* The recorded pool, and the category words of belief-conflict syllogisms,
       which are real words and recorded alongside it. */
    const file = path.join(__dirname, "..", "..", "src", "assets", "listen", "phrases.json");
    const pool = new Set([...LISTEN_NAMES, ...(JSON.parse(readFileSync(file, "utf8")) as string[])].map(clipKey));
    for (const type of LISTEN_TYPES) {
        const p = QUESTION_TYPE_SETTING_PARAMS[type];
        for (const n of [p.minNumOfPremises, Math.min(p.maxNumOfPremises, 8)]) {
            const item = buildListenItem(type, n, { meta: false });
            assert(item, `${type} at ${n} premises built nothing Listen can read`);
            const strangers = [...item!.setup, ...item!.premises, ...item!.claims.map(c => c.tokens)].flat()
                .filter(t => t.kind === "name" && !pool.has(clipKey(t.text)));
            equal(strangers.length, 0, `${type}: names with no recording: ${strangers.map(t => (t as any).text).join(", ")}`);
        }
    }
});

test("listen: no name is a belief category, and every belief category is recorded", () => {
    /* An abstract item built from "Beetle" and "Lizard" would say something
       believable or not about insects and reptiles, by accident. */
    const categories = new Set(Object.keys(BELIEF_TAXONOMY).map(clipKey));
    const both = LISTEN_NAMES.filter(n => categories.has(clipKey(n)));
    equal(both.length, 0, `Listen names that are belief categories: ${both.join(", ")}`);
    /* The writer of the recordings' list, read back: a category drawn only
       rarely must not be left to the sampling to find. */
    const file = path.join(__dirname, "..", "..", "src", "assets", "listen", "phrases.json");
    const recorded = new Set((JSON.parse(readFileSync(file, "utf8")) as string[]).map(clipKey));
    const missing = [...categories].filter(c => !recorded.has(c));
    equal(missing.length, 0, `belief categories with no recording: ${missing.join(", ")}`);
});

test("listen: graph matching is heard as two networks, then whether they have the same shape", () => {
    /* Its conclusion is the second network's links under other names. Read as a
       claim after "is it true that", it would ask whether those links hold among
       the first network's names: another question, with another answer. */
    const head = (t: string) => clipKey(t);
    const said1 = (ts?: Token[]) => ts ? ts.map(t => t.kind === "pause" ? "|" : clipKey(t.text)).join(" ") : "(nothing)";
    let answers = { true: 0, false: 0 };
    for (const n of [4, 6]) for (let k = 0; k < 20; k++) {
        const q = LISTEN_BUILD[EnumQuestionType.GraphMatching]!(listenContext({ meta: k % 2 === 1 }), n);
        const item = spokenItem(q)!;
        assert(item, `a graph-matching item at ${n} links could not be read`);
        const conclusion = q.conclusion as unknown as string[];
        equal(said1(item.setup[item.setup.length - 1]), head(LISTEN_FRAME.firstNetwork), "the first network's heading");
        equal(item.premises.length, q.premises.length, "every link of the first network is read");
        equal(said1(item.second?.[0]), head(LISTEN_FRAME.secondNetwork), "the second network's heading");
        equal(item.second?.length, conclusion.length + 1, "every link of the second network is read");
        equal(item.claims.length, 1);
        equal(said1(item.claims[0].tokens), head(LISTEN_FRAME.sameShape), "the question asked");
        /* The writer's answer, against the shapes it wrote. */
        equal(item.claims[0].valid, areGraphsIsomorphic(q.graphPremises as any, q.graphConclusion as any),
            "the answer read out is whether the two networks really have the same shape");
        answers[String(item.claims[0].valid) as "true" | "false"]++;
        /* The second network's words are recordings the page checks for. */
        const keys = new Set(clipsOf(item));
        const unchecked = item.second!.flat().filter(t => t.kind !== "pause" && !keys.has(clipKey(t.text)));
        equal(unchecked.length, 0, "words of the second network the page would not check for a recording");
        /* And heard in that order: first network, second, the question, the answer. */
        const plan = planItem(item, { thinkSeconds: 5, repeatPremises: false }).map(s => "clip" in s ? s.clip : "");
        const at = (key: string) => plan.indexOf(key);
        const firstLink = clipKey((item.premises[0].find(t => t.kind !== "pause") as any).text);
        const order = [at(head(LISTEN_FRAME.firstNetwork)), at(firstLink), at(head(LISTEN_FRAME.secondNetwork)),
                       at(clipKey(LISTEN_FRAME.ask)), at(head(LISTEN_FRAME.sameShape))];
        assert(order.every((x, i) => x >= 0 && (i === 0 || x > order[i - 1])),
            `heard out of order: ${order.join(" ")}`);
    }
    assert(answers.true >= 8 && answers.false >= 8, `answers lopsided: ${JSON.stringify(answers)}`);
});

test("listen: each claim is asked, then answered with its own truth, in order", () => {
    const ask = clipKey(LISTEN_FRAME.ask), yes = clipKey(LISTEN_FRAME.yes), no = clipKey(LISTEN_FRAME.no);
    let items = 0, multi = 0;
    for (const type of LISTEN_TYPES) for (let k = 0; k < 6; k++) {
        const q = LISTEN_BUILD[type]!(listenContext({ meta: false, series: true }), QUESTION_TYPE_SETTING_PARAMS[type].minNumOfPremises + 1);
        const item = spokenItem(q);
        if (!item) continue;
        items++;
        const truths = q.series?.length ? q.series.map(s => s.isValid) : [q.isValid];
        if (truths.length > 1) multi++;
        const plan = planItem(item, { thinkSeconds: 7, repeatPremises: false });
        const clips = plan.filter(s => "clip" in s).map(s => (s as any).clip);
        equal(clips.filter(c => c === ask).length, truths.length, `${type}: claims asked`);
        equal(clips.filter(c => c === yes || c === no).join(" "), truths.map(v => v ? yes : no).join(" "), `${type}: answers`);
        /* The thinking time sits between each question and its answer. */
        const gaps = plan.filter(s => "gap" in s && (s as any).gap === 7000).length;
        equal(gaps, truths.length, `${type}: think gaps`);
    }
    assert(items > 60 && multi > 10, `too few items (${items}, ${multi} with several claims)`);
});

test("listen: the time to think lasts its seconds at every voice speed", () => {
    /* The speed is the file's playback rate, which hurries the silences too:
       at 1.3, twelve seconds to think would be nine. */
    const item = buildListenItem(EnumQuestionType.Distinction, 3, { meta: false })!;
    for (const rate of [0.85, 1, 1.3]) {
        const think = planItem(item, { thinkSeconds: 10, repeatPremises: false, playbackRate: rate })
            .filter((s): s is { gap: number } => "gap" in s && s.gap >= 5000);
        equal(think.length, item.claims.length, "one silence to think in per claim");
        for (const s of think) equal(Math.round(s.gap / rate), 10000, `heard at ${rate}, the time to think is ${(s.gap / rate / 1000).toFixed(1)} s`);
    }
});

test("listen: the premises can be said again before each later claim", () => {
    const q = LISTEN_BUILD[EnumQuestionType.ComparisonNumerical]!(listenContext({ meta: false, series: true }), 4);
    const item = spokenItem(q)!;
    const once = planItem(item, { thinkSeconds: 5, repeatPremises: false });
    const again = planItem(item, { thinkSeconds: 5, repeatPremises: true });
    const count = (p: any[]) => p.filter(s => s.clip === clipKey(LISTEN_FRAME.again)).length;
    equal(count(once), 0);
    equal(count(again), item.claims.length - 1);
});

test("listen: one question a puzzle unless several are asked for", () => {
    /* Listen's context holds nothing of the player's, and with nothing saying
       otherwise every mode that can ask a series asked one: two or three
       questions after three premises, whatever the game was set to. */
    const several: string[] = [];
    for (const type of LISTEN_TYPES) {
        const n = Math.max(3, QUESTION_TYPE_SETTING_PARAMS[type].minNumOfPremises);
        for (let k = 0; k < 6; k++) {
            const item = buildListenItem(type, n, { meta: false });
            if (item) equal(item.claims.length, 1, `${type}: ${item.claims.length} questions where one was asked for`);
        }
        const drawn = Array.from({ length: 8 }, () => buildListenItem(type, n, { meta: false, series: true }));
        if (drawn.some(i => i && i.claims.length > 1)) several.push(type);
    }
    assert(several.length >= 12, `asked for several, only ${several.length} modes ask more than one: ${several.join(", ")}`);
});

test("listen: no item is read with more premises than asked for, and a mode that needs more sits out", () => {
    /* Measured on what is drawn, through the page's own path. Graph Matching
       needs four and was built with four at three; Binary's halves were
       raised to their own floors; and Direction and Comparison never built
       fewer than four objects, so two premises came out as three. */
    const gm = EnumQuestionType.GraphMatching;
    const over: string[] = [];
    const seen = new Set<string>();
    for (let s = 2; s <= 8; s++) {
        const types = listenTypesAt(LISTEN_TYPES, s);
        equal(types.includes(gm), s >= QUESTION_TYPE_SETTING_PARAMS[gm].minNumOfPremises, `Graph Matching drawn at ${s}`);
        for (const t of types) assert(QUESTION_TYPE_SETTING_PARAMS[t].minNumOfPremises <= s, `${t} drawn at ${s}`);
        for (let k = 0; k < 120; k++) {
            const opts = { meta: k % 2 === 1, series: k % 3 === 0, distances: k % 4 === 0 };
            const item = drawListenItem(types, t => listenPremisesFor(t, s), opts, () => true, 5);
            if (!item) { over.push(`nothing drawn at ${s}`); continue; }
            seen.add(item.type);
            if (item.premises.length > s) over.push(`${item.type}: ${item.premises.length} at ${s}`);
            if (item.type === gm) equal(item.premises.length, s, `Graph Matching's first network at ${s}`);
        }
    }
    equal([...new Set(over)].slice(0, 6).join("; "), "", "read with more premises than asked for");
    assert(seen.has(gm) && seen.has(EnumQuestionType.Binary), "Graph Matching or Binary never drawn at all");
    /* Two premises is one pair to infer: built, and asked once, with several
       questions on as with them off. */
    for (const t of [EnumQuestionType.Direction, EnumQuestionType.ComparisonNumerical]) for (let k = 0; k < 15; k++) {
        const item = buildListenItem(t, 2, { meta: false, series: true });
        assert(!!item, `${t} could not be built with two premises`);
        equal(item!.premises.length, 2, `${t} at two premises`);
    }
});

test("listen: the pause after each premise lasts its seconds at every voice speed, and a question still stands apart", () => {
    const item = buildListenItem(EnumQuestionType.ComparisonNumerical, 4, { meta: false })!;
    const lines = item.setup.length + item.premises.length;
    const ask = clipKey(LISTEN_FRAME.ask);
    const silences = (plan: Step[]) => {
        /* Each run of silence before the question, as one length. */
        const out: number[] = [];
        let run = 0;
        for (const s of plan.slice(0, plan.findIndex(x => "clip" in x && x.clip === ask) + 1)) {
            if ("gap" in s) run += s.gap; else { if (run) out.push(run); run = 0; }
        }
        return out;
    };
    const runs = silences(planItem(item, { thinkSeconds: 9, repeatPremises: false }));
    equal(runs.filter(g => g === GAPS.line).length, lines - 1, "unset, the pause is what it always was");
    for (const rate of [0.85, 1, 1.3]) for (const secs of [0.7, 3, 8]) {
        const plan = planItem(item, { thinkSeconds: 9, repeatPremises: false, playbackRate: rate, lineSeconds: secs });
        const heard = silences(plan).map(g => Math.round(g / rate));
        /* After every line but the last, exactly the pause; after the last,
           the pause and the question's own extra. */
        equal(heard.filter(g => g === secs * 1000).length, lines - 1, `at ${rate}, ${secs} s asked for: ${heard.join(", ")}`);
        const last = heard[heard.length - 1];
        assert(last > secs * 1000, `at ${rate}, the question runs straight on from the premises (${last} ms)`);
    }
});

test("listen: without its opening phrase, each question is said bare and nothing else changes", () => {
    const ask = clipKey(LISTEN_FRAME.ask);
    const item = buildListenItem(EnumQuestionType.Space3D, 3, { meta: false, series: true })!;
    const clips = (p: Step[]) => p.filter((s): s is { clip: string } => "clip" in s).map(s => s.clip);
    const on = clips(planItem(item, { thinkSeconds: 5, repeatPremises: false }));
    const off = clips(planItem(item, { thinkSeconds: 5, repeatPremises: false, ask: false }));
    equal(on.filter(c => c === ask).length, item.claims.length, "with it, once before every question");
    equal(off.filter(c => c === ask).length, 0, "without it, still said");
    equal(off.join(" | "), on.filter(c => c !== ask).join(" | "), "without it, something else changed too");
});

test("listen: with the option, a false claim is followed by what holds; never a true one, never without it", () => {
    const no = clipKey(LISTEN_FRAME.no), yes = clipKey(LISTEN_FRAME.yes), inFact = clipKey(LISTEN_FRAME.inFact);
    let corrected = 0;
    for (const type of [EnumQuestionType.ComparisonNumerical, EnumQuestionType.Space3D, EnumQuestionType.LinearArrangement])
        for (let k = 0; k < 12; k++) {
            const q = LISTEN_BUILD[type]!(listenContext({ meta: false, series: true }), QUESTION_TYPE_SETTING_PARAMS[type].minNumOfPremises + 1);
            const item = spokenItem(q)!;
            const truths = (q.series?.length ? q.series : [{ isValid: q.isValid, truth: q.truth }]);
            item.claims.forEach((c, i) => {
                /* The writer's truth reaches the reader, on the claim it belongs to. */
                equal(!!c.truth, !truths[i].isValid && !!truths[i].truth, `${type}: claim ${i + 1}'s truth`);
            });
            const clips = (p: Step[]) => p.filter((s): s is { clip: string } => "clip" in s).map(s => s.clip);
            const off = clips(planItem(item, { thinkSeconds: 3, repeatPremises: false }));
            equal(off.filter(c => c === inFact).length, 0, "said without being asked for");
            const on = clips(planItem(item, { thinkSeconds: 3, repeatPremises: false, sayTruth: true }));
            /* After each answer, before the next claim is asked: the truth's own
               clips, in order, straight after "false" and "in fact". */
            let at = 0;
            item.claims.forEach(c => {
                at = on.indexOf(c.valid ? yes : no, at);
                assert(at >= 0, `${type}: an answer missing`);
                if (c.valid || !c.truth) { assert(on[at + 1] !== inFact, `${type}: a correction after "${c.valid ? "true" : "false"}" with nothing to correct`); at++; return; }
                equal(on[at + 1], inFact, `${type}: "in fact" after "false"`);
                const words = c.truth.flatMap(t => t.kind === "pause" ? [] : [clipKey(t.text)]);
                equal(on.slice(at + 2, at + 2 + words.length).join(" | "), words.join(" | "), `${type}: the truth as said`);
                at += 2 + words.length;
                corrected++;
            });
        }
    assert(corrected >= 10, `only ${corrected} corrections said`);
});

test("listen: the words of a correction are needed only when it is said", () => {
    let seen = 0;
    for (let k = 0; k < 40 && !seen; k++) {
        const item = buildListenItem(EnumQuestionType.ComparisonChronological, 3, { meta: false });
        const c = item?.claims.find(x => x.truth);
        if (!item || !c) continue;
        seen++;
        const inFact = clipKey(LISTEN_FRAME.inFact);
        assert(!clipsOf(item).includes(inFact), "a session without corrections needs \"in fact\"");
        assert(clipsOf(item, true).includes(inFact), "a session with them does not ask for \"in fact\"");
        /* And the draw goes by the same rule: an unrecorded "in fact" refuses
           only the sessions that would say it. */
        const lacking = (key: string) => key !== inFact;
        const drawn = Array.from({ length: 30 }, () => drawListenItem([EnumQuestionType.ComparisonChronological], () => 3, { meta: false, sayTruth: true }, lacking, 1));
        assert(drawn.every(x => !x || x.claims.every(cl => !cl.truth)), "an item with a correction drawn though its words are not recorded");
        assert(drawListenItem([EnumQuestionType.ComparisonChronological], () => 3, { meta: false }, lacking) !== null, "corrections off, and still refused");
    }
    equal(seen, 1, "no item with a correction drawn");
});

test("listen: every phrase a fresh sample of items uses has a recording", () => {
    const file = path.join(__dirname, "..", "..", "src", "assets", "listen", "phrases.json");
    const have = new Set((JSON.parse(readFileSync(file, "utf8")) as string[]).map(clipKey));
    const missing = new Map<string, string>();
    for (const type of LISTEN_TYPES) {
        const p = QUESTION_TYPE_SETTING_PARAMS[type];
        for (let n = p.minNumOfPremises; n <= Math.min(p.maxNumOfPremises, 8); n++)
            for (const meta of [false, true]) for (let k = 0; k < 8; k++) {
                /* Several claims and distances on every other draw: more
                   wording per item, and the distances' own. */
                const item = buildListenItem(type, n, { meta, series: true, distances: k % 2 === 1 });
                /* Corrections too: the option says them with the same voice. */
                if (item) for (const c of clipsOf(item, true)) if (!have.has(c)) missing.set(c, type);
            }
    }
    equal(missing.size, 0, `phrases with no recording: ${[...missing].slice(0, 8).map(([c, t]) => `"${c}" (${t})`).join(", ")}`);
});

test("listen: an item with a word that has no recording is drawn again, never played", () => {
    /* Half the names unrecorded: most items then use one, and only the others
       may come out. */
    const gone = new Set(LISTEN_NAMES.slice(0, 24).map(clipKey));
    const types = [EnumQuestionType.Distinction, EnumQuestionType.Syllogism];
    let drawn = 0;
    for (let k = 0; k < 15; k++) {
        const item = drawListenItem(types, () => 3, { meta: false }, key => !gone.has(key), 200);
        if (!item) continue;
        drawn++;
        const holes = clipsOf(item).filter(c => gone.has(c));
        equal(holes.length, 0, `an item was drawn with unrecorded words: ${holes.join(", ")}`);
    }
    assert(drawn >= 10, `only ${drawn} of 15 draws found an item at all`);
    /* Nothing recorded: nothing comes out, rather than something read with gaps. */
    equal(drawListenItem(types, () => 3, { meta: false }, () => false, 5), null);
});

test("listen: a timeline renders to exactly its planned length, clips where the plan puts them", () => {
    const rate = 1000;                                         // one sample a millisecond keeps the arithmetic visible
    const clips = new Map([["a", new Float32Array(50).fill(0.5)], ["b", new Float32Array(30).fill(-0.25)]]);
    const steps: Step[] = [{ tone: true }, { gap: 100 }, { clip: "a" }, { gap: 20 }, { clip: "b" }];
    const pcm = renderSteps(steps, clips, rate);
    equal(pcm.length, planMs(steps, k => clips.get(k)!.length));
    equal(pcm.length, TONE_MS + 100 + 50 + 20 + 30);
    const a = TONE_MS + 100, b = a + 50 + 20;
    equal(pcm[a], 0.5); equal(pcm[a + 49], 0.5); equal(pcm[a + 50], 0);
    equal(pcm[b], -0.25); equal(pcm[b + 29], -0.25);
    let threw = "";
    try { renderSteps([{ clip: "missing" }], clips, rate); } catch (e: any) { threw = e.message; }
    assert(/missing/.test(threw), "a clip with no recording rendered as silence");
});

test("listen: the WAV header describes the samples, and the samples survive", () => {
    const pcm = new Float32Array([0, 0.5, -0.5, 1, -1, 2]);
    const bytes = wavBytes(pcm, 22050), v = new DataView(bytes.buffer);
    equal(String.fromCharCode(...bytes.slice(0, 4)), "RIFF");
    equal(v.getUint32(4, true), bytes.length - 8, "RIFF size");
    equal(v.getUint32(24, true), 22050, "sample rate");
    equal(v.getUint32(40, true), pcm.length * 2, "data size");
    equal([...Array(6)].map((_, i) => v.getInt16(44 + i * 2, true)).join(" "), "0 16383 -16384 32767 -32768 32767");
});

test("listen: silence is trimmed from both ends of a recording, keeping a margin", () => {
    const rate = 1000, pcm = new Float32Array(200);
    pcm.fill(0.3, 80, 120);
    const t = trimSilence(pcm, rate, 0.01, 10);
    equal(t.length, 40 + 20);
    equal(t[10], Math.fround(0.3)); equal(t[9], 0);
});

test("listen: the quiet end of a word is kept, and a cut through sound fades out", () => {
    /* A vowel, then 60 ms of a quiet fricative at about -46 dBFS: the th of
       "south". Trimmed at the old -40 dBFS it was cut off mid-sound. */
    const rate = 1000, pcm = new Float32Array(400);
    pcm.fill(0.3, 100, 200);
    for (let i = 200; i < 260; i++) pcm[i] = (i % 2 ? 1 : -1) * 0.005;
    const t = trimSilence(pcm, rate);
    const kept = Array.from(t).filter(v => Math.abs(Math.abs(v) - Math.fround(0.005)) < 1e-6).length;
    equal(kept, 60, "samples of the quiet ending kept");
    /* A recording that is still sounding where it is cut: the last sample is
       faded to silence rather than left to click. */
    const ringing = new Float32Array(300); ringing.fill(0.3, 100);
    const r = trimSilence(ringing, rate);
    assert(Math.abs(r[r.length - 1]) < 0.01, `the cut is left at ${r[r.length - 1]}, a click`);
});

test("listen: a chunk runs to its target with whole items, and never comes back empty", () => {
    let n = 0;
    const draw = () => ({ item: ++n, steps: [{ gap: 1000 }] as Step[] });
    const c = nextChunk(draw, () => 0, 3500)!;
    equal(c.items.map(i => `${i.item}@${i.at}`).join(" "), "1@0 2@1000 3@2000 4@3000");
    equal(c.ms, 4000);
    const long = nextChunk(() => ({ item: 0, steps: [{ gap: 99999 }] as Step[] }), () => 0, 100)!;
    equal(long.items.length, 1, "a long item still makes a chunk");
    equal(nextChunk(() => null, () => 0, 100), null);
    n = 0;
    equal(nextChunk(draw, () => 0, 1e9, 2)!.items.length, 2, "the session's remaining count");
});

test("listen: the hub's menu stops it, a locked screen does not", () => {
    /* The writer is the hub's own file, run here as the browser runs it, on a
       document whose `hidden` is a prototype getter as a real one's is. */
    const Pause = require(path.join(__dirname, "..", "..", "..", "..", "shell", "js", "pause.js"));
    const frame = (browserSaysHidden: boolean) => {
        const doc = Object.create({ get hidden() { return browserSaysHidden; } });
        doc.dispatchEvent = () => true;
        const win = { Event: class { constructor(public type: string) {} }, dispatchEvent: () => true };
        return { doc, frame: { contentWindow: win, contentDocument: doc } };
    };
    const open = frame(false);
    equal(Pause.setFrameHidden(open.frame, true), true, "the hub could not hide the frame");
    equal(hiddenByHub(open.doc), true, "the hub's menu did not read as the hub's: Listen plays on behind it");
    Pause.setFrameHidden(open.frame, false);
    equal(hiddenByHub(open.doc), false, "back from the menu still reads as hidden");

    const locked = frame(true);
    equal(locked.doc.hidden, true);
    equal(hiddenByHub(locked.doc), false, "a locked screen read as the hub's menu: Listen would stop in the pocket");
});

