/**
 * Listen: the game read aloud, for a walk with the screen locked.
 *
 * A phone keeps playing an audio file with the screen off, and nothing else —
 * speech synthesis stops, timers are throttled — so an item is not spoken live.
 * It is laid out here as a timeline of recorded clips and silences, and the
 * Listen page renders that into one sound file and plays it.
 *
 * The clips are recorded, not synthesised on the phone: a natural voice for the
 * length of a walk, and no speech engine shipped with the app (the ones that run
 * in a browser are GPL). So only what has a recording can be said, and this
 * module is where that is decided. An item whose wording it cannot account for
 * word for word is refused, never read approximately — a premise read wrong is a
 * different puzzle with the same answer key.
 *
 * Pure: no Angular, no DOM. The vocabulary is collected by
 * tools/listen-phrases.mjs from items built through the real generators, and
 * tests/listen.test.ts checks that what the generators build is still covered.
 */

import { EnumQuestionType } from "../constants/question.constants";
import { Question } from "../models/question.models";

/**
 * The modes that can be heard.
 *
 * The ones whose wording is a closed set once the ladder's rungs are off —
 * the transformation and construction rungs bring symbols, numbers and
 * open-ended phrasing — and that are answered true or false. Picking among
 * options needs the options on a screen.
 */
export const LISTEN_TYPES: EnumQuestionType[] = [
    EnumQuestionType.Distinction,
    EnumQuestionType.ComparisonNumerical,
    EnumQuestionType.ComparisonChronological,
    EnumQuestionType.LinearVertical,
    EnumQuestionType.LinearHorizontal,
    EnumQuestionType.LinearContains,
    EnumQuestionType.Syllogism,
    EnumQuestionType.LinearArrangement,
    EnumQuestionType.CircularArrangement,
    EnumQuestionType.Direction,
    EnumQuestionType.Direction3DSpatial,
    EnumQuestionType.Direction3DTemporal,
    EnumQuestionType.Space3D,
    EnumQuestionType.Space4D,
    EnumQuestionType.Hierarchy,
    EnumQuestionType.Binary,
    /* Two networks and whether they have the same shape: not a claim, so it is
       read with a frame of its own (see `spokenItem`). */
    EnumQuestionType.GraphMatching,
];

/**
 * The names an item is built from when it is to be heard.
 *
 * Two syllables each, so none is over before it is noticed, and chosen to be
 * told apart by ear: no rhymes (monkey/donkey), no shared openings that carry
 * the word (kettle/kitten), and nothing that is also a word of the relations
 * ("right", "level", "step", "top", "all", "same").
 *
 * None is a category of the belief syllogisms (BELIEF_TAXONOMY) either: there
 * "All Beetle is Lizard" is meant to be unbelievable, and an abstract item built
 * from those two names would carry that belief without meaning to.
 *
 * Checked by ear through speech recognition, in sentences as the page joins
 * them: Beetle was heard as "vehicle", Igloo as "hey blue", Bishop as "the
 * ship", Oyster as "boister", Violin as "while in", Garlic as "file it", and
 * they were replaced. So was Guitar, heard as "the tar": the one name stressed
 * on its second syllable, whose first is lost after "of".
 */
export const LISTEN_NAMES: string[] = [
    "Anchor", "Badger", "Banjo", "Cactus", "Candle", "Cheetah", "Cobra", "Comet",
    "Cowboy", "Dentist", "Dolphin", "Falcon", "Feather", "Ferret", "Gecko", "Giraffe",
    "Helmet", "Hockey", "Jacket", "Jaguar", "Kayak", "Kettle", "Lantern", "Lemon",
    "Magnet", "Mango", "Monkey", "Muffin", "Napkin", "Needle", "Panda", "Parrot",
    "Pepper", "Pillow", "Pirate", "Pumpkin", "Rabbit", "Rocket", "Saddle", "Spider",
    "Tiger", "Toaster", "Tractor", "Tunnel", "Wagon", "Walrus", "Window", "Zebra",
];

/** The words around the items, recorded once like everything else. */
export const LISTEN_FRAME = {
    ask: "is it true that",
    again: "the premises again",
    yes: "true",
    no: "false",
    /* Graph Matching's: the two networks' headings, and its question. */
    firstNetwork: "the first network",
    secondNetwork: "the second network",
    sameShape: "the two networks have the same shape",
    /* Before what does hold, after a claim that does not: "false — in fact,
       Lemon is less than Pepper". */
    inFact: "in fact",
} as const;

/** One thing said: a recorded phrase, a name, or a breath between them. */
export type Token =
    | { kind: "phrase"; text: string }
    | { kind: "name"; text: string }
    | { kind: "pause" };

/** The key a recording is filed under: the words, lower case, single-spaced. */
export const clipKey = (text: string) => text.toLowerCase().replace(/\s+/g, " ").trim();

const ENTITIES: Record<string, string> = { "&nbsp;": " ", "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": "\"", "&#39;": "'" };

/**
 * A line of the card as the listener should hear it, or null when it cannot be.
 *
 * Refused rather than smoothed over:
 * - an inversion. The red, struck-through word means "the inverse of this", a
 *   convention of the card; read as "not" it states something else for an
 *   arrangement (not adjacent-and-right is not adjacent-and-left) or a
 *   syllogism (a struck "no" means "all"). Listen items are built with
 *   inversions off, and this is the guard for one that slips through.
 * - any character a recording cannot be made of: a digit, an arrow, a symbol.
 */
export function speakHtml(html: string): Token[] | null {
    if (/is-negated/.test(html)) return null;
    const out: Token[] = [];
    const parts = html.split(/<span class="subject">([^<]*)<\/span>/);
    for (let i = 0; i < parts.length; i++) {
        if (i % 2 === 1) { out.push({ kind: "name", text: parts[i] }); continue; }
        let text = parts[i]
            .replace(/<\/?div[^>]*>/g, " , ")
            .replace(/<br\s*\/?>/g, " , ")
            .replace(/<[^>]+>/g, "")
            .replace(/&[a-z#0-9]+;/g, m => ENTITIES[m] ?? " ");
        if (/[^A-Za-z\s,.;:!?'—–-]/.test(text)) return null;
        /* Punctuation is a breath; "and" starts a new phrase. Splitting there
           is what keeps the recordings a list rather than a product: "is two
           levels below" and "and one step west of" are two clips, where a whole
           clause would need one per combination. */
        for (const piece of text.split(/[,.;:!?—–]/)) {
            const words = clipKey(piece);
            if (words) for (const p of words.split(/ (?=and )/)) out.push({ kind: "phrase", text: p });
            out.push({ kind: "pause" });
        }
        out.pop();
    }
    /* Breaths only between words, never doubled or at the ends. */
    return out.filter((t, i, a) => t.kind !== "pause" ||
        (i > 0 && i < a.length - 1 && a[i - 1].kind !== "pause"));
}

/** An item laid out for the ear: what is set up, what is stated, what is asked. */
export interface SpokenItem {
    type: EnumQuestionType;
    setup: Token[][];
    premises: Token[][];
    /** Lines read after the premises and before any question: Graph Matching's second network. */
    second?: Token[][];
    /**
     * `truth`, on a false claim, is what does hold (`Question.truth`), where
     * the mode has one and every word of it can be said.
     */
    claims: Array<{ tokens: Token[]; valid: boolean; truth?: Token[] }>;
}

/**
 * The item as it will be heard, or null if any line of it cannot be.
 *
 * Every claim of a series is asked, one after another, about premises said
 * once: the series exists because the second claim is the one the first one's
 * corner of the arrangement does not answer.
 */
export function spokenItem(q: Question): SpokenItem | null {
    if (q.answerMode && q.answerMode !== "boolean") return null;
    const lines = (xs: string[]) => {
        const out: Token[][] = [];
        for (const x of xs) { const t = speakHtml(String(x)); if (!t) return null; out.push(t); }
        return out;
    };
    const setup = lines(q.setup || []);
    const premises = lines(q.premises);
    if (!setup || !premises || !premises.length) return null;

    /*
     * Graph Matching asks about two networks, not about a claim. Its conclusion
     * is the second network's links, under other names, and read as a claim
     * after "is it true that" it would ask whether those links hold among the
     * first network's names, which is a different question with a different
     * answer. So each network is read under its own heading and the question is
     * the mode's own: whether the two have the same shape.
     */
    if (q.type === EnumQuestionType.GraphMatching) {
        if (q.series?.length) return null;
        const links = lines(Array.isArray(q.conclusion) ? q.conclusion : [q.conclusion]);
        if (!links || !links.length) return null;
        const heading = (text: string): Token[] => [{ kind: "phrase", text: clipKey(text) }];
        return {
            type: q.type,
            setup: [...setup, heading(LISTEN_FRAME.firstNetwork)],
            premises,
            second: [heading(LISTEN_FRAME.secondNetwork), ...links],
            claims: [{ tokens: heading(LISTEN_FRAME.sameShape), valid: q.isValid }],
        };
    }

    const asked = q.series?.length
        ? q.series.map(s => ({ text: s.text, valid: s.isValid, picks: !!s.choices, truth: s.truth }))
        : [{ text: Array.isArray(q.conclusion) ? q.conclusion.join(" , ") : q.conclusion, valid: q.isValid, picks: false, truth: q.truth }];
    const claims: SpokenItem["claims"] = [];
    for (const c of asked) {
        if (c.picks) return null;
        const tokens = speakHtml(String(c.text));
        if (!tokens || !tokens.length) return null;
        /* A truth that cannot be said is left out, not the item: the claim
           and its answer are whole without it. */
        const truth = !c.valid && c.truth ? speakHtml(c.truth) : null;
        claims.push(truth?.length ? { tokens, valid: c.valid, truth } : { tokens, valid: c.valid });
    }
    return { type: q.type, setup, premises, claims };
}

/**
 * Every recording an item needs, by key: phrases and names alike. With
 * `truths`, what is said after a false claim as well — needed only when the
 * session says it, so an item is not refused for a correction nobody hears.
 */
export function clipsOf(item: SpokenItem, truths = false): string[] {
    const keys = new Set<string>([clipKey(LISTEN_FRAME.ask), clipKey(LISTEN_FRAME.yes), clipKey(LISTEN_FRAME.no)]);
    const add = (ts: Token[]) => ts.forEach(t => { if (t.kind !== "pause") keys.add(clipKey(t.text)); });
    item.setup.forEach(add); item.premises.forEach(add); item.second?.forEach(add); item.claims.forEach(c => add(c.tokens));
    if (truths && item.claims.some(c => c.truth)) {
        keys.add(clipKey(LISTEN_FRAME.inFact));
        item.claims.forEach(c => { if (c.truth) add(c.truth); });
    }
    return [...keys];
}

/** One moment of the timeline: a clip, a silence, or the tone that opens an item. */
export type Step = { clip: string } | { gap: number } | { tone: true };

export interface ListenOptions {
    /** Seconds of silence to think in before an answer is given. */
    thinkSeconds: number;
    /** Say the premises again before every claim after the first. */
    repeatPremises: boolean;
    /**
     * After "false", say what does hold: "in fact, Lemon is less than
     * Pepper". A wrong answer heard once and corrected only by a word teaches
     * which word; heard with the relation, it says where the reasoning went.
     */
    sayTruth?: boolean;
    /**
     * The rate the file is played at, which is how the voice's speed is set.
     * It speeds the silences up with the words, so the silences given in
     * seconds are stretched by it here, to last those seconds when played.
     */
    playbackRate?: number;
    /**
     * Seconds of silence after each line of setup and premise; `GAPS.line`
     * when absent. Slowing the voice slows every word to buy time between
     * premises; this buys the time where it is spent, on placing the premise
     * just heard, and leaves the words at the pace they are clearest at.
     */
    lineSeconds?: number;
    /**
     * Open each claim with "is it true that" (the default). Off, the claim is
     * said bare: the longer silence before it and the silence after it are
     * what mark it as the question.
     */
    ask?: boolean;
}

/** The silences, in milliseconds. Long, because the voice is slow on purpose. */
export const GAPS = {
    word: 140,
    breath: 380,
    line: 1100,
    beforeAsk: 1600,
    afterAnswer: 1800,
    afterItem: 2600,
};

/**
 * The item as a timeline.
 *
 * Opened by a tone so an item is never mistaken for the last one's tail, then
 * the setup and premises, then each claim: asked, a silence to think in, the
 * answer. The listener sets the two silences that are for thinking — after
 * each premise and before each answer; the rest is paced for being heard once,
 * with nothing to look back at.
 */
export function planItem(item: SpokenItem, opts: ListenOptions): Step[] {
    const steps: Step[] = [{ tone: true }, { gap: GAPS.breath }];
    const say = (ts: Token[]) => ts.forEach((t, i) => {
        if (t.kind === "pause") steps.push({ gap: GAPS.breath });
        else {
            if (i > 0 && ts[i - 1].kind !== "pause") steps.push({ gap: GAPS.word });
            steps.push({ clip: clipKey(t.text) });
        }
    });
    const rate = opts.playbackRate ?? 1;
    const line = opts.lineSeconds === undefined ? GAPS.line : Math.round(opts.lineSeconds * rate * 1000);
    const lines = (xs: Token[][]) => xs.forEach(x => { say(x); steps.push({ gap: line }); });

    lines(item.setup);
    lines(item.premises);
    lines(item.second ?? []);
    item.claims.forEach((c, i) => {
        if (i > 0 && opts.repeatPremises) {
            steps.push({ clip: clipKey(LISTEN_FRAME.again) }, { gap: line });
            lines(item.premises);
            lines(item.second ?? []);
        }
        /* The extra before a question is a constant on top of the line's own
           silence, so a long pause between premises still leaves the question
           set apart from them. */
        steps.push({ gap: GAPS.beforeAsk - GAPS.line });
        if (opts.ask !== false) steps.push({ clip: clipKey(LISTEN_FRAME.ask) }, { gap: GAPS.word });
        say(c.tokens);
        steps.push({ gap: Math.round(opts.thinkSeconds * rate * 1000) });
        steps.push({ clip: clipKey(c.valid ? LISTEN_FRAME.yes : LISTEN_FRAME.no) });
        if (opts.sayTruth && !c.valid && c.truth) {
            steps.push({ gap: GAPS.breath }, { clip: clipKey(LISTEN_FRAME.inFact) }, { gap: GAPS.word });
            say(c.truth);
        }
        steps.push({ gap: GAPS.afterAnswer });
    });
    steps.push({ gap: GAPS.afterItem - GAPS.afterAnswer });
    return steps;
}

/** The tone's length, in milliseconds. */
export const TONE_MS = 260;

/** How long a timeline runs, given each clip's length in milliseconds. */
export function planMs(steps: Step[], clipMs: (key: string) => number): number {
    return steps.reduce((t, s) => t + ("clip" in s ? clipMs(s.clip) : "gap" in s ? s.gap : TONE_MS), 0);
}

/** A stretch of the session rendered as one sound file. */
export interface Chunk<T> {
    steps: Step[];
    /** The items in it, each with the moment it starts, in milliseconds. */
    items: Array<{ item: T; at: number }>;
    ms: number;
}

/**
 * The next chunk: items drawn until it runs for `targetMs`, or `left` run out.
 *
 * A few minutes rather than the whole session, because a WAV of an hour is
 * hundreds of megabytes in a phone's memory; rather than one item each,
 * because every chunk is a hand-over between files, and with the screen off
 * that is the one moment a phone may decide to stop. At least one item, however
 * long, so a long think time cannot produce an empty chunk.
 */
export function nextChunk<T>(
    draw: () => { item: T; steps: Step[] } | null,
    clipMs: (key: string) => number,
    targetMs: number,
    left = Infinity,
): Chunk<T> | null {
    const chunk: Chunk<T> = { steps: [], items: [], ms: 0 };
    while (chunk.items.length < left && (chunk.items.length === 0 || chunk.ms < targetMs)) {
        const next = draw();
        if (!next) break;
        chunk.items.push({ item: next.item, at: chunk.ms });
        chunk.steps.push(...next.steps);
        chunk.ms += planMs(next.steps, clipMs);
    }
    return chunk.items.length ? chunk : null;
}

/**
 * Whether the hub, rather than the browser, has marked the page hidden.
 *
 * Listen stops when the hub takes its frame away, and must not when the
 * screen locks, which is when it is meant to be heard; both arrive as
 * `document.hidden`. The hub's is an own property on the document
 * (shell/js/pause.js shadows the getter, then deletes it to hand back), the
 * browser's is the getter on Document's prototype.
 */
export function hiddenByHub(doc: object): boolean {
    return Object.prototype.hasOwnProperty.call(doc, "hidden") && (doc as { hidden?: unknown }).hidden === true;
}
