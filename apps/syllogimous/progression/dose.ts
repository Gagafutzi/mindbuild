/**
 * What a session is made of: how many items, joins and verdicts a player gets,
 * and in what format, measured on real items the model would really serve.
 *
 * The served figures in research/training-dose.md came from this file. Like
 * simulate.ts it imports the real functions and only prints: copy it to
 * `tests/`, add the import to `tests/index.ts` above its closing `run()`, and
 * `TEST_FILTER=dose npm run test:utils`.
 *
 * Served without a clock. With one, whatever structure leaves short of the
 * target is made up in seconds, which changes the pace and not the item.
 */

import { test } from "./harness";
import { BUILD } from "./modes";
import {
    DEFAULT_ABILITY, cautionPenalty, chooseConfig, guessRateFor, guessRateForRungs, pCorrect, targetLevel,
} from "../src/app/syllogimous/utils/ability.utils";
import { DEFAULT_CALIBRATION as TIME } from "../src/app/syllogimous/utils/calibration.utils";
import { dialsFor, ladderFor } from "../src/app/syllogimous/utils/progression.utils";
import { subjectsOf } from "../src/app/syllogimous/utils/integration.utils";
import { settingsForTier, unlockRow } from "../src/app/syllogimous/utils/tier.utils";
import { lengthCapFor } from "../src/app/syllogimous/services/progression.service";
import { EnumQuestionType } from "../src/app/syllogimous/constants/question.constants";
import { ORDERED_TIERS } from "../src/app/syllogimous/constants/game.constants";
import { QUESTION_TYPE_SETTING_PARAMS } from "../src/app/syllogimous/constants/settings.constants";
import { Settings } from "../src/app/syllogimous/models/settings.models";
import { Logger } from "../src/app/syllogimous/utils/logger";
import { createDistinction } from "../src/app/syllogimous/generators/distinction";

const cfg = DEFAULT_ABILITY;
/** A settled posterior: the width `player-sim` finds a steady player at is 0.4 to 0.8. */
const SD = 0.8;

/** The configuration the progression service would choose, aimed the way it aims. */
function serve(type: EnumQuestionType, theta: number) {
    const params = QUESTION_TYPE_SETTING_PARAMS[type];
    const ladder = ladderFor(type);
    const aim = { level: theta - cautionPenalty(SD, cfg, 500), sd: SD } as any;
    const opts = {
        minPremises: params.minNumOfPremises, maxPremises: lengthCapFor(type, params), ladder,
        target: 0, structureBefore: 5, untimed: true, dials: dialsFor(type), secondsPerPremise: 0,
    };
    const first = chooseConfig(type, { ...opts, target: targetLevel(aim, 0.8, 0.5, cfg) }, cfg);
    const guess = guessRateForRungs(ladder.slice(0, first.rungs));
    const choice = guess === 0.5 ? first
        : chooseConfig(type, { ...opts, target: targetLevel(aim, 0.8, guess, cfg) }, cfg);
    return { ...choice, claimed: ladder.slice(0, choice.rungs) };
}

function contextFor(claimed: string[], dials: Record<string, number>): any {
    const settings = new Settings();
    for (const t of Object.values(EnumQuestionType)) settings.question[t].enabled = true;
    settings.setEnable("negation", claimed.includes("negation"));
    settings.setEnable("meta", claimed.includes("meta"));
    const hasRung = (_: string, r: string) => claimed.includes(r);
    const dialFor = (_: string, name: string) => dials[name] ?? 0;
    const ctx: any = {
        settings, logger: new Logger("error", false), hasRung, dialFor, mergeTarget: () => null,
        settingsOverrideService: {
            linearOverride: () => null, axesFor: () => null, circularAxes: () => 0, spread: () => null,
            depthFor: () => 0, scramble: 100, rungOverride: () => null,
        },
        progressionService: { hasRung, depthBonusFor: () => 0, dialFor, mergeTarget: () => null },
    };
    ctx.random = (n?: number) => createDistinction(ctx, n ?? 2);
    return ctx;
}

/** Premises that connect things not yet connected, after the first, which connects nothing held. */
function joins(premises: string[]): number {
    const parent = new Map<string, string>();
    const find = (x: string): string => {
        if (!parent.has(x)) parent.set(x, x);
        while (parent.get(x) !== x) x = parent.get(x)!;
        return x;
    };
    let count = 0, held = false;
    for (const names of premises.map(subjectsOf)) {
        if (names.length < 2) continue;
        const roots = [...new Set(names.map(find))];
        if (roots.length > 1 && held) count++;
        for (const r of roots.slice(1)) parent.set(r, roots[0]);
        held = true;
    }
    return count;
}

/**
 * Which questions of a set its explanation deals with, or null where they are
 * drawn and so name nothing to look for.
 *
 * Dealing with one is taken as naming everything it asks about. That is
 * generous: a derivation can name two things and never relate them.
 */
function covered(q: any): boolean[] | null {
    if (q.series.every((c: any) => c.explanation?.length)) return q.series.map(() => true);
    const plain = (x: string) => x.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().toLowerCase();
    const shown = plain((q.explanation ?? []).join(" ; "));
    const asked: string[][] = q.series.map((c: any) => subjectsOf(c.text).map(plain));
    return asked.some(names => !names.length) ? null : asked.map(names => names.every(n => shown.includes(n)));
}

/**
 * How likely a missed question is to be followed by an explanation of it. The
 * verdict that opens one is the last question's, unless every question carries
 * its own (`missedReview`), in which case any miss does.
 */
function followedUp(q: any, dealt: boolean[], right: number): number {
    if (q.series.every((c: any) => c.explanation?.length)) return 1;
    return mean(dealt.map((d, i) => d ? (i === dealt.length - 1 ? 1 : 1 - right) : 0));
}

const mean = (a: number[]) => a.reduce((x, y) => x + y, 0) / Math.max(1, a.length);
const pct = (x: number) => `${Math.round(100 * x)}%`;

test("dose: what a session is made of", () => {
    let seed = 11;
    const random = Math.random;
    Math.random = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
    try {
        for (const theta of [4, 6, 8, 10, 12]) {
            const row = unlockRow({ aggregateLevel: theta, bestLevel: theta + 1, anyExhausted: false });
            const settings = settingsForTier(ORDERED_TIERS[row], { gated: true, premisesFor: () => 3 }, row);
            const drawn = Object.values(EnumQuestionType).filter(t => settings.question[t]?.enabled && BUILD[t]);
            // One mode is picked from each group before the draw, so a group is one ticket.
            const tickets = new Set(drawn.map(t => settings.question[t].group ?? t)).size;

            const formats: Record<string, number> = {};
            const success: number[] = [], premises: number[] = [], rate: number[] = [], seconds: number[] = [];
            const followed: number[] = [], opened: number[] = [], gaps: string[] = [];
            let items = 0, several = 0, explained = 0, lucky = 0, right = 0, uncounted = 0;

            for (const type of drawn) {
                const c = serve(type, theta);
                const ctx = contextFor(c.claimed, c.dials ?? {});
                const joined: number[] = [], chances: number[] = [], later: number[] = [];
                for (let i = 0; i < 40; i++) {
                    let q: any;
                    try { q = BUILD[type](ctx, c.premises); } catch { continue; }
                    items++;
                    const mode = q.answerMode ?? "boolean";
                    formats[mode] = (formats[mode] ?? 0) + 1;
                    const options = q.choices?.length || q.choiceGrids?.length || 0;
                    const guess = guessRateFor(mode, q.construct?.slots?.length ?? q.constructSlots?.length ?? 0, options);
                    const p = pCorrect(cfg, theta, c.level, guess);
                    lucky += (1 - Math.max(0, (p - guess) / (1 - guess))) * guess;
                    right += p;
                    chances.push(p);
                    if ((q.series?.length ?? 0) > 1) {
                        several++;
                        const dealt = covered(q);
                        if (dealt) {
                            followed.push(followedUp(q, dealt, p));
                            opened.push(mean(dealt.map(Number)));
                            later.push(...dealt.slice(1).map(Number));
                        }
                    }
                    if (q.explanation?.length) explained++;
                    joined.push(joins(q.premises ?? []));
                }
                success.push(mean(chances));
                if (later.length && mean(later) < 0.5) gaps.push(type);
                premises.push(c.premises);
                const s = TIME.baseSeconds + TIME.readSecondsPerPremise * c.premises + TIME.solveSecondsPerLevel * c.level;
                seconds.push(s);
                // Some modes draw their premises, or say them without naming two things. Nothing to count there.
                if (mean(joined) > 0) rate.push(60 * mean(joined) / s); else uncounted++;
            }

            const mix = Object.entries(formats).sort((a, b) => b[1] - a[1]).map(([k, n]) => `${k} ${pct(n / items)}`).join(", ");
            console.log(`  level ${theta}: ${drawn.length} modes on ${tickets} tickets, ${mean(premises).toFixed(1)} premises, `
                + `${pct(mean(success))} right (${pct(Math.min(...success))} to ${pct(Math.max(...success))} by mode, `
                + `${success.filter(p => p > 0.9).length} above 90%)`);
            console.log(`    ${mean(seconds).toFixed(0)}s an item on the placement test's clock, ${mean(rate).toFixed(1)} joins a minute`
                + ` (${uncounted} modes with none to count)`);
            console.log(`    ${mix}; several questions ${pct(several / items)}; explained ${pct(explained / items)}; `
                + `right answers that were lucky ${pct(lucky / right)}`);
            console.log(`    of the questions missed inside a set, at most ${pct(mean(followed))} get an explanation that deals with them `
                + `(${pct(mean(opened))} if any miss opened it); later questions mostly unexplained in: ${gaps.join(", ") || "none"}`);
        }
    } finally {
        Math.random = random;
    }
});
