import { Component, NgZone, OnDestroy } from "@angular/core";
import { EnumQuestionType } from "../../constants/question.constants";
import { QUESTION_TYPE_SETTING_PARAMS } from "../../constants/settings.constants";
import { LS_LISTEN } from "../../constants/local-storage.constants";
import { drawListenItem } from "../../generators/listen";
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
    /** Items in a session; 0 for no end. */
    puzzles: number;
    speed: number;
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
    puzzles: 20,
    speed: 1,
};

/** A few minutes of sound per file: see `nextChunk` for why. */
const CHUNK_MS = 150_000;

interface Playing { n: number; item: SpokenItem; at: number; }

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
            return s;
        } catch { return { ...DEFAULTS, types: [...DEFAULTS.types] }; }
    }
    save() {
        try { localStorage.setItem(LS_LISTEN, JSON.stringify(this.settings)); } catch { /* storage off */ }
        if (this.audio) this.audio.playbackRate = this.settings.speed;
    }
    isOn(t: EnumQuestionType) { return this.settings.types.includes(t); }
    toggle(t: EnumQuestionType) {
        const on = this.isOn(t);
        if (on && this.settings.types.length === 1) return;     // never none
        this.settings.types = on ? this.settings.types.filter(x => x !== t) : [...this.settings.types, t];
        this.save();
    }
    /** The premise count a mode is built with: the setting, inside what the mode accepts. */
    premisesFor(t: EnumQuestionType) {
        const p = QUESTION_TYPE_SETTING_PARAMS[t];
        return Math.min(Math.max(this.settings.premises, p.minNumOfPremises), p.maxNumOfPremises);
    }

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
        audio.onplay = () => this.zone.run(() => { if (this.current) this.state = "playing"; });
        audio.onpause = () => this.zone.run(() => { if (this.state === "playing") this.state = "paused"; });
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
        if (!next) { this.current = undefined; this.state = "done"; return; }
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
            playbackRate: this.settings.speed,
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
        return drawListenItem(this.settings.types, t => this.premisesFor(t), { meta: this.settings.meta }, k => clips.has(k));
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
    question(ts: Token[]): string { return `${cap(LISTEN_FRAME.ask)} ${this.words(ts)}?`; }
    private words(ts: Token[]) {
        return ts.map(t => t.kind === "pause" ? "," : t.text).join(" ").replace(/ ,/g, ",");
    }
}
