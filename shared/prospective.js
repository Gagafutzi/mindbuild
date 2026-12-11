/*
 * Prospective memory: a second task laid over a paced one.
 *
 * Now and then a short instruction appears — "press K at 8:19", "press K in
 * 40 s", "the next 7 you hear: press K" — and is gone a few seconds later.
 * Nothing reminds you when the moment comes. The paced task never stops, so
 * the instruction has to be held, and the clock or the digits watched, while
 * the arithmetic goes on: remembering to do something later, which is the
 * part of memory a span task never asks for.
 *
 * The three kinds are the field's three:
 *   clock  — time-based, against the session clock on screen ("at 8:19").
 *            Checking the clock is the strategy, so the clock can be hidden
 *            and looked at on demand, and the looks counted (Harris & Wilkins
 *            1982; Ceci & Bronfenbrenner 1985).
 *   delay  — time-based, from now ("in 40 s"): no clock reading to watch for,
 *            only the time that has passed.
 *   digit  — event-based (Einstein & McDaniel 1990), on a stimulus of the
 *            paced task itself: a focal cue, met in the course of doing that
 *            task rather than watched for beside it (McDaniel & Einstein 2000).
 *
 * Every press of a letter is scored, not only the right one at the right time:
 * a key pressed early, late, while another instruction's window is open, or
 * for nothing at all is a commission error, and how far a hit lands from its
 * moment is kept. Accuracy on the paced task with an instruction pending
 * against with none is the cost of holding one (Smith 2003).
 *
 * No timers of its own and no DOM in the engine: the page feeds it its play
 * clock (pauses excluded) and the letters pressed, and asks what to show. So
 * the whole of it runs under node (test/prospective.test.js).
 *
 * Used by apps/aposner and apps/cct, as `HubPM`.
 */
(function (root) {
  "use strict";

  var DEFAULTS = {
    on: false,
    cues: "both",       // clock | delay | both | digit | all
    symmetric: true,    // the window opens before the moment as well as after
    maxPending: 2,      // instructions held at once
    horizonS: 60,       // the longest an instruction is given to come due
    keys: 1,            // keys per instruction, pressed in order
    windowS: 3,         // response window, each side
    showS: 3,           // how long an instruction stays on screen
    clock: "shown",     // shown | peek: hidden, looked at on demand
  };
  var LIMITS = { maxPending: [1, 5], horizonS: [15, 600], keys: [1, 4], windowS: [0.5, 10], showS: [1.5, 10] };
  var CUES = { clock: ["clock"], delay: ["delay"], both: ["clock", "delay"], digit: ["digit"], all: ["clock", "delay", "digit"] };
  var LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map(function (c) { return "Key" + c; });
  /* A digit cue is given only with this long left: it comes due when the digit
     is next heard, which cannot be planned, and one that is never heard is not
     a miss — but it would sit in a pending slot doing nothing. */
  var DIGIT_MIN_LEFT_MS = 30000;

  function num(v, fb) { v = Number(v); return isFinite(v) ? v : fb; }
  function clamp(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }

  /** Settings as stored, made whole and in range. */
  function clean(cfg) {
    var c = {};
    cfg = cfg || {};
    for (var k in DEFAULTS) c[k] = cfg[k] === undefined || cfg[k] === null ? DEFAULTS[k] : cfg[k];
    c.on = !!c.on;
    c.symmetric = !!c.symmetric;
    if (!CUES[c.cues]) c.cues = DEFAULTS.cues;
    if (c.clock !== "peek") c.clock = "shown";
    for (var l in LIMITS) c[l] = clamp(num(c[l], DEFAULTS[l]), LIMITS[l][0], LIMITS[l][1]);
    c.maxPending = Math.round(c.maxPending);
    c.keys = Math.round(c.keys);
    c.horizonS = Math.round(c.horizonS);
    c.windowS = Math.round(c.windowS * 10) / 10;
    c.showS = Math.round(c.showS * 10) / 10;
    return c;
  }

  /** The letters an app can spare: A–Z by physical position, less its own keys. */
  function pool(reserved) {
    reserved = reserved || [];
    return LETTERS.filter(function (c) { return reserved.indexOf(c) < 0; });
  }

  /* What a key is called on this keyboard. Instructions name keys by where
     they are (KeyQ is the key right of Tab), which is what the press reports
     whatever the layout; on AZERTY that key types "a", and the instruction
     should say so. The browser that can tell (Chromium) is asked once. */
  var layout = null;
  function loadLabels() {
    try {
      var kb = root.navigator && root.navigator.keyboard;
      if (kb && kb.getLayoutMap) {
        return kb.getLayoutMap().then(function (m) { layout = m; }, function () {});
      }
    } catch (e) {}
    return Promise.resolve();
  }
  function label(code) {
    var ch = layout && layout.get ? layout.get(code) : null;
    return (ch && ch.length === 1 ? ch : code.slice(3)).toUpperCase();
  }

  function listKeys(keys, name) {
    var ls = keys.map(name);
    if (ls.length === 1) return ls[0];
    return ls.slice(0, -1).join(", ") + " then " + ls[ls.length - 1];
  }

  /**
   * One session's layer.
   *
   * opts.clock  { down, totalMs, format }: the clock the page shows. Counting
   *             down from totalMs, or up from zero with totalMs null when the
   *             session ends on a count of answers. `format(seconds)` writes a
   *             reading the way the page does.
   * opts.digits [lo, hi]: the numbers the paced task speaks, for digit cues;
   *             without it there are none.
   * opts.pool   the key codes instructions may use.
   * opts.random a random source, for tests.
   */
  function create(cfg, opts) {
    cfg = clean(cfg);
    opts = opts || {};
    var rnd = opts.random || Math.random;
    var clock = opts.clock || { down: false, totalMs: null };
    var totalMs = clock.down && clock.totalMs > 0 ? clock.totalMs : null;
    var fmt = clock.format || function (s) { return String(s); };
    var name = opts.label || label;
    var keyPool = (opts.pool || pool()).slice();
    var digits = opts.digits && opts.digits[1] >= opts.digits[0] ? opts.digits : null;
    var kinds = CUES[cfg.cues].filter(function (k) { return k !== "digit" || digits; });
    if (!kinds.length) kinds = ["delay"];

    var showMs = cfg.showS * 1000, horizonMs = cfg.horizonS * 1000;
    var before = cfg.symmetric ? cfg.windowS * 1000 : 0, after = cfg.windowS * 1000;
    /* The window must not open while the instruction is still on screen, and
       a few seconds have to pass, or it is not remembering. */
    var minDelay = showMs + before + 4000;
    /* A horizon shorter than that would give nothing at all, silently; it is
       taken as "as soon as possible" instead. */
    var maxWait = Math.max(horizonMs, minDelay);

    var list = [], presses = [], peeks = [], seq = 0;
    var nextAt = 4000 + rnd() * Math.min(20000, horizonMs / 2);

    function pending() { return list.filter(function (i) { return i.status === "pending"; }); }

    /* A window that has closed unanswered is a miss from that moment, whoever
       asks first: the tick, or a press that arrives before the tick does. */
    function close(now) {
      list.forEach(function (i) {
        if (i.status !== "pending") return;
        if (i.end !== null && now > i.end) { i.status = "miss"; i.resolvedAt = i.end; }
        /* A number that has not come round within the longest wait may never
           come (a page can make some numbers rare); the instruction lapses
           rather than hold its slot to the end of the session, and is not a
           miss, since there was nothing to miss. */
        else if (i.target === null && now > i.hideAt + horizonMs) { i.status = "lapsed"; i.resolvedAt = now; }
      });
    }

    /* The reading the clock shows at t, and the moment it first shows v. */
    function reading(t) { var s = Math.floor(t / 1000); return totalMs ? Math.round(totalMs / 1000) - s : s; }
    function onset(v) { return (totalMs ? Math.round(totalMs / 1000) - v : v) * 1000; }

    function pickKeys(now) {
      /* Not a key being held, nor one just missed: a press of that key could
         then be a late answer to the old instruction or an early one to the
         new, and would have to be scored as one of them by guesswork. */
      var busy = {};
      list.forEach(function (i) {
        if (i.status === "pending" || (i.status === "miss" && now - i.end < horizonMs))
          i.keys.forEach(function (k) { busy[k] = true; });
      });
      var free = keyPool.filter(function (k) { return !busy[k]; });
      if (free.length < cfg.keys) return null;
      for (var a = free.length - 1; a > 0; a--) {
        var b = Math.floor(rnd() * (a + 1)), t = free[a]; free[a] = free[b]; free[b] = t;
      }
      return free.slice(0, cfg.keys);
    }

    function give(now) {
      var left = totalMs ? totalMs - now : Infinity;
      var maxDelay = Math.min(maxWait, left - after - 1000);
      var can = kinds.filter(function (k) {
        return k === "digit" ? left >= DIGIT_MIN_LEFT_MS : maxDelay >= minDelay;
      });
      if (!can.length) return null;
      var keys = pickKeys(now);
      if (!keys) return null;
      var kind = can[Math.floor(rnd() * can.length)];
      var it = { id: ++seq, kind: kind, keys: keys, shownAt: now, hideAt: now + showMs, target: null, start: null,
                 end: null, digit: null, status: "pending", progress: 0, firstAt: null, offsetMs: null, early: 0, wrong: 0 };
      var what = "press " + listKeys(keys, name);
      if (kind === "digit") {
        it.digit = digits[0] + Math.floor(rnd() * (digits[1] - digits[0] + 1));
        it.text = "The next " + it.digit + " you hear: " + what;
      } else {
        var delay = minDelay + rnd() * Math.max(0, maxDelay - minDelay);
        if (kind === "clock") {
          var v = reading(now + delay);
          it.target = onset(v);
          it.reading = v;
          it.text = what.charAt(0).toUpperCase() + what.slice(1) + " at " + fmt(v);
        } else {
          var s = Math.max(1, Math.round(delay / 1000));
          it.target = now + s * 1000;
          it.text = what.charAt(0).toUpperCase() + what.slice(1) + " in " + s + " s";
        }
        it.start = it.target - before;
        it.end = it.target + after;
      }
      list.push(it);
      return it;
    }

    return {
      cfg: cfg,
      kinds: kinds,

      /**
       * Moves the layer to `now` (ms of play): windows that have closed
       * unanswered become misses, and a new instruction may be given. Returns
       * the new instruction, if there is one.
       */
      update: function (now) {
        close(now);
        if (now < nextAt) return null;
        var it = pending().length < cfg.maxPending ? give(now) : null;
        /* With every slot full, look again soon: a slot frees when a window
           closes, and the next instruction should not then wait a whole gap. */
        nextAt = now + (it ? showMs + 2000 + rnd() * horizonMs * 0.6 : 2000 + rnd() * 3000);
        return it;
      },

      /** A number the paced task has just presented, for digit cues. */
      stimulus: function (value, now) {
        pending().forEach(function (i) {
          if (i.kind === "digit" && i.target === null && now >= i.hideAt && value === i.digit) {
            i.target = i.start = now;
            i.end = now + after;
          }
        });
      },

      /**
       * A letter pressed, by code. Returns what it was: hit, progress (a key
       * of a sequence, more to come), early, late, wrong, or stray.
       */
      press: function (code, now) {
        close(now);
        var p = { t: now, code: code, type: "stray", id: null };
        var open = pending().filter(function (i) { return i.start !== null && now >= i.start && now <= i.end; });
        var match = open.filter(function (i) { return i.keys[i.progress] === code; });
        if (match.length) {
          match.sort(function (a, b) { return Math.abs(now - a.target) - Math.abs(now - b.target); });
          var i = match[0];
          if (!i.progress) i.firstAt = now;
          i.progress++;
          p.id = i.id;
          if (i.progress === i.keys.length) {
            i.status = "hit"; i.resolvedAt = now; i.offsetMs = Math.round(i.firstAt - i.target);
            p.type = "hit";
          } else p.type = "progress";
        } else {
          var waiting = pending().filter(function (i) {
            return i.keys.indexOf(code) >= 0 && !(i.start !== null && now >= i.start);
          });
          var missed = list.filter(function (i) {
            return i.status === "miss" && i.keys.indexOf(code) >= 0 && now - i.end < horizonMs;
          });
          if (waiting.length) { p.type = "early"; p.id = waiting[0].id; waiting[0].early++; }
          else if (open.length) { p.type = "wrong"; p.id = open[0].id; open[0].wrong++; }
          else if (missed.length) { p.type = "late"; p.id = missed[missed.length - 1].id; }
        }
        presses.push(p);
        return p.type;
      },

      /** A look at a hidden clock. */
      peek: function (now) { peeks.push(Math.round(now)); },

      /** Instructions on screen at `now`. */
      showing: function (now) {
        return list.filter(function (i) { return now >= i.shownAt && now < i.hideAt; });
      },

      /** How many instructions are being held at `now`. */
      held: function (now) {
        return list.filter(function (i) { return i.status === "pending" && i.shownAt <= now; }).length;
      },

      /**
       * The session is over. What is still pending is cut, not missed: its
       * moment came after the end, or the end came inside its window.
       */
      finish: function (now) {
        close(now);
        pending().forEach(function (i) { i.status = "cut"; i.resolvedAt = now; });
      },

      summary: function () {
        var done = list.filter(function (i) { return i.status === "hit" || i.status === "miss"; });
        var hits = done.filter(function (i) { return i.status === "hit"; });
        var by = {};
        kinds.forEach(function (k) { by[k] = { given: 0, hits: 0 }; });
        done.forEach(function (i) { by[i.kind].given++; if (i.status === "hit") by[i.kind].hits++; });
        var count = function (t) { return presses.filter(function (p) { return p.type === t; }).length; };
        var offs = hits.map(function (i) { return i.offsetMs; });
        var mean = function (a) { return a.length ? Math.round(a.reduce(function (x, y) { return x + y; }, 0) / a.length) : null; };
        return {
          given: done.length, hits: hits.length, misses: done.length - hits.length,
          cut: list.filter(function (i) { return i.status === "cut"; }).length,
          lapsed: list.filter(function (i) { return i.status === "lapsed"; }).length,
          hitRate: done.length ? hits.length / done.length : null,
          byKind: by,
          early: count("early"), late: count("late"), wrong: count("wrong"), stray: count("stray"),
          meanOffsetMs: mean(offs),
          meanAbsOffsetMs: mean(offs.map(Math.abs)),
          peeks: peeks.length,
        };
      },

      /** Everything that happened, small enough to keep with a session. */
      log: function () {
        var letter = function (c) { return c.slice(3); };
        return {
          instructions: list.map(function (i) {
            return { kind: i.kind, keys: i.keys.map(letter).join(""), shownAt: Math.round(i.shownAt),
                     target: i.target === null ? null : Math.round(i.target), digit: i.digit,
                     status: i.status, offsetMs: i.offsetMs, early: i.early, wrong: i.wrong };
          }),
          presses: presses.map(function (p) { return [Math.round(p.t), letter(p.code), p.type]; }),
          peeks: peeks.slice(),
        };
      },

      /** For tests. */
      _list: list,
    };
  }

  /**
   * Accuracy on the paced task with an instruction held, and with none.
   * `trials` are [{ ok, held }], held being `held(now)` when it was scored.
   */
  function cost(trials) {
    var side = function (f) {
      var t = trials.filter(f), n = t.length;
      return { n: n, acc: n ? t.filter(function (x) { return x.ok; }).length / n : null };
    };
    return { held: side(function (t) { return t.held > 0; }), free: side(function (t) { return !(t.held > 0); }) };
  }

  /* On a touch screen there is no keyboard to press a letter on. A compact
     QWERTY of the letters in play, in their usual places, so that finding a
     key is not itself a reminder of which one. */
  var ROWS = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];
  function pad(box, keys, onPress) {
    var doc = box.ownerDocument;
    box.innerHTML = "";
    ROWS.forEach(function (row) {
      var r = doc.createElement("div");
      r.className = "pm-row";
      row.split("").forEach(function (ch) {
        var code = "Key" + ch;
        if (keys.indexOf(code) < 0) return;
        var b = doc.createElement("button");
        b.type = "button";
        b.className = "pm-key";
        b.tabIndex = -1;
        b.textContent = label(code);
        b.addEventListener("pointerdown", function (e) { e.preventDefault(); onPress(code); });
        r.appendChild(b);
      });
      box.appendChild(r);
    });
  }

  var PM = { DEFAULTS: DEFAULTS, LIMITS: LIMITS, clean: clean, pool: pool, create: create, cost: cost,
             label: label, loadLabels: loadLabels, pad: pad };
  if (typeof module !== "undefined" && module.exports) module.exports = PM;
  else root.HubPM = PM;
})(typeof window !== "undefined" ? window : this);
