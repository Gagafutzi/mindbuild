/**
 * Items for Listen, built through the same generators as the game.
 *
 * Not the player's context: Listen has its own few settings and nothing else.
 * The ladder's rungs are off, because they bring transformations, numbers and
 * symbols that have no recording; inversions are off, because the struck-through
 * word is a convention of the card with no faithful spoken form (see
 * utils/listen.utils.ts); and the names are the recorded ones.
 */

import { GeneratorContext } from "./context";
import { Question } from "../models/question.models";
import { Settings } from "../models/settings.models";
import { EnumQuestionType } from "../constants/question.constants";
import { QUESTION_TYPE_SETTING_PARAMS } from "../constants/settings.constants";
import { Logger } from "../utils/logger";
import { LISTEN_NAMES, clipsOf, spokenItem, SpokenItem } from "../utils/listen.utils";
import type { SettingsOverrideService } from "../services/settings-override.service";
import type { ProgressionService } from "../services/progression.service";

import { createDistinction } from "./distinction";
import { createComparison, createLinear } from "./linear";
import { createSyllogism } from "./syllogism";
import { createArrangement } from "./arrangement";
import { createNdSpace } from "./ndspace";
import { createDirection3D } from "./direction";
import { createHierarchy } from "./hierarchy";
import { createBinary } from "./binary";
import { createGraphMatching } from "./graph-matching";

type Build = (ctx: GeneratorContext, n: number) => Question;

const T = EnumQuestionType;
export const LISTEN_BUILD: Partial<Record<EnumQuestionType, Build>> = {
    [T.Distinction]: createDistinction,
    [T.ComparisonNumerical]: (c, n) => createComparison(c, n, T.ComparisonNumerical),
    [T.ComparisonChronological]: (c, n) => createComparison(c, n, T.ComparisonChronological),
    [T.LinearVertical]: (c, n) => createLinear(c, n, T.LinearVertical),
    [T.LinearHorizontal]: (c, n) => createLinear(c, n, T.LinearHorizontal),
    [T.LinearContains]: (c, n) => createLinear(c, n, T.LinearContains),
    [T.Syllogism]: createSyllogism,
    [T.GraphMatching]: (c, n) => createGraphMatching(c, n),
    [T.LinearArrangement]: (c, n) => createArrangement(c, n, T.LinearArrangement),
    [T.CircularArrangement]: (c, n) => createArrangement(c, n, T.CircularArrangement),
    [T.Direction]: (c, n) => createNdSpace(c, n, T.Direction),
    [T.Direction3DSpatial]: (c, n) => createDirection3D(c, n, T.Direction3DSpatial),
    [T.Direction3DTemporal]: (c, n) => createDirection3D(c, n, T.Direction3DTemporal),
    [T.Space3D]: (c, n) => createNdSpace(c, n, T.Space3D),
    [T.Space4D]: (c, n) => createNdSpace(c, n, T.Space4D),
    [T.Hierarchy]: createHierarchy,
    [T.Binary]: createBinary,
};

export interface ListenBuildOptions {
    /** Relations between relations: "A relates to B in the same way that …". */
    meta: boolean;
    /** Whether false claims are followed by what holds, whose words must then be recorded too. */
    sayTruth?: boolean;
    /**
     * Two or three claims about each item rather than one. Listen's own
     * switch: its context holds nothing of the player's, so the game's
     * "multiple conclusions" setting never reached it, and with nothing
     * saying otherwise every mode that can ask a series asked one.
     */
    series?: boolean;
    /** Claims in 2D, 3D and 4D space say how many steps: "two steps west, same latitude". */
    distances?: boolean;
}

/** The context the generators read, holding Listen's settings and nothing of the player's. */
export function listenContext(opts: ListenBuildOptions): GeneratorContext {
    const settings = new Settings();
    /* Binary needs two basic modes on to draw its halves from (see
       canGenerateQuestion), and draws them through `random` below. */
    const halves = (Object.keys(LISTEN_BUILD) as EnumQuestionType[])
        .filter(t => QUESTION_TYPE_SETTING_PARAMS[t].basic);
    for (const t of Object.values(T)) settings.question[t].enabled = halves.includes(t);
    settings.setEnable("meta", opts.meta);
    settings.setEnable("negation", false);
    settings.spokenNames = LISTEN_NAMES;
    const noRung = () => false;
    const ctx: GeneratorContext = {
        settings,
        logger: new Logger("error", false),
        /* The two services are read for overrides and earned rungs; Listen has
           neither, so they answer "none" to everything a generator asks. */
        settingsOverrideService: {
            linearOverride: (key: string) => key === "multiConclusion" ? !!opts.series : null,
            axesFor: () => null, circularAxes: () => 0, spread: () => null,
            depthFor: () => 0, scramble: 100, rungOverride: () => null,
        } as unknown as SettingsOverrideService,
        progressionService: {
            hasRung: noRung, depthBonusFor: () => 0, dialFor: () => 0, mergeTarget: () => null,
        } as unknown as ProgressionService,
        forceConstruction: "off",
        distanceClaims: !!opts.distances,
        hasRung: noRung,
        dialFor: () => 0,
        mergeTarget: () => null,
        /*
         * Binary joins two basic items; they come from a mode Listen can say,
         * and one that can be built with the premises Binary gives it. Any
         * half used to do, raised to its own minimum: a four-premise Binary
         * drew two halves of two, and a half of Vertical Order or Space 3D,
         * which need three, made it five or six.
         */
        random: (n?: number) => {
            const want = n ?? 2;
            const fit = halves.filter(t => QUESTION_TYPE_SETTING_PARAMS[t].minNumOfPremises <= want);
            const from = fit.length ? fit : halves;
            const t = from[Math.floor(Math.random() * from.length)];
            return LISTEN_BUILD[t]!(ctx, Math.max(want, QUESTION_TYPE_SETTING_PARAMS[t].minNumOfPremises));
        },
    };
    return ctx;
}

/**
 * The modes among `types` that can be built with `premises` premises.
 *
 * Listen has one premise count for every mode, and a mode whose floor is
 * above it was built at its floor instead: Graph Matching, which needs four,
 * read four links to someone who had asked for three — and then four more for
 * its second network. Such a mode is left out of the draw rather than
 * stretched, and the page says which ones and why.
 */
export function listenTypesAt(types: EnumQuestionType[], premises: number): EnumQuestionType[] {
    return types.filter(t => QUESTION_TYPE_SETTING_PARAMS[t].minNumOfPremises <= premises);
}

/** The premise count a mode is built with: the setting, within the mode's ceiling. */
export function listenPremisesFor(type: EnumQuestionType, premises: number): number {
    return Math.min(premises, QUESTION_TYPE_SETTING_PARAMS[type].maxNumOfPremises);
}

/**
 * One item of the given mode, ready to be heard, or null after a few tries.
 *
 * Retried because a generator may draw a shape the ear cannot take (a claim
 * answered by picking, say); it is never read approximately instead.
 */
export function buildListenItem(type: EnumQuestionType, premises: number, opts: ListenBuildOptions, tries = 8): SpokenItem | null {
    const build = LISTEN_BUILD[type];
    if (!build) return null;
    for (let i = 0; i < tries; i++) {
        let q: Question;
        try { q = build(listenContext(opts), premises); } catch { continue; }
        const item = spokenItem(q);
        if (item) return item;
    }
    return null;
}

/**
 * An item of one of `types` whose every phrase and name has a recording, or
 * null after `tries` draws.
 *
 * The recordings are a list collected by sampling (tools/listen-phrases.mjs),
 * so a generator can still word something the list lacks, and an older
 * install's voice can lag a newer generator. Such an item is drawn again, as a
 * different mode if need be, rather than played with a hole where a word was.
 */
export function drawListenItem(
    types: EnumQuestionType[],
    premisesFor: (t: EnumQuestionType) => number,
    opts: ListenBuildOptions,
    recorded: (key: string) => boolean,
    tries = 20,
): SpokenItem | null {
    for (let i = 0; i < tries; i++) {
        const t = types[Math.floor(Math.random() * types.length)];
        const item = buildListenItem(t, premisesFor(t), opts);
        if (item && clipsOf(item, !!opts.sayTruth).every(recorded)) return item;
    }
    return null;
}
