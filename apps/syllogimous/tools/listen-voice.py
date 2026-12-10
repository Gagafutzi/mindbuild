#!/usr/bin/env python3
"""Records every phrase Listen can say: src/assets/listen/voice.bin + voice.json.

    pip install piper-tts lameenc numpy
    # the voice: en_US-ljspeech-medium.onnx and .onnx.json, from
    # https://huggingface.co/rhasspy/piper-voices/tree/main/en/en_US/ljspeech/medium
    python3 tools/listen-voice.py path/to/en_US-ljspeech-medium.onnx [--fresh] [--takes=5] [--again="is east|south"]

Reads src/assets/listen/phrases.json (written by tools/listen-phrases.mjs) and
records each phrase, slowly, with Piper: once, or with --takes as the best of
several by speech recognition (pip install faster-whisper for that). The voice is LJSpeech: trained on
the LJ Speech dataset, which is in the public domain, so the recordings carry no
licence of their own. Piper itself (MIT) runs only here; nothing of it ships.

Each clip is trimmed of the silence Piper leaves around it (the page sets its
own pauses) and stored as a mono MP3, which every browser decodes. They are
concatenated into one file, with an index of where each starts, how long it is
in bytes, and how long it plays, so the page can plan a session's length before
decoding anything.
"""
import json
import sys
import wave
import io
from pathlib import Path

import lameenc
import numpy as np
from piper import PiperVoice, SynthesisConfig

ROOT = Path(__file__).resolve().parent.parent
LISTEN = ROOT / "src" / "assets" / "listen"
# A phrase already recorded at the same settings keeps its recording: Piper
# varies every take, so recording everything again would change how every
# phrase a player already knows sounds, to add one. --fresh records them all.
FRESH = "--fresh" in sys.argv
# --takes=N: record each phrase N times and keep the take speech recognition
# hears most nearly as written (needs faster-whisper). The voice varies every
# take, and some takes are simply wrong, the same way however often the page
# plays them: "north" alone heard as "noise", "south relative to" as "self
# relative to". One take was the luck of the draw.
TAKES = int(next((a.split("=", 1)[1] for a in sys.argv if a.startswith("--takes=")), "1"))
# --again="is east|south": record these phrases again, keeping the rest.
AGAIN = {" ".join(p.lower().split()) for a in sys.argv if a.startswith("--again=") for p in a[8:].split("|")}
ARGS = [a for a in sys.argv[1:] if not a.startswith("--")]
OUT = Path(ARGS[1]) if len(ARGS) > 1 else LISTEN  # somewhere else, to compare takes
# Slower than the voice's own pace: a puzzle is heard once, with nothing to look back at.
LENGTH_SCALE = 1.3
# Slower again for a lone word ("all", "is", "no", "north"), which has nothing
# around it to be recognised by: at the phrases' pace "is" was heard as "ifs" and
# "all" as "ah". See `spoken` for the measurements.
WORD_SCALE = 1.6
BITRATE = 40
EDGE_DB = -55     # a 5 ms frame quieter than this (RMS) is silence
PAD_MS, FADE_IN_MS, FADE_OUT_MS = 40, 5, 20
# Recorded with the clips: a voice trimmed another way is recorded again whole.
TRIM = f"rms {EDGE_DB} dBFS, {PAD_MS} ms kept, faded {FADE_IN_MS}/{FADE_OUT_MS} ms"


def trim(samples: bytes) -> bytes:
    """
    Drops the silence at both ends, keeping 40 ms, and fades the edges.

    A word ends where its 5 ms frames fall below -55 dBFS. It used to end at the
    last sample above a fixed amplitude (300 of 32768, about -41 dBFS) plus
    30 ms, and the quiet end of a word lies below that: the th of "south", the
    v of "above", an n dying away. 139 of 228 phrases lost more than 20 ms of
    their ending, up to 145 ms, cut off mid-sound, which with no fade can
    click. The fades lie inside the kept margin, so they touch only silence.
    """
    x = np.frombuffer(samples, dtype=np.int16).astype(np.float32)
    f = int(0.005 * RATE)
    n = len(x) // f
    rms = np.sqrt((x[:n * f].reshape(n, f) ** 2).mean(axis=1)) / 32768
    on = np.nonzero(rms > 10 ** (EDGE_DB / 20))[0]
    if not len(on):
        return samples
    pad = int(PAD_MS / 1000 * RATE)
    y = x[max(0, on[0] * f - pad):min(len(x), (on[-1] + 1) * f + pad)].copy()
    fin, fout = int(FADE_IN_MS / 1000 * RATE), int(FADE_OUT_MS / 1000 * RATE)
    y[:fin] *= 0.5 - 0.5 * np.cos(np.pi * np.arange(fin) / fin)
    y[-fout:] *= (0.5 - 0.5 * np.cos(np.pi * np.arange(fout) / fout))[::-1]
    return np.clip(np.round(y), -32768, 32767).astype(np.int16).tobytes()


def mp3(samples: bytes) -> bytes:
    enc = lameenc.Encoder()
    enc.set_bit_rate(BITRATE)
    enc.set_in_sample_rate(RATE)
    enc.set_channels(1)
    enc.set_quality(2)
    return enc.encode(samples) + enc.flush()


FINAL = {"true", "false", "the premises again"}


def lone_word(phrase: str) -> bool:
    """A single word that is not a name: names are recorded at the phrases' pace."""
    return " " not in phrase and not phrase[0].isupper() and phrase not in FINAL


def spoken(phrase: str) -> str:
    """
    How a phrase is handed to the voice: ended by a full stop, except a lone
    word, which is ended by a comma, said as if the sentence went on, as it
    does. Measured by speech recognition (Whisper base.en) over 180 lines put
    together as the page puts them, as the share of words misheard:

        everything at 1.3, full stops            9.9%  10.0%
        everything at 1.3, commas                9.7%   9.9%
        lone words at 1.7, full stops           11.1%
        lone words at 1.6, commas                6.8%   8.1%

    Piper varies every take, so the same settings differ by a point or two;
    only the last row is better than that.
    """
    return phrase[0].upper() + phrase[1:] + ("," if lone_word(phrase) else ".")


VOICE = "Piper en_US-ljspeech-medium (LJ Speech, public domain)"
voice = PiperVoice.load(ARGS[0])
# The voice reads text through British espeak ("en"), which says "north" with no
# r, nˈɔːθ, and alone that was heard as "noise" in every take at every pace and
# ending tried (0 of 25); spelt nˈɔːɹθ it was heard right 5 of 5. Every other
# phrase is better in "en": the whole voice in "en-us" was heard right 19 of 50
# against 35 of 50. Inside a phrase ("two steps north of") either is fine.
RESPELL = {"nˈɔːθ": "nˈɔːɹθ"}
espeak = voice.phonemize


def phonemize(text: str) -> list:
    out = []
    for sentence in espeak(text):
        p = "".join(sentence)
        for was, now in RESPELL.items():
            p = p.replace(was, now)
        out.append(list(p))
    return out


voice.phonemize = phonemize
RATE = voice.config.sample_rate
config = SynthesisConfig(length_scale=LENGTH_SCALE)
word_config = SynthesisConfig(length_scale=WORD_SCALE)
phrases = json.loads((LISTEN / "phrases.json").read_text())

def take(phrase: str) -> bytes:
    buf = io.BytesIO()
    with wave.open(buf, "wb") as w:
        voice.synthesize_wav(spoken(phrase), w, syn_config=word_config if lone_word(phrase) else config)
    buf.seek(0)
    with wave.open(buf) as r:
        return trim(r.readframes(r.getnframes()))


NUMBERS = "zero one two three four five six seven eight nine ten".split()


def letters(s: str) -> str:
    """Letters and spaces only, numbers as words: recognition writes "five" as 5."""
    words = "".join(c for c in s.lower().replace("-", " ") if c.isalnum() or c == " ").split()
    return " ".join(NUMBERS[int(w)] if w.isdigit() and int(w) < len(NUMBERS) else w for w in words)


def distance(a: str, b: str) -> int:
    d = list(range(len(b) + 1))
    for i in range(1, len(a) + 1):
        p, d[0] = d[0], i
        for j in range(1, len(b) + 1):
            p, d[j] = d[j], min(d[j] + 1, d[j - 1] + 1, p + (a[i - 1] != b[j - 1]))
    return d[-1]


# Two listeners, not one: a take picked by one recogniser alone was heard
# right by it, but by the other, larger one 12 of 228 were not ("is east" as
# "is beast", "is west" as "is worst"). What both hear right is more likely
# simply right.
ASR = ("base.en", "small.en")
asr = []
misheard = []


def pick(phrase: str, takes: list) -> bytes:
    """The take heard most nearly as written: fewest letters wrong, then surest."""
    if len(takes) == 1:
        return takes[0]
    if not asr:
        from faster_whisper import WhisperModel
        asr.extend(WhisperModel(m, device="cpu", compute_type="int8") for m in ASR)
    best = None
    for pcm in takes:
        x = np.frombuffer(pcm, dtype=np.int16).astype(np.float32) / 32768
        x16 = np.interp(np.arange(0, len(x), RATE / 16000), np.arange(len(x)), x).astype(np.float32)
        pad = np.zeros(8000, np.float32)
        wrong, sure, heard = 0, 0.0, []
        for m in asr:
            segs = list(m.transcribe(np.concatenate([pad, x16, pad]), language="en", beam_size=5)[0])
            heard.append(letters(" ".join(s.text for s in segs)))
            wrong += distance(letters(phrase), heard[-1])
            sure += sum(s.avg_logprob for s in segs) / len(segs) if segs else -9
        if best is None or (wrong, -sure) < best[0]:
            best = ((wrong, -sure), pcm, heard)
    if best[0][0]:
        misheard.append(f"{phrase!r} best heard as " + " / ".join(map(repr, best[2])))
    return best[1]


kept, kept_blob = {}, b""
if not FRESH and (OUT / "voice.json").exists():
    old = json.loads((OUT / "voice.json").read_text())
    if (old.get("voice"), old.get("lengthScale"), old.get("wordScale"), old.get("sampleRate"), old.get("trim"),
            old.get("respell")) == (VOICE, LENGTH_SCALE, WORD_SCALE, RATE, TRIM, RESPELL):
        kept, kept_blob = old["clips"], (OUT / "voice.bin").read_bytes()

blob = bytearray()
index = {}
recorded = 0
for phrase in phrases:
    key = " ".join(phrase.lower().split())
    if key in kept and key not in AGAIN:
        off, size, ms = kept[key]
        index[key] = [len(blob), size, ms]
        blob += kept_blob[off:off + size]
        continue
    recorded += 1
    pcm = pick(phrase, [take(phrase) for _ in range(TAKES)])
    data = mp3(pcm)
    index[key] = [len(blob), len(data), round(len(pcm) / 2 / RATE * 1000)]
    blob += data

(OUT / "voice.bin").write_bytes(bytes(blob))
(OUT / "voice.json").write_text(json.dumps({
    "voice": VOICE,
    "lengthScale": LENGTH_SCALE,
    "wordScale": WORD_SCALE,
    "trim": TRIM,
    "respell": RESPELL,
    "sampleRate": RATE,
    "clips": index,
}, separators=(",", ":")) + "\n")
if TAKES > 1:
    print(f"best of {TAKES} takes; {len(misheard)} phrases misheard by {' or '.join(ASR)} in every take:")
    for m in misheard:
        print("  ", m)
print(f"{len(index)} clips ({recorded} recorded, {len(index) - recorded} kept), {len(blob) / 1024:.0f} KiB, "
      f"{sum(v[2] for v in index.values()) / 1000:.0f} s of speech")
