"use strict";

/* ============================================================
   THE HUB'S COLOUR, as one number
   ============================================================

   A hue, 0–360, kept under one localStorage key. The hub's look is sage on
   near-black; this turns the same look to any hue by moving every colour's
   hue by the same amount and leaving saturation and lightness exactly where
   the stylesheet put them. So a pick is a different colour of the same theme
   — contrast, and therefore readability, does not change with it.

   Nothing stored means nothing is set: the stylesheet's own values stand, to
   the last digit. "Reset" removes the key rather than writing sage back.

   Read by the shell, which owns the slider, and by trainers that wear the
   hub's tokens (aPOSNER). Each passes its own variable map, since their
   stylesheets name the same colours differently. A trainer opened inside the
   hub hears a change through the storage event and repaints at once.

   Plain ES5, no dependencies; works as a script tag (`HubTheme`). Safe to
   load in <head>: nothing here touches the document until it is called.
*/

var HubTheme = (function () {

  var KEY = "mindbuild.theme.hue";
  /* The hue the stylesheets were written in: sage. */
  var BASE = 147;

  /* The palette, in HSL, at the base hue. Each entry is [hue offset from
     BASE, saturation %, lightness %], measured off the stylesheet's hex values
     so that the base hue reproduces them. */
  var TONES = {
    bg:        [8,  24,  4.1],
    bg2:       [11, 24,  6.7],
    panel:     [3,  21,  7.5],
    panelHi:   [3,  21, 13.0],
    ink:       [-1, 30, 83.3],
    inkStrong: [-1, 41, 92.9],
    dim:       [-1, 12, 54.9],
    accent:    [0,  28, 65.1],
    accent2:   [-2, 32, 78.2],
    ok:        [-1, 33, 74.3],
  };

  function hue() {
    try {
      var v = localStorage.getItem(KEY);
      if (v === null || v === "") return null;
      var n = Number(v);
      return isFinite(n) ? ((Math.round(n) % 360) + 360) % 360 : null;
    } catch (e) {
      return null;
    }
  }

  function setHue(h) {
    try {
      if (h === null) localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, String(((Math.round(h) % 360) + 360) % 360));
    } catch (e) { /* storage refused: the change still applies to this page */ }
  }

  function rgb(h, s, l) {
    s /= 100; l /= 100;
    var k = function (n) { return (n + h / 30) % 12; };
    var a = s * Math.min(l, 1 - l);
    var f = function (n) {
      return Math.round(255 * (l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)))));
    };
    return [f(0), f(8), f(4)];
  }

  /** Every tone at hue `h`, as [r, g, b]. */
  function palette(h) {
    var out = {};
    for (var name in TONES) {
      var t = TONES[name];
      out[name] = rgb(((h + t[0]) % 360 + 360) % 360, t[1], t[2]);
    }
    return out;
  }

  var hex = function (c) {
    return "#" + c.map(function (v) { return (v < 16 ? "0" : "") + v.toString(16); }).join("");
  };
  var rgba = function (c, a) { return "rgba(" + c.join(", ") + ", " + a + ")"; };
  var triple = function (c) { return c.join(", "); };

  /**
   * Paint `root` (a document's <html>) at the stored hue, or clear what an
   * earlier call set. `map` takes the palette and returns the custom
   * properties to set, so each page can name its own.
   */
  function apply(root, map) {
    var h = hue();
    var set = map(palette(h === null ? BASE : h), h === null ? 0 : h - BASE);
    for (var prop in set) {
      if (h === null) root.style.removeProperty(prop);
      else root.style.setProperty(prop, set[prop]);
    }
    return h;
  }

  /** Repaint whenever another page on this origin moves the slider. */
  function follow(root, map) {
    apply(root, map);
    window.addEventListener("storage", function (e) {
      if (e.key === KEY || e.key === null) apply(root, map);
    });
  }

  /* ============================================================
     THE MINIMAL LOOK: light, dark, or the phone's (shared/minimal.css)
     ============================================================

     Everything above is the sage theme's, kept for the trainers that still
     wear it until each is moved over. What follows is the new look's: a mode
     and an accent.

     The mode is stored only when somebody picks one. Nothing stored means
     "follow the phone", which minimal.css does by itself with a media query,
     so a page that never runs this script still gets it right.

     The hue is the same stored number the sage theme turned, read here as
     the accent's hue alone — the primary button, the progress line, a link.
     Its lightness is not fixed but searched for, so whatever hue is chosen
     keeps its contrast against the page in both modes, with white text on it
     in the light one and black text in the dark one: 4.6:1 on white, and 7:1
     on black, where a tone that only just passes reads as murky. */

  var MODE_KEY = "mindbuild.theme.mode";

  /** "light", "dark", or "auto" when nothing is stored. */
  function mode() {
    try {
      var v = localStorage.getItem(MODE_KEY);
      return v === "light" || v === "dark" ? v : "auto";
    } catch (e) {
      return "auto";
    }
  }

  function setMode(m) {
    try {
      if (m === "light" || m === "dark") localStorage.setItem(MODE_KEY, m);
      else localStorage.removeItem(MODE_KEY);
    } catch (e) { /* storage refused: the change still applies to this page */ }
  }

  var darkQuery = typeof window !== "undefined" && window.matchMedia
    ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  /** The mode in force: the stored one, or the phone's. */
  function resolved() {
    var m = mode();
    if (m !== "auto") return m;
    return darkQuery && darkQuery.matches ? "dark" : "light";
  }

  function lum(c) {
    var ch = function (v) {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * ch(c[0]) + 0.7152 * ch(c[1]) + 0.0722 * ch(c[2]);
  }

  function contrast(a, b) {
    var x = lum(a), y = lum(b);
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  }

  /**
   * The accent at hue `h` for mode `m`, or null for none chosen (the page's
   * own near-black or near-white stands). Light: the lightest tone that keeps
   * 4.6:1 against white. Dark: the darkest that keeps 7:1 against black.
   */
  function accent(h, m) {
    if (h === null || h === undefined) return null;
    var ground = m === "dark" ? [0, 0, 0] : [255, 255, 255];
    var best = null;
    for (var l = m === "dark" ? 30 : 70; m === "dark" ? l <= 90 : l >= 10; l += m === "dark" ? 1 : -1) {
      var c = rgb(h, 70, l);
      if (contrast(c, ground) >= (m === "dark" ? 7 : 4.6)) { best = c; break; }
    }
    best = best || (m === "dark" ? [242, 242, 242] : [17, 17, 17]);
    return { accent: hex(best), onAccent: m === "dark" ? "#000000" : "#ffffff" };
  }

  /**
   * Set the mode and accent on `root` (a document's <html>): the data-theme
   * attribute only when a mode is stored, the accent only when a hue is.
   */
  function paint(root) {
    var m = mode();
    if (m === "auto") root.removeAttribute("data-theme");
    else root.setAttribute("data-theme", m);
    var a = accent(hue(), resolved());
    if (a) {
      root.style.setProperty("--mb-accent", a.accent);
      root.style.setProperty("--mb-on-accent", a.onAccent);
    } else {
      root.style.removeProperty("--mb-accent");
      root.style.removeProperty("--mb-on-accent");
    }
    return resolved();
  }

  /**
   * Paint now, and again whenever another page on this origin changes the
   * mode or the hue, or the phone switches between light and dark. `then`
   * runs after each paint, for pages that draw with these colours in script.
   */
  function watch(root, then) {
    var run = function () { var r = paint(root); if (then) then(r); };
    run();
    window.addEventListener("storage", function (e) {
      if (e.key === KEY || e.key === MODE_KEY || e.key === null) run();
    });
    if (darkQuery) {
      if (darkQuery.addEventListener) darkQuery.addEventListener("change", run);
      else if (darkQuery.addListener) darkQuery.addListener(run);
    }
  }

  return {
    KEY: KEY, BASE: BASE, MODE_KEY: MODE_KEY,
    hue: hue, setHue: setHue, palette: palette,
    apply: apply, follow: follow,
    mode: mode, setMode: setMode, resolved: resolved,
    accent: accent, contrast: contrast, paint: paint, watch: watch,
    hex: hex, rgba: rgba, triple: triple,
  };
})();

if (typeof module !== "undefined") module.exports = HubTheme;
