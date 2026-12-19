import { Component, NgZone, OnDestroy } from "@angular/core";
import { EnumQuestionType } from "../../constants/question.constants";
import { QUESTION_TYPE_SETTING_PARAMS } from "../../constants/settings.constants";
import { LS_LISTEN } from "../../constants/local-storage.constants";
import { drawListenItem, listenPremisesFor, listenTypesAt } from "../../generators/listen";
import {
    Chunk, LISTEN_FRAME, LISTEN_TYPES, SpokenItem, Token, hiddenByHub, nextChunk, planItem,
} from "../../utils/listen.utils";
import { renderSteps, trimSilence, wavBytes } from "../../utils/listen-render.utils";

interface ListenSettings {
    types: EnumQuestionType[];
    premises: number;
    meta: boolean;
    thinkSeconds: number;
    repeatPremises: boolean;
    /** After "false", say what does hold. */
    sayTruth: boolean;
    /** Items in a session; 0 for no end. */
    puzzles: number;
    speed: number;
    /** Seconds of silence after each premise, at any voice speed. */
    premiseGap: number;
    /** Two or three questions about a puzzle rather than one. */
    series: boolean;
    /** Questions in 2D, 3D and 4D space say how many steps. */
    distances: boolean;
    /** Open each question with "is it true that". */
    askPhrase: boolean;
}

const DEFAULTS: ListenSettings = {
    types: [
        EnumQuestionType.Distinction, EnumQuestionType.ComparisonNumerical,
        EnumQuestionType.ComparisonChronological, EnumQuestionType.Syllogism,
        EnumQuestionType.LinearArrangement, EnumQuestionType.Direction3DSpatial,
    ],
    premises: 3,
    meta: false,
    thinkSeconds: 12,
    repeatPremises: false,
    sayTruth: false,
    puzzles: 20,
    speed: 1,
    premiseGap: 1,
    /* One question a puzzle. Two or three was what every item asked before
       there was a choice, and on a short item it was the bulk of the listening. */
    series: false,
    distances: false,
    askPhrase: true,
};

/** A few minutes of sound per file: see `nextChunk` for why. */
const CHUNK_MS = 150_000;

interface Playing { n: number; item: SpokenItem; at: number; }

/** The Android app's listening service (tools/apk/native/ListenServicePlugin.java). */
interface NativeListen {
    start(o: { title: string; text: string }): Promise<void>;
    update(o: { title?: string; text?: string; playing?: boolean }): Promise<void>;
    stop(): Promise<void>;
    addListener(event: "action", cb: (e: { action: string }) => void): Promise<{ remove(): Promise<void> }>;
}

/**
 * The service, when the page runs in the Android app; null in a browser.
 *
 * In the app the page is in a WebView, which plays on with the screen off by
 * itself, but Android freezes an app that has nothing in the foreground, and a
 * WebView turns no Media Session into lock-screen controls. The service is how
 * the app says something is playing, and its notification carries the
 * controls. Looked for here and on the hub's window too, since Syllogimous
 * runs in a frame of the hub there, as rrt finds the speech plugin.
 */
function nativeListen(): NativeListen | null {
    for (const w of [window, window.parent, window.top]) {
        try {
            const cap = (w as any)?.Capacitor;
            if (cap?.isPluginAvailable?.("ListenService")) return cap.Plugins.ListenService as NativeListen;
        } catch { /* a frame of another origin: not ours to ask */ }
    }
    return null;
}

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/**
 * Listen: the game read aloud, nothing to press.
 *
 * Built for a walk with the phone in a pocket. Phones keep an audio file
 * playing with the screen locked and stop nearly everything else, so each few
 * minutes of the session is rendered ahead into one WAV (utils/listen-render)
 * and played by an ordinary audio element; the next is rendered while this one
 * plays. The lock screen's play, pause, next and previous work through the
 * Media Session, and next and previous step between puzzles.
 *
 * It stops when the hub takes the frame away, which the hub signals by marking
 * the document hidden — but a locked screen marks it hidden too, and that is
 * exactly when it must go on. The two are told apart by who set it: the hub
 * overrides `document.hidden` on the document itself (shell/js/pause.js), the
 * browser reports it through the prototype.
 */
@Component({
    selector: "app-listen",
    templateUrl: "./listen.component.html",
    styleUrls: ["./listen.component.css"],
})
export class ListenComponent implements OnDestroy {
    readonly types = LISTEN_TYPES;
    readonly sessionSizes = [10, 20, 40, 0];
    settings: ListenSettings = this.load();

    state: "idle" | "loading" | "playing" | "paused" | "done" = "idle";
    error = "";
    playing?: Playing;
    served = 0;
    showText = false;

    private audio?: HTMLAudioElement;
    private clips?: Map<string, Float32Array>;
    private rate = 22050;
    private current?: { url: string; chunk: Chunk<Playing> };
    private next?: { url: string; chunk: Chunk<Playing> } | null;
    private drawn = 0;
    private stopped = false;
    private native = nativeListen();
    /** The service has been started for this session. */
    private nativeOn = false;
    private nativeHandle?: Promise<{ remove(): Promise<void> } | null>;

    constructor(private zone: NgZone) {
        document.addEventListener("visibilitychange", this.onVisibility);
    }

    ngOnDestroy() {
        document.removeEventListener("visibilitychange", this.onVisibility);
        this.stop();
    }

    /* ---------- settings ---------- */

    private load(): ListenSettings {
        try {
            const raw = JSON.parse(localStorage.getItem(LS_LISTEN) || "null");
            const s = { ...DEFAULTS, ...raw } as ListenSettings;
            s.types = (s.types || []).filter(t => LISTEN_TYPES.includes(t));
            if (!s.types.length) s.types = [...DEFAULTS.types];
            /* A number box can be emptied, which stores null: read as the default. */
            if (!(s.premiseGap >= 0)) s.premiseGap = DEFAULTS.premiseGap;
            return s;
        } catch { return { ...DEFAULTS, types: [...DEFAULTS.types] }; }
    }
    save() {
        try { localStorage.setItem(LS_LISTEN, JSON.stringify(this.settings)); } catch { /* storage off */ }
        if (this.audio) this.audio.playbackRate = this.settings.speed;
    }
    isOn(t: EnumQuestionType) { return this.settings.types.includes(t); }
    /* All, or back to the defaults. Not "none": the list is never empty (see
       toggle), so the second shortcut is the starting set instead. */
    allTypes() { this.settings.types = [...LISTEN_TYPES]; this.save(); }
    defaultTypes() { this.settings.types = [...DEFAULTS.types]; this.save(); }
    toggle(t: EnumQuestionType, e?: Event) {
        const on = this.isOn(t);
        if (on && this.settings.types.length === 1) {
            /* Never none. The box was unticked by the click itself, and with the
               setting unchanged Angular has no reason to tick it again: it showed
               off while the mode stayed on. */
            if (e?.target) (e.target as HTMLInputElement).checked = true;
            return;
        }
        this.settings.types = on ? this.settings.types.filter(x => x !== t) : [...this.settings.types, t];
        this.save();
    }
    /** The fewest premises a mode can be built with. */
    minFor(t: EnumQuestionType) { return QUESTION_TYPE_SETTING_PARAMS[t].minNumOfPremises; }
    /** A ticked mode that sits out at this premise count, because it needs more. */
    sitsOut(t: EnumQuestionType) { return this.isOn(t) && this.minFor(t) > this.settings.premises; }
    /** The ticked modes that sit out, for the note under the list. */
    sittingOut() { return this.settings.types.filter(t => this.sitsOut(t)); }

    /* ---------- the session ---------- */

    async start() {
        this.error = ""; this.stopped = false; this.drawn = 0; this.served = 0; this.playing = undefined;
        /*
         * Started here, inside the tap, on a moment of silence: a phone lets an
         * audio element play only from a gesture, and the real sound is ready
         * only after the voice is decoded and the first chunk rendered.
         */
        const audio = this.audio ?? (this.audio = new Audio());
        audio.src = URL.createObjectURL(new Blob([wavBytes(new Float32Array(this.rate / 10), this.rate)], { type: "audio/wav" }));
        audio.play().catch(() => { /* an unlock that fails is retried by the real play */ });
        this.state = "loading";
        try {
            if (!this.clips) this.clips = await this.decodeVoice();
            if (this.stopped) return;
            if (!listenTypesAt(this.settings.types, this.settings.premises).length) {
                throw new Error(`None of the ticked modes can be built with ${this.settings.premises} premises.`);
            }
            const first = this.render();
            if (!first) throw new Error("No item could be built from these settings.");
            this.current = first;
            this.wire(audio);
            this.playChunk(first);
            setTimeout(() => this.prepareNext(), 0);
        } catch (e: any) {
            this.error = e?.message || String(e);
            this.state = "idle";
        }
    }

    pause() { this.audio?.pause(); }
    resume() { this.audio?.play(); }

    stop() {
        this.endNative();
        this.stopped = true;
        if (this.audio) { this.audio.pause(); this.audio.removeAttribute("src"); this.audio.load(); }
        for (const c of [this.current, this.next]) if (c) URL.revokeObjectURL(c.url);
        this.current = undefined; this.next = undefined;
        if (this.state !== "idle") this.state = this.state === "loading" ? "idle" : "done";
        if ("mediaSession" in navigator) navigator.mediaSession.metadata = null;
    }

    /** Step to the start of the next or previous puzzle in what is playing. */
    skip(dir: 1 | -1) {
        const a = this.audio, c = this.current;
        if (!a || !c) return;
        const now = a.currentTime * 1000;
        const i = c.chunk.items.findIndex((x, k) => k === c.chunk.items.length - 1 || c.chunk.items[k + 1].at > now);
        const to = c.chunk.items[i + dir];
        if (to) a.currentTime = to.at / 1000;
        else if (dir < 0) a.currentTime = c.chunk.items[i].at / 1000;
        else a.currentTime = Math.max(0, a.duration - 0.05);    // past the last: on to the next chunk
    }

    private wire(audio: HTMLAudioElement) {
        audio.onplay = () => this.zone.run(() => {
            if (!this.current) return;
            this.state = "playing";
            this.toNative(true);
        });
        audio.onpause = () => this.zone.run(() => {
            /* A chunk that ends fires pause before ended: a hand-over to the next
               file, not a pause. Taken as one, the page flickered to Paused at
               every hand-over and the app let go of its wake lock exactly when
               the next file had to be started. */
            if (audio.ended) return;
            if (this.state === "playing") { this.state = "paused"; this.toNative(false); }
        });
        audio.ontimeupdate = () => this.zone.run(() => this.track());
        audio.onended = () => this.zone.run(() => this.advance());
        if ("mediaSession" in navigator) {
            const ms = navigator.mediaSession;
            ms.setActionHandler("play", () => this.zone.run(() => this.resume()));
            ms.setActionHandler("pause", () => this.zone.run(() => this.pause()));
            ms.setActionHandler("stop", () => this.zone.run(() => this.stop()));
            ms.setActionHandler("nexttrack", () => this.zone.run(() => this.skip(1)));
            ms.setActionHandler("previoustrack", () => this.zone.run(() => this.skip(-1)));
        }
        /* The notification's buttons: carried out here, and the new state told back. */
        if (this.native && !this.nativeHandle) {
            this.nativeHandle = this.native.addListener("action", e => this.zone.run(() => {
                if (e.action === "pause") this.pause();
                else if (e.action === "play") this.resume();
                else if (e.action === "stop") this.stop();
            })).catch(() => null);
        }
    }

    /** What the notification says: the puzzle, as the lock screen's title does. */
    private nowText(): string {
        const p = this.playing;
        if (!p) return "Starting";
        return `Puzzle ${p.n}${this.settings.puzzles ? ` of ${this.settings.puzzles}` : ""} · ${p.item.type}`;
    }

    /** Playing or paused, to the app's service; started on the session's first play. */
    private toNative(playing: boolean) {
        const n = this.native;
        if (!n) return;
        if (!this.nativeOn) {
            /* Only a play starts it, and that comes from a tap in the app: Android
               refuses to start a foreground service from the background. */
            if (!playing) return;
            this.nativeOn = true;
            n.start({ title: "Syllogimous · Listen", text: this.nowText() }).catch(() => { this.nativeOn = false; });
        } else {
            n.update({ text: this.nowText(), playing }).catch(() => { /* gone: nothing to tell */ });
        }
    }

    private endNative() {
        if (this.native && this.nativeOn) this.native.stop().catch(() => { /* already gone */ });
        this.nativeOn = false;
        const h = this.nativeHandle;
        this.nativeHandle = undefined;
        h?.then(x => x?.remove()).catch(() => { /* already gone */ });
    }

    private playChunk(c: { url: string; chunk: Chunk<Playing> }) {
        const a = this.audio!;
        a.src = c.url;
        a.playbackRate = this.settings.speed;
        a.play().catch(e => this.zone.run(() => { this.error = `The phone would not play: ${e?.message || e}`; }));
        this.track();
    }

    /** One chunk ended: the next is already rendered, or is rendered now. */
    private advance() {
        if (this.stopped || !this.current) return;
        URL.revokeObjectURL(this.current.url);
        const next = this.next === undefined ? this.render() : this.next;
        this.next = undefined;
        if (!next) { this.current = undefined; this.state = "done"; this.endNative(); return; }
        this.current = next;
        this.playChunk(next);
        setTimeout(() => this.prepareNext(), 0);
    }

    private prepareNext() {
        if (this.stopped || this.next !== undefined) return;
        this.next = this.render();
    }

    /** The puzzle being heard, for the page and the lock screen. */
    private track() {
        const a = this.audio, c = this.current;
        if (!a || !c) return;
        const now = a.currentTime * 1000;
        const p = [...c.chunk.items].reverse().find(x => x.at <= now)?.item;
        if (!p || p === this.playing) return;
        this.playing = p;
        this.served = Math.max(this.served, p.n);
        if (this.nativeOn) this.native!.update({ text: this.nowText() }).catch(() => { /* gone */ });
        if ("mediaSession" in navigator && "MediaMetadata" in window) {
            navigator.mediaSession.metadata = new MediaMetadata({
                title: `Puzzle ${p.n}${this.settings.puzzles ? ` of ${this.settings.puzzles}` : ""}`,
                artist: p.item.type, album: "Syllogimous — Listen",
            });
        }
    }

    /** The next few minutes of the session as a sound file, or null when it is over. */
    private render(): { url: string; chunk: Chunk<Playing> } | null {
        const clips = this.clips!;
        const left = this.settings.puzzles ? this.settings.puzzles - this.drawn : Infinity;
        if (left <= 0) return null;
        const opts = {
            thinkSeconds: this.settings.thinkSeconds, repeatPremises: this.settings.repeatPremises,
            playbackRate: this.settings.speed, sayTruth: this.settings.sayTruth,
            lineSeconds: Math.min(30, Math.max(0.3, Number(this.settings.premiseGap) || 0)),
            ask: this.settings.askPhrase,
        };
        const chunk = nextChunk<Playing>(() => {
            const item = this.draw();
            if (!item) return null;
            return { item: { n: ++this.drawn, item, at: 0 }, steps: planItem(item, opts) };
        }, k => clips.get(k)!.length / this.rate * 1000, CHUNK_MS, left);
        if (!chunk) return null;
        chunk.items.forEach(x => x.item.at = x.at);
        const pcm = renderSteps(chunk.steps, clips, this.rate);
        return { url: URL.createObjectURL(new Blob([wavBytes(pcm, this.rate)], { type: "audio/wav" })), chunk };
    }

    /** An item of a mode drawn from the chosen ones, every word of it recorded. */
    private draw(): SpokenItem | null {
        const clips = this.clips!;
        const s = this.settings;
        return drawListenItem(listenTypesAt(s.types, s.premises), t => listenPremisesFor(t, s.premises),
            { meta: s.meta, sayTruth: s.sayTruth, series: s.series, distances: s.distances }, k => clips.has(k));
    }

    /** Every recording, decoded once: an MP3 each, from one file and its index. */
    private async decodeVoice(): Promise<Map<string, Float32Array>> {
        const [index, bin] = await Promise.all([
            fetch("assets/listen/voice.json").then(r => r.json()),
            fetch("assets/listen/voice.bin").then(r => r.arrayBuffer()),
        ]);
        this.rate = index.sampleRate;
        const Ctx = (window as any).OfflineAudioContext || (window as any).webkitOfflineAudioContext;
        const ctx: OfflineAudioContext = new Ctx(1, 1, this.rate);
        const out = new Map<string, Float32Array>();
        const entries = Object.entries(index.clips as Record<string, [number, number, number]>);
        await Promise.all(entries.map(([key, [off, len]]) =>
            new Promise<void>((done, fail) => ctx.decodeAudioData(bin.slice(off, off + len),
                buf => { out.set(key, trimSilence(buf.getChannelData(0), this.rate)); done(); },
                err => fail(err || new Error(`Could not decode "${key}"`))))));
        return out;
    }

    private onVisibility = () => {
        if (hiddenByHub(document)) this.zone.run(() => this.stop());
    };

    /* ---------- the transcript ---------- */

    line(ts: Token[]): string { return cap(this.words(ts)) + "."; }
    /** A claim as it is asked: "Is it true that some Kettle is not Comet?" */
    question(ts: Token[]): string {
        return this.settings.askPhrase ? `${cap(LISTEN_FRAME.ask)} ${this.words(ts)}?` : `${cap(this.words(ts))}?`;
    }
    /** What holds after a false claim: "In fact, Lemon is less than Pepper." */
    truth(ts: Token[]): string { return `${cap(LISTEN_FRAME.inFact)}, ${this.words(ts)}.`; }
    private words(ts: Token[]) {
        return ts.map(t => t.kind === "pause" ? "," : t.text).join(" ").replace(/ ,/g, ",");
    }
}
