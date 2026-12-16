/**
 * `truth`: what does hold, for a claim that does not (Question.truth).
 *
 * Written by the generators where a false claim is drawn, read by Listen after
 * "false". A wrong truth is worse than none — it corrects the listener into
 * the error — so each is checked against the item's own layout, read through
 * the premises and the stored coordinates rather than through the code that
 * wrote the truth: the premises say which word means which way, and the
 * truth has to say it the same way about the pair the claim named.
 */

import { assert, equal, test } from "./harness";
import { EnumQuestionType, NUMBER_WORDS } from "../src/app/syllogimous/constants/question.constants";
import { QUESTION_TYPE_SETTING_PARAMS } from "../src/app/syllogimous/constants/settings.constants";
import { LISTEN_BUILD, listenContext } from "../src/app/syllogimous/generators/listen";
import { Question } from "../src/app/syllogimous/models/question.models";

const T = EnumQuestionType;

const plain = (s: string) => String(s).replace(/<[^>]+>/g, "").replace(/&[a-z]+;/g, " ").replace(/\s+/g, " ").trim();
const names = (s: string) => [...String(s).matchAll(/<span class="subject">([^<]*)<\/span>/g)].map(m => m[1]);
/** The words between the first name and the last. */
function relOf(s: string): string {
    const n = names(s), p = plain(s);
    return p.slice(p.indexOf(n[0]) + n[0].length, p.lastIndexOf(n[n.length - 1])).trim();
}

interface Claim { text: string; valid: boolean; truth?: string }
function claimsOf(q: Question): Claim[] {
    return q.series?.length
        ? q.series.map(s => ({ text: s.text, valid: s.isValid, truth: s.truth }))
        : [{ text: String(q.conclusion), valid: q.isValid, truth: q.truth }];
}

/** Items of a mode, as Listen builds them, every premise count it takes. */
function* items(type: EnumQuestionType, count: number): Generator<Question> {
    const p = QUESTION_TYPE_SETTING_PARAMS[type];
    for (let k = 0; k < count; k++) {
        const n = p.minNumOfPremises + (k % Math.max(1, Math.min(p.maxNumOfPremises, 6) - p.minNumOfPremises + 1));
        /* Several claims, so the series' truths are written and checked too. */
        try { yield LISTEN_BUILD[type]!(listenContext({ meta: false, series: true }), n); } catch { /* a draw the mode declined */ }
    }
}

const ONE_TRUTH = [
    T.Distinction, T.ComparisonNumerical, T.ComparisonChronological, T.LinearVertical, T.LinearHorizontal,
    T.LinearContains, T.LinearArrangement, T.CircularArrangement, T.Direction, T.Direction3DSpatial,
    T.Direction3DTemporal, T.Space3D, T.Space4D,
];

test("truth: every false claim of a mode with one relation carries it, about the same pair, and no true claim does", () => {
    for (const type of ONE_TRUTH) {
        let falses = 0;
        for (const q of items(type, 60)) for (const c of claimsOf(q)) {
            if (c.valid) { equal(c.truth, undefined, `${type}: a true claim carries a truth`); continue; }
            falses++;
            assert(!!c.truth, `${type}: "${plain(c.text)}" is false and says nothing of what holds`);
            equal(names(c.truth!).join(" | "), names(c.text).join(" | "), `${type}: the truth is about another pair, or the other way round`);
            assert(plain(c.truth!) !== plain(c.text), `${type}: the truth repeats the false claim: "${plain(c.text)}"`);
        }
        assert(falses >= 20, `${type}: only ${falses} false claims drawn`);
    }
    /* No single relation to state: a syllogism that does not follow, a set
       judged whole, two networks of different shapes. */
    for (const type of [T.Syllogism, T.Binary, T.GraphMatching])
        for (const q of items(type, 30)) for (const c of claimsOf(q)) equal(c.truth, undefined, `${type}: a truth where none can be`);
});

test("truth: every claim is about objects the premises name", () => {
    /* A claim, or its correction, about an object no premise places cannot be
       answered; the 3D directions drew further claims from every object they
       had generated rather than from those they had stated. */
    for (const type of [...ONE_TRUTH, T.Hierarchy]) for (const q of items(type, 40)) {
        const stated = new Set(q.premises.flatMap(names));
        for (const c of claimsOf(q)) for (const n of [...names(c.text), ...(c.truth ? names(c.truth) : [])])
            assert(stated.has(n), `${type}: "${plain(c.text)}" is about ${n}, whom no premise mentions`);
    }
});

/** Which way each relation word points on each axis, learnt from the premises and the coordinates. */
function learnWords(q: Question, coords: Record<string, number[]>, split: (rel: string) => string[]) {
    const sign: Array<Record<string, number>> = [];
    for (const p of q.premises) {
        const n = names(p);
        if (n.length !== 2 || !coords[n[0]] || !coords[n[1]]) continue;
        split(relOf(p)).forEach((w, i) => {
            const s = Math.sign(coords[n[0]][i] - coords[n[1]][i]);
            (sign[i] ??= {});
            if (sign[i][w] !== undefined) equal(sign[i][w], s, `"${w}" means two ways in one item`);
            sign[i][w] = s;
        });
    }
    return sign;
}

test("truth: the relation a correction states is the one the layout has, read as the premises read it", () => {
    const axes = (rel: string) => rel.replace(/^is /, "").replace(/ relative to$/, "").split(", ");
    const checked: Record<string, number> = {};
    for (const type of [T.ComparisonNumerical, T.ComparisonChronological, T.LinearVertical, T.LinearHorizontal,
        T.LinearContains, T.Direction, T.Space3D, T.Space4D]) {
        const wide = [T.Direction, T.Space3D, T.Space4D].includes(type);
        for (const q of items(type, 120)) {
            const coords = q.wordCoordMap;
            if (!coords) continue;
            const split = wide ? axes : (rel: string) => [rel];
            const sign = learnWords(q, coords, split);
            for (const c of claimsOf(q)) {
                if (c.valid || !c.truth) continue;
                const [a, b] = names(c.truth);
                split(relOf(c.truth)).forEach((w, i) => {
                    const want = Math.sign(coords[a][i] - coords[b][i]);
                    if (sign[i]?.[w] === undefined) return;   // a word no premise of this item used
                    equal(sign[i][w], want, `${type}: "${plain(c.truth!)}" says ${w}, the layout says the other way`);
                    checked[type] = (checked[type] ?? 0) + 1;
                });
            }
        }
        assert((checked[type] ?? 0) >= 15, `${type}: only ${checked[type] ?? 0} words of corrections could be checked`);
    }
});

test("truth: a one-axis correction states its axis the way the premises do", () => {
    /* The claim that names one axis is what the nd modes fall back to with
       deep conclusions off; Listen never draws it, the game can. */
    const axes = (rel: string) => rel.replace(/^is /, "").replace(/ relative to$/, "").split(", ");
    const key = (rel: string) => rel.replace(/^is (at the )?/, "").replace(/ (of|as)$/, "");
    let checked = 0;
    for (const type of [T.Direction, T.Space3D, T.Space4D]) for (let k = 0; k < 60; k++) {
        const ctx = listenContext({ meta: false });
        (ctx.settingsOverrideService as { deepConclusions?: boolean }).deepConclusions = false;
        let q: Question;
        try { q = LISTEN_BUILD[type]!(ctx, 3); } catch { continue; }
        const coords = q.wordCoordMap;
        if (!coords) continue;
        const sign = learnWords(q, coords, axes);
        for (const c of claimsOf(q)) {
            if (c.valid || !c.truth || /relative to/.test(plain(c.truth))) continue;
            const [a, b] = names(c.truth);
            const w = key(relOf(c.truth));
            const i = sign.findIndex(m => m && m[w] !== undefined);
            if (i < 0) continue;   // a word no premise of this item used
            equal(sign[i][w], Math.sign(coords[a][i] - coords[b][i]), `${type}: "${plain(c.truth)}"`);
            assert(key(relOf(c.text)) !== w, `${type}: "${plain(c.truth)}" repeats the claim`);
            checked++;
        }
    }
    assert(checked >= 20, `only ${checked} one-axis corrections checked`);
});

test("truth: with distances, every step a claim or its correction states is the map's, and a lie is one axis wrong", () => {
    /* Listen's precise conclusions, read back against the coordinates: each
       clause is a tie (no difference) or "N step(s) <direction>", and which way
       a direction word points is learnt from the premises that use it. */
    const axes = (rel: string) => rel.replace(/^is /, "").replace(/ relative to$/, "").split(", ");
    const read = (clause: string) => {
        const m = clause.match(/^([a-z]+) steps? (.+)$/);
        return m ? { n: NUMBER_WORDS.indexOf(m[1]), w: m[2] } : { n: 0, w: clause };
    };
    /* The way the scales point, for a word this item's premises never used;
       checked against what they did use below. */
    const WAY: Record<string, number> = { east: 1, west: -1, north: 1, south: -1, above: 1, below: -1, later: 1, earlier: -1 };
    let claims = 0, byDistance = 0, byDirection = 0;
    for (const type of [T.Direction, T.Space3D, T.Space4D]) for (let k = 0; k < 60; k++) {
        let q: Question;
        try { q = LISTEN_BUILD[type]!(listenContext({ meta: false, series: true, distances: true }), 3 + k % 3); } catch { continue; }
        const coords = q.wordCoordMap;
        if (!coords) continue;
        const sign = learnWords(q, coords, axes);
        sign.forEach(m => Object.entries(m ?? {}).forEach(([w, s]) => {
            if (WAY[w] !== undefined) equal(s, WAY[w], `${type}: "${w}" points the other way in the premises`);
        }));
        /* Per axis, whether the clause says what the map has. */
        const holds = (text: string) => {
            const [a, b] = names(text);
            return axes(relOf(text)).map((clause, i) => {
                const { n, w } = read(clause);
                const d = coords[a][i] - coords[b][i];
                if (n === 0) return d === 0;
                assert(n > 0, `${type}: "${clause}" is not a count anyone could say`);
                return n * (WAY[w] ?? NaN) === d;
            });
        };
        for (const c of claimsOf(q)) {
            claims++;
            const ok = holds(c.text);
            if (c.valid) { assert(ok.every(Boolean), `${type}: "${plain(c.text)}" is true and states a step the map does not have`); continue; }
            equal(ok.filter(x => !x).length, 1, `${type}: "${plain(c.text)}" is not wrong on exactly one axis`);
            assert(!!c.truth && holds(c.truth).every(Boolean), `${type}: "${plain(c.truth ?? "")}" corrects "${plain(c.text)}" wrongly`);
            const i = ok.indexOf(false);
            const said = read(axes(relOf(c.text))[i]), is = read(axes(relOf(c.truth!))[i]);
            if (said.n && is.n && said.w === is.w) byDistance++; else byDirection++;
        }
    }
    assert(claims >= 200, `only ${claims} claims checked`);
    /* Both kinds of lie, or a claim could be judged by its directions alone. */
    assert(byDistance >= 20 && byDirection >= 20, `lies by distance ${byDistance}, by direction ${byDirection}`);
    /* And off, nothing is counted: the claims are what they always were. */
    for (const type of [T.Direction, T.Space3D, T.Space4D]) for (const q of items(type, 20))
        for (const c of claimsOf(q)) assert(!/\bsteps?\b/.test(plain(c.text)), `${type}: "${plain(c.text)}" counts steps unasked`);
});

test("truth: a 3D correction states each step as the map has it", () => {
    const num = (w: string) => ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"].indexOf(w);
    /* [east, north, level-or-hour], each signed as the words say. */
    const read = (rel: string) => {
        const d = [0, 0, 0];
        for (const m of rel.matchAll(/(\w+) steps? (north|south|east|west)/g)) {
            const n = num(m[1]);
            if (m[2] === "east") d[0] = n; else if (m[2] === "west") d[0] = -n;
            else if (m[2] === "north") d[1] = n; else d[1] = -n;
        }
        const t = /(\w+) (?:levels?|hours?) (above|below|later|earlier)/.exec(rel);
        if (t) d[2] = (t[2] === "above" || t[2] === "later" ? 1 : -1) * num(t[1]);
        return d;
    };
    for (const type of [T.Direction3DSpatial, T.Direction3DTemporal]) {
        let checked = 0;
        for (const q of items(type, 80)) {
            const at: Record<string, number[]> = {};
            for (const [w, x, y, t] of q.coords3D as Array<[string, number, number, number]>) at[w] = [x, y, t];
            /* Which way the map's axes run, from the premises: each must read
               as plus or minus the coordinates on every axis, the same in all. */
            const way = [0, 0, 0];
            for (const p of q.premises) {
                const [a, b] = names(p);
                if (!at[a] || !at[b]) continue;
                read(relOf(p)).forEach((v, i) => {
                    const d = at[a][i] - at[b][i];
                    if (!d) { equal(v, 0, `${type}: premise "${plain(p)}" against the map`); return; }
                    const s = v / d;
                    assert(s === 1 || s === -1, `${type}: premise "${plain(p)}" is not the map's distance`);
                    if (way[i]) equal(s, way[i], `${type}: the premises read axis ${i} both ways`);
                    way[i] = s;
                });
            }
            for (const c of claimsOf(q)) {
                if (c.valid || !c.truth) continue;
                const [a, b] = names(c.truth);
                const said = read(relOf(c.truth));
                said.forEach((v, i) => {
                    if (!way[i]) return;
                    equal(v, way[i] * (at[a][i] - at[b][i]), `${type}: "${plain(c.truth!)}" on axis ${i}`);
                });
                checked++;
            }
        }
        assert(checked >= 20, `${type}: only ${checked} corrections checked`);
    }
});

test("truth: a distinction's correction puts the pair on the sides they are on", () => {
    let checked = 0;
    for (const q of items(T.Distinction, 80)) {
        const side = (w: string) => q.buckets[0].includes(w) ? 0 : q.buckets[1].includes(w) ? 1 : -1;
        for (const c of claimsOf(q)) {
            if (c.valid || !c.truth) continue;
            const [a, b] = names(c.truth);
            const same = /same/.test(relOf(c.truth));
            equal(same, side(a) === side(b), `"${plain(c.truth)}": they are on ${side(a) === side(b) ? "the same side" : "opposite sides"}`);
            checked++;
        }
    }
    assert(checked >= 20, `only ${checked} corrections checked`);
});

test("truth: an arrangement's correction places the pair where the order has them", () => {
    const num = (w: string) => ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"].indexOf(w);
    for (const type of [T.LinearArrangement, T.CircularArrangement]) {
        let checked = 0;
        for (const q of items(type, 80)) {
            const order = plain(q.rule || "").split(", ").filter(Boolean);
            const n = order.length;
            for (const c of claimsOf(q)) {
                if (c.valid || !c.truth) continue;
                const [a, b] = names(c.truth);
                const i = order.indexOf(a), j = order.indexOf(b);
                assert(i >= 0 && j >= 0, `${type}: ${a} or ${b} not in the order "${q.rule}"`);
                const rel = relOf(c.truth);
                /* Steps to the right from a to b, the short way round on a ring. */
                const right = type === T.CircularArrangement ? (j - i + n) % n : j - i;
                const m = /^is (\w+) steps (left|right) of$/.exec(rel);
                if (rel === "is adjacent and left of") equal(type === T.CircularArrangement ? right : right, 1, `${type}: "${plain(c.truth)}"`);
                else if (rel === "is adjacent and right of") equal(type === T.CircularArrangement ? n - right : -right, 1, `${type}: "${plain(c.truth)}"`);
                else if (rel === "is diametrically opposite to") equal(right * 2, n, `${type}: "${plain(c.truth)}"`);
                else if (m) {
                    const steps = num(m[1]);
                    const got = m[2] === "left"
                        ? (type === T.CircularArrangement ? right : right)
                        : (type === T.CircularArrangement ? n - right : -right);
                    equal(got, steps, `${type}: "${plain(c.truth)}" with the order ${order.join(", ")}`);
                } else assert(false, `${type}: a correction worded "${rel}"`);
                checked++;
            }
        }
        assert(checked >= 20, `${type}: only ${checked} corrections checked`);
    }
});

test("truth: a hierarchy's correction is given only where the route runs the other way, and says so", () => {
    let corrected = 0, silent = 0;
    for (const q of items(T.Hierarchy, 80)) {
        const next: Record<string, string[]> = {};
        for (const p of q.premises) {
            const [x, y] = names(p);
            if (/feeds/.test(relOf(p))) (next[x] ??= []).push(y);
        }
        const reaches = (from: string, to: string) => {
            const seen = new Set([from]), todo = [from];
            while (todo.length) for (const n of next[todo.pop()!] ?? []) {
                if (n === to) return true;
                if (!seen.has(n)) { seen.add(n); todo.push(n); }
            }
            return false;
        };
        for (const c of claimsOf(q)) {
            if (c.valid) continue;
            const [a, b] = names(c.text);
            const claimedTo = /reaches/.test(relOf(c.text));
            const otherWay = claimedTo ? reaches(b, a) : reaches(a, b);
            if (!otherWay) { equal(c.truth, undefined, `"${plain(c.text)}": a correction where no route runs either way`); silent++; continue; }
            assert(!!c.truth, `"${plain(c.text)}": the route runs the other way and nothing says so`);
            const truthTo = /reaches/.test(relOf(c.truth!));
            assert(truthTo ? reaches(a, b) : reaches(b, a), `"${plain(c.truth!)}" is not what the premises give`);
            corrected++;
        }
    }
    assert(corrected >= 15 && silent >= 5, `corrected ${corrected}, left alone ${silent}`);
});
