#!/usr/bin/env python3
"""Records every phrase Listen can say: src/assets/listen/voice.bin + voice.json.

    pip install piper-tts lameenc
    # the voice: en_US-ljspeech-medium.onnx and .onnx.json, from
    # https://huggingface.co/rhasspy/piper-voices/tree/main/en/en_US/ljspeech/medium
    python3 tools/listen-voice.py path/to/en_US-ljspeech-medium.onnx [--fresh]

Reads src/assets/listen/phrases.json (written by tools/listen-phrases.mjs) and
records each phrase once, slowly, with Piper. The voice is LJSpeech: trained on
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
from piper import PiperVoice, SynthesisConfig

ROOT = Path(__file__).resolve().parent.parent
LISTEN = ROOT / "src" / "assets" / "listen"
# A phrase already recorded at the same settings keeps its recording: Piper
# varies every take, so recording everything again would change how every
# phrase a player already knows sounds, to add one. --fresh records them all.
FRESH = "--fresh" in sys.argv
ARGS = [a for a in sys.argv[1:] if a != "--fresh"]
OUT = Path(ARGS[1]) if len(ARGS) > 1 else LISTEN  # somewhere else, to compare takes
# Slower than the voice's own pace: a puzzle is heard once, with nothing to look back at.
LENGTH_SCALE = 1.3
# Slower again for a lone word ("all", "is", "no", "north"), which has nothing
# around it to be recognised by: at the phrases' pace "is" was heard as "ifs" and
# "all" as "ah". See `spoken` for the measurements.
WORD_SCALE = 1.6
BITRATE = 40
THRESHOLD = 300  # 16-bit amplitude below which a frame is silence


def trim(samples: bytes) -> bytes:
    """Drops the silence at both ends, keeping 30 ms so no consonant is clipped."""
    n = len(samples) // 2
    vals = memoryview(samples).cast("h")
    start, end = 0, n
    while start < n and abs(vals[start]) < THRESHOLD:
        start += 1
    while end > start and abs(vals[end - 1]) < THRESHOLD:
        end -= 1
    pad = int(0.03 * RATE)
    start, end = max(0, start - pad), min(n, end + pad)
    return samples[start * 2:end * 2]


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
RATE = voice.config.sample_rate
config = SynthesisConfig(length_scale=LENGTH_SCALE)
word_config = SynthesisConfig(length_scale=WORD_SCALE)
phrases = json.loads((LISTEN / "phrases.json").read_text())

kept, kept_blob = {}, b""
if not FRESH and (OUT / "voice.json").exists():
    old = json.loads((OUT / "voice.json").read_text())
    if (old.get("voice"), old.get("lengthScale"), old.get("wordScale"), old.get("sampleRate")) == \
            (VOICE, LENGTH_SCALE, WORD_SCALE, RATE):
        kept, kept_blob = old["clips"], (OUT / "voice.bin").read_bytes()

blob = bytearray()
index = {}
recorded = 0
for phrase in phrases:
    key = " ".join(phrase.lower().split())
    if key in kept:
        off, size, ms = kept[key]
        index[key] = [len(blob), size, ms]
        blob += kept_blob[off:off + size]
        continue
    recorded += 1
    buf = io.BytesIO()
    with wave.open(buf, "wb") as w:
        voice.synthesize_wav(spoken(phrase), w, syn_config=word_config if lone_word(phrase) else config)
    buf.seek(0)
    with wave.open(buf) as r:
        pcm = trim(r.readframes(r.getnframes()))
    data = mp3(pcm)
    index[key] = [len(blob), len(data), round(len(pcm) / 2 / RATE * 1000)]
    blob += data

(OUT / "voice.bin").write_bytes(bytes(blob))
(OUT / "voice.json").write_text(json.dumps({
    "voice": VOICE,
    "lengthScale": LENGTH_SCALE,
    "wordScale": WORD_SCALE,
    "sampleRate": RATE,
    "clips": index,
}, separators=(",", ":")) + "\n")
print(f"{len(index)} clips ({recorded} recorded, {len(index) - recorded} kept), {len(blob) / 1024:.0f} KiB, "
      f"{sum(v[2] for v in index.values()) / 1000:.0f} s of speech")
