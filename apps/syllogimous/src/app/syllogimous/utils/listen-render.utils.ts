/**
 * A Listen timeline turned into sound: samples in, a WAV file out.
 *
 * Mixed by hand into one buffer rather than scheduled on an OfflineAudioContext:
 * a timeline is clips laid end to end with silence between, which is a copy,
 * and doing it here makes the result exact and checkable under node. Only
 * decoding the recordings needs a browser (see the Listen page).
 *
 * The output is a plain WAV because it is what a phone plays from a blob with
 * the screen off, with no encoder to ship. It is large — 44 kB a second at the
 * voice's 22 kHz — which is why a session is rendered in chunks of a few minutes.
 */

import { Step, TONE_MS } from "./listen.utils";

/**
 * A recording without the silence around it, its edges faded.
 *
 * The clips are stored trimmed, but an MP3 decodes with its encoder's padding
 * at both ends, about 50 ms of nothing that would otherwise be added to every
 * pause the timeline sets.
 *
 * The threshold is low on purpose, about -54 dBFS. The quiet end of a word,
 * the th of "south", the v of "above", an n dying away, lies well below the
 * 0.01 (-40 dBFS) this used, which cut such endings off mid-sound a second
 * time after the recorder had (tools/listen-voice.py trims the same way now).
 * The fade takes out the click of a cut through a sound that has not reached
 * zero; inside the kept margin, it touches only silence.
 */
export function trimSilence(pcm: Float32Array, rate: number, threshold = 0.002, padMs = 40, fadeMs = 10): Float32Array {
    let start = 0, end = pcm.length;
    while (start < end && Math.abs(pcm[start]) < threshold) start++;
    while (end > start && Math.abs(pcm[end - 1]) < threshold) end--;
    const pad = Math.round(rate * padMs / 1000);
    const out = pcm.slice(Math.max(0, start - pad), Math.min(pcm.length, end + pad));
    const fade = Math.min(Math.round(rate * fadeMs / 1000), out.length >> 1);
    for (let i = 0; i < fade; i++) {
        const g = 0.5 - 0.5 * Math.cos(Math.PI * i / fade);
        out[i] *= g;
        out[out.length - 1 - i] *= g;
    }
    return out;
}

/**
 * The tone that opens an item: two soft notes, rising.
 *
 * So that a new item is announced by something that is not a word — the first
 * premise is otherwise easy to hear as the tail of the last item's answer.
 */
function tone(out: Float32Array, at: number, rate: number) {
    const n = Math.round(rate * TONE_MS / 1000), half = n >> 1;
    for (let i = 0; i < n; i++) {
        const f = i < half ? 523.25 : 659.25;            // C5, then E5
        const local = i < half ? i : i - half, len = i < half ? half : n - half;
        const env = Math.sin(Math.PI * local / len);      // no click at either edge
        out[at + i] += 0.18 * env * Math.sin(2 * Math.PI * f * i / rate);
    }
}

/**
 * The timeline's samples. A clip missing from `clips` throws: the item was
 * supposed to be refused before it got here (see `spokenItem`), and a gap where
 * a word should be is the one failure a listener cannot notice.
 */
export function renderSteps(steps: Step[], clips: Map<string, Float32Array>, rate: number): Float32Array {
    const len = (s: Step) => "clip" in s ? clipOf(s.clip).length
        : "gap" in s ? Math.round(rate * s.gap / 1000) : Math.round(rate * TONE_MS / 1000);
    const clipOf = (key: string) => {
        const c = clips.get(key);
        if (!c) throw new Error(`No recording for "${key}"`);
        return c;
    };
    const out = new Float32Array(steps.reduce((t, s) => t + len(s), 0));
    let at = 0;
    for (const s of steps) {
        if ("clip" in s) out.set(clipOf(s.clip), at);
        else if ("tone" in s) tone(out, at, rate);
        at += len(s);
    }
    return out;
}

/** Mono 16-bit PCM in a RIFF header, the plainest file every player opens. */
export function wavBytes(pcm: Float32Array, rate: number): Uint8Array {
    const bytes = new Uint8Array(44 + pcm.length * 2);
    const v = new DataView(bytes.buffer);
    const str = (at: number, s: string) => { for (let i = 0; i < s.length; i++) bytes[at + i] = s.charCodeAt(i); };
    str(0, "RIFF"); v.setUint32(4, 36 + pcm.length * 2, true); str(8, "WAVE");
    str(12, "fmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, rate, true); v.setUint32(28, rate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true);
    str(36, "data"); v.setUint32(40, pcm.length * 2, true);
    for (let i = 0; i < pcm.length; i++) {
        const x = Math.max(-1, Math.min(1, pcm[i]));
        v.setInt16(44 + i * 2, x < 0 ? x * 0x8000 : x * 0x7fff, true);
    }
    return bytes;
}
