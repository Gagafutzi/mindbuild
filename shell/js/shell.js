"use strict";

/* ============================================================
   THE SHELL
   ============================================================

   A hub, a frame to run a trainer in, and a meter. That is all it is, and the
   restraint is the design: the trainers were merged here by moving them, not
   by rewriting them, and every line this file adds to their runtime is a line
   that can break one of them.

   So the shell never touches a trainer's storage, never injects script into a
   frame, and never asks a trainer to report anything. It reads the same keys
   the archive reads, through the same adapters, from outside. A trainer that
   knows nothing about this page works here exactly as well as one that does —
   which is the only reason eight repositories could be merged in an afternoon.
*/

(function () {

  var BASE = document.body.dataset.base || "/";

  /* Off in the gate-free build. Everything it turns off is something this page
     does to the machine it is displayed on rather than for the person reading
     it: a POST to 127.0.0.1, and a quota no installed program is enforcing. */
  var GATE_ON = document.body.dataset.gate !== "off";

  /* Colour is per source, and nothing draws it at the moment: the hub went to
     one colour, its rows lost their dots and its bar is the accent. The
     colours stay because they were chosen with care for the next chart that
     has to tell trainers apart — to stay apart and to survive the common
     colour-blindness. The trainers include a grapheme-colour synaesthesia
     trainer, and a dashboard that miscodes colour in front of that would be
     a poor joke.

     `group` is the heading a trainer is listed under on the hub: what it
     trains, so the list reads as a choice rather than as an inventory. */
  var TRAINERS = [
    { id: "syllogimous", name: "Syllogimous", path: "syllogimous/", colour: "#6cb6ff", group: "reasoning",
      what: "Relational and syllogistic reasoning" },
    /* Syllogimous's engine, opened pinned to Composed World (apps/world), and
       counted as its own source from 2026-11-01. Silver: achromatic, so it
       stays apart from every hue here under any colour-blindness. */
    /* `within`: opened from inside Syllogimous (its menu, Play › Composed
       World) rather than listed on the hub. Still a source of its own, so the
       day counts it, and its minutes show on Syllogimous's row. */
    { id: "world", name: "Composed World", path: "world/", colour: "#d0d7de", group: "reasoning", within: "syllogimous",
      what: "Knights and knaves, then a world in stages: analogies to finish, verdicts on what was announced" },
    { id: "rnb", name: "Relational N-back", path: "rnb/", colour: "#3fb950", group: "memory",
      what: "N-back over relations, with a ladder" },
    { id: "precision", name: "Precision N-back", path: "precision/", colour: "#d29922", group: "memory",
      what: "N-back with a tighter response window" },
    { id: "rotation", name: "3D Rotation", path: "rotation/", colour: "#db6d9d", group: "perception",
      what: "Mental rotation of molecules" },
    { id: "cct", name: "CCT", path: "cct/", colour: "#a371f7", group: "memory",
      what: "Spoken arithmetic against the clock" },
    { id: "ewmt", name: "eWMT", path: "ewmt/", colour: "#ff7b72", group: "memory",
      what: "Attentional shield n-back" },
    { id: "rrt", name: "Running Order", path: "rrt/", colour: "#ffa657", group: "reasoning",
      what: "Relational updating — a running order of symbols" },
    { id: "synth", name: "Synaesthesia colours", path: "synth/", colour: "#56d4dd", group: "perception",
      what: "Grapheme–colour association" },
    /* From Chimera Hub, where both were written. They keep the Chimera record
       format, which the archive reads by key pattern, so the meter counts them
       with no adapter of their own. */
    { id: "relations", name: "Relation Algebra", path: "relations/", colour: "#d2a8ff", group: "reasoning",
      what: "Nested relations in space, numbers, notes, days, headings, orientations and poses; routes on a cube; glued spaces" },
    { id: "listening", name: "Listening Integration", path: "listening/", colour: "#7ee787", group: "perception",
      what: "Relations between spoken numbers, places and pitches, by ear, no input" },
    /* Written as a single page elsewhere and brought in here. It writes the
       Chimera record too, so it is counted the same way as the two above. */
    { id: "aposner", name: "aPOSNER", path: "aposner/", colour: "#e3b341", group: "memory",
      what: "Paced spoken arithmetic, n back, on a four-way cross" },
    { id: "vmt", name: "Veridical Mapping", path: "vmt/", colour: "#7c83f5", group: "perception",
      what: "Mapping one perceptual scale onto another, by eye and ear" },
    /* Written here, on the Chimera record, so counted with no adapter. */
    { id: "loci", name: "Loci Span", path: "loci/", colour: "#b6e35a", group: "memory",
      what: "Word span by the method of loci, from words that picture themselves to ones that leave nothing to see" },
  ];

  /* Stageable, but never a trainer.
   *
   * The archive was in neither list to begin with, so `#/archive` matched the
   * route and then found nothing to open, fell through to the hub, and the only
   * way in was the sidebar link — which is a full page navigation out of the
   * shell, to a page with no way back. That is the whole of "you cannot get
   * back to the menu": not a missing button, a missing entry.
   *
   * It stays out of TRAINERS because TRAINERS is what the meter sums. Being
   * openable and being training are different things, and this is the one app
   * where they come apart. */
  var ARCHIVE = { id: "archive", name: "Training archive", path: "archive/",
                  colour: "var(--dim)", what: "The record. Not training." };

  /* The headings the hub lists TRAINERS under, in order. */
  var GROUPS = [
    { id: "reasoning", label: "Reasoning" },
    { id: "memory", label: "Memory" },
    { id: "perception", label: "Perception" },
  ];

  /* Openable and on the menu, but kept out of TRAINERS for the archive's
   * reason: TRAINERS is what the meter sums, and none of these has an
   * adapter yet, so the day cannot see them. They sit in their own folded
   * list at the foot of the hub, "not counted toward today", and their own
   * directory in the repository, apps/more/. Giving one an adapter is what
   * moves it up into a group above. */
  var MORE = [
    { id: "dorsalflow", name: "DorsalFlow", path: "more/dorsalflow/", colour: "#6e9bff",
      what: "Motion in noise, by eye, by ear (AudioFlow), or both at once — same way or opposite" },
    { id: "hallucination", name: "Controlled Hallucination", path: "more/hallucination/", colour: "#d9a0ff",
      what: "Inducing visual hallucinations, and steering them top-down" },
    { id: "reader", name: "Synth Reader", path: "more/reader/", colour: "#f2c94c",
      what: "An EPUB reader that draws every letter and digit in Synth's colours" },
  ];

  var byId = {};
  TRAINERS.concat(MORE, [ARCHIVE]).forEach(function (t) { byId[t.id] = t; });

  var $ = function (id) { return document.getElementById(id); };

  /* ---------------------------------------------------------------- *
   * The quota                                                        *
   * ---------------------------------------------------------------- */

  /* The shell's own setting. Namespaced like every other app on this origin so
     it cannot collide with one of theirs. */
  var QUOTA_KEY = "mindbuild.quota.minutes";

  /* What the bar is drawn against when nobody has said otherwise. It is not a
     demand in that case — see renderToday — only a floor, so that four minutes
     does not fill the bar. */
  var DEFAULT_QUOTA = 20;

  function quota() {
    return goal() || DEFAULT_QUOTA;
  }

  /** The number somebody actually chose, or 0 if nobody has. */
  function goal() {
    try {
      var n = Number(localStorage.getItem(QUOTA_KEY));
      return isFinite(n) && n > 0 ? Math.min(1440, n) : 0;
    } catch (e) { return 0; }
  }

  function setGoal(mins) {
    try {
      if (mins > 0) localStorage.setItem(QUOTA_KEY, String(mins));
      else localStorage.removeItem(QUOTA_KEY);
    } catch (e) { /* storage off: the goal lasts as long as the page does */ }
    invalidate();
    renderToday();
    renderGoal();
  }

  /* Set by the first heartbeat a gate answers. The gate's config is the quota
     on that machine — it is the thing actually holding the screen — so the hub
     shows what it reports and says where the number came from rather than
     offering a field whose value the next heartbeat would overwrite. */
  var gateOwnsGoal = false;

  var CAPS_KEY = "mindbuild.quota.caps";

  /** Per-source ceilings as a share of the counted day. See shared/quota.js. */
  function caps() {
    try {
      var c = JSON.parse(localStorage.getItem(CAPS_KEY) || "null");
      if (c && typeof c === "object") return c;
    } catch (e) { /* fall through to the defaults */ }
    return QuotaPolicy.DEFAULT_CAPS;
  }

  /* ---------------------------------------------------------------- *
   * Counting, at most once per change                                *
   * ---------------------------------------------------------------- */

  /*
   * `Today.minutesOn()` runs every adapter over the whole of localStorage.
   * On a real account that is ~30ms of synchronous main-thread work — one
   * Syllogimous history of a thousand items is half of it on its own.
   *
   * Thirty milliseconds is nothing on a hub that is sitting still. It is not
   * nothing inside a frame presenting stimuli on a fixed interval, and this
   * shell was doing it every thirty seconds *while a trainer was playing*,
   * because the heartbeat recounted on a timer and the timer did not care what
   * was on screen. The two trainers that suffer are exactly the two that are
   * timing-critical — an n-back with millisecond pacing and an arithmetic task
   * that adapts to your response time — and a stall lands as a mistimed
   * stimulus or a dropped response rather than as anything that looks like a
   * bug in the shell.
   *
   * So: count when the answer can have changed, and never on a clock. A
   * trainer writing its progress raises a storage event in every other frame
   * on this origin, which is precisely the moment the number is stale and no
   * other moment is.
   */
  var counted = null;

  function currentCount() {
    if (counted) return counted;
    var raw = Today.minutesOn(), by = {};
    /* Only trainers reach the policy. The archive cannot appear in `raw` — it
       has no adapter pointed at its own storage — but the filter keeps that
       true of anything added later without someone having to remember. */
    TRAINERS.forEach(function (t) { if (raw[t.id]) by[t.id] = raw[t.id]; });
    counted = QuotaPolicy.apply(by, caps());
    return counted;
  }

  /** The next read recounts. Cheap, and the only way the count goes stale. */
  function invalidate() { counted = null; }

  /* ---------------------------------------------------------------- *
   * Rendering                                                        *
   * ---------------------------------------------------------------- */

  function fmt(mins) {
    if (mins < 1) return mins > 0 ? "<1" : "0";
    return String(Math.round(mins));
  }

  function renderToday() {
    var q = currentCount();
    var total = q.total;

    $("fig").innerHTML = fmt(total) + "<small> min today</small>";
    renderWall();

    var n = Today.streak();
    $("streak").textContent = n > 1 ? n + " day streak" : n === 1 ? "1 day" : "";

    /* Segments are drawn against the quota, not against the day's total, so the
       bar fills up rather than just redistributing. Past the quota it is full
       and the proportions stop mattering. With no gate the same number is still
       the floor the bar is drawn against — unnamed, and only so that four
       minutes does not fill it. */
    var scale = Math.max(total, quota());
    var bar = $("bar");
    bar.textContent = "";
    TRAINERS.forEach(function (t) {
      var m = q.counted[t.id] || 0;
      if (m <= 0) return;
      var seg = document.createElement("div");
      seg.className = "bar__seg";
      seg.style.width = (m / scale * 100) + "%";
      seg.title = t.name + ": " + fmt(m) + " min";
      bar.appendChild(seg);
    });

    /* A line only where there is a number somebody stands behind: the gate's,
       on a build that talks to one, or a goal the person set themselves. With
       neither, "12 min to go" would be a demand invented by the page making it,
       so the gate-free hub stayed silent — and that left the app with no way to
       aim at anything. Now it has one, and the line comes back with it. What
       happened is true either way, so the figure, the bar and the caps below
       stay regardless. */
    var el = $("quota");
    el.className = "quota";
    el.innerHTML = "";
    if (GATE_ON || goal()) {
      var need = quota() - total;
      var word = gateOwnsGoal || (GATE_ON && !goal()) ? "Quota" : "Goal";
      el.className = "quota" + (need <= 0 ? " met" : "");
      el.innerHTML = need <= 0
        ? "<b>" + word + " met.</b> " + fmt(quota()) + " min was the ask."
        : "<b>" + fmt(need) + " min</b> to go of " + fmt(quota()) + ".";
    }

    /* Said out loud, because a capped day is otherwise a day where the number
       is smaller than the time and nothing on the page explains why. */
    var why = QuotaPolicy.explain(q, caps());
    if (why) {
      var span = document.createElement("span");
      span.className = "dim";
      span.textContent = why;
      el.appendChild(span);
    }

    /* Rows carry their own share, so the list answers "what have I neglected"
       without a second pass over the page. */
    TRAINERS.forEach(function (t) {
      var el = document.getElementById("today-" + t.id);
      if (!el) return;
      var m = q.counted[t.id] || 0, was = q.raw[t.id] || 0;
      /* A trainer opened from inside this one is shown in its row. */
      TRAINERS.forEach(function (c) {
        if (c.within !== t.id) return;
        m += q.counted[c.id] || 0;
        was += q.raw[c.id] || 0;
      });
      el.innerHTML = was <= 0 ? ""
        : m < was - 0.5
          ? "<b>" + fmt(m) + "</b> of " + fmt(was) + " min"
          : "<b>" + fmt(m) + "</b> min";
      el.title = was <= 0 ? "" : m < was - 0.5
        ? fmt(m) + " of " + fmt(was) + " min counted today" : fmt(m) + " min today";
    });
    renderContinue(q);
  }

  /* The field, its buttons and the sentence under them. Rendered rather than
     written once, because three things move it: the person, the gate, and a
     storage event from the hub's other copy — the open build and the gated one
     are the same origin and share the key. */
  function renderGoal() {
    var input = $("goal");
    if (!input) return;
    var n = goal();

    if (document.activeElement !== input) input.value = n || "";
    input.placeholder = String(DEFAULT_QUOTA);
    input.disabled = gateOwnsGoal;
    $("goal-set").disabled = gateOwnsGoal;
    $("goal-clear").disabled = gateOwnsGoal || !n;

    $("goal-note").textContent = gateOwnsGoal
      ? "The gate on this machine is asking for " + fmt(quota()) + " min a day. "
        + "That is set in gate.json, and it is what the hub shows."
      : n
        ? "Aiming at " + fmt(n) + " min a day. Kept in this browser, on this device."
        : GATE_ON
          ? "No goal set, so the hub asks for the usual " + DEFAULT_QUOTA + " min."
          : "No goal set. The day is counted either way — a goal only gives it "
            + "something to be measured against.";
  }

  /* Read out of the field and applied. Anything that is not a number above zero
     is not a goal, and the field goes back to saying what is actually stored
     rather than leaving a rejected value sitting in it. */
  function commitGoal() {
    var n = Math.round(Number($("goal").value));
    if (!isFinite(n) || n <= 0) { renderGoal(); return; }
    setGoal(Math.min(1440, n));
  }

  var CHEVRON = '<svg class="row__chev" aria-hidden="true" viewBox="0 0 8 14" fill="none" '
    + 'stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M1 1l6 6-6 6"></path></svg>';

  /* One trainer as a row: its name and its minutes today, the whole row the
     link. What it trains is the row's tooltip rather than a second line, so
     the list reads as names. */
  function row(t, counted) {
    var li = document.createElement("li");
    var a = document.createElement("a");
    a.className = "row";
    a.href = "#/" + t.id;
    a.innerHTML =
      '<span class="row__name"></span>' +
      (counted ? '<span class="row__today" id="today-' + t.id + '"></span>' : "") +
      CHEVRON;
    a.querySelector(".row__name").textContent = t.name;
    a.title = t.what;
    li.appendChild(a);
    return li;
  }

  function renderGroups() {
    var host = $("groups");
    host.textContent = "";
    GROUPS.forEach(function (g) {
      var members = TRAINERS.filter(function (t) { return t.group === g.id && !t.within; });
      if (!members.length) return;
      var section = document.createElement("section");
      section.className = "group";
      var h = document.createElement("h2");
      h.className = "mb-label group__label";
      h.textContent = g.label;
      var list = document.createElement("ul");
      list.className = "list";
      members.forEach(function (t) { list.appendChild(row(t, true)); });
      section.appendChild(h);
      section.appendChild(list);
      host.appendChild(section);
    });
    /* A trainer added without a group still gets a row rather than vanishing
       from the menu while the meter goes on counting it. */
    var stray = TRAINERS.filter(function (t) {
      return !t.within && !GROUPS.some(function (g) { return g.id === t.group; });
    });
    if (stray.length) {
      var list = host.lastElementChild && host.lastElementChild.querySelector(".list");
      stray.forEach(function (t) { list.appendChild(row(t, true)); });
    }

    var more = $("grid-more");
    if (!more) return;
    more.textContent = "";
    MORE.forEach(function (t) { more.appendChild(row(t, false)); });
    $("more-count").textContent = String(MORE.length);
  }

  /* ---- the trainer last opened ---- *
   *
   * Most days are the same trainer as yesterday, and the hub's first screen
   * should be one tap from it rather than a scroll through fifteen. */
  var LAST_KEY = "mindbuild.last";

  function lastTrainer() {
    try {
      var id = localStorage.getItem(LAST_KEY);
      return id && byId[id] && id !== "archive" ? byId[id] : null;
    } catch (e) { return null; }
  }

  function renderContinue(q) {
    var el = $("continue");
    var t = lastTrainer();
    if (!t) { el.hidden = true; return; }
    el.hidden = false;
    el.href = "#/" + t.id;
    $("continue-name").textContent = t.name;
    var m = q && q.counted[t.id] || 0;
    $("continue-today").textContent = m > 0 ? fmt(m) + " min today" : "";
  }

  /* ---------------------------------------------------------------- *
   * The stage                                                        *
   * ---------------------------------------------------------------- */

  /*
   * The frame asks for `rnb/index.html`, not `rnb/`.
   *
   * A web server resolves a directory to its index and the two are the same
   * request. The Android build's server does not: Capacitor answers any path
   * whose last segment has no dot with the application's own root index, which
   * is the usual way a single-page app keeps its routes working. Here it meant
   * every trainer's frame was served the hub again — nine cards that opened
   * onto a copy of the page they were on.
   *
   * Naming the file is the whole fix, and it is the same request everywhere
   * else, so there is nothing conditional about it.
   */
  var openedAt = 0;
  var current = null;

  function show(id) {
    var t = byId[id];
    if (!t) return home();

    /* Only reload when the trainer actually changes. Re-assigning src to the
       page already in the frame restarts it, and a restart mid-block loses the
       block. */
    if (current !== id) {
      $("frame").src = BASE + t.path + "index.html";
      current = id;
      openedAt = Date.now();
    }
    $("stage-name").textContent = t.name;
    $("standalone").href = BASE + t.path;
    $("stage").hidden = false;
    $("hub").hidden = true;
    $("settings").hidden = true;
    if (id !== "archive") {
      try { localStorage.setItem(LAST_KEY, id); } catch (e) { /* storage off: no Continue */ }
    }
    document.title = t.name + " — mindbuild";
    /* Hand the frame back to the browser. Unconditional rather than only on the
       re-open path: a trainer opened fresh has a visible document already, and
       stating it twice costs nothing next to the one case where it is missed. */
    Pause.setFrameHidden($("frame"), false);
  }

  function home() {
    /*
     * Before the recount, not after. `invalidate()` and `renderToday()` read
     * the trainers' own storage, and a trainer still running is a trainer still
     * writing to it — so pausing first is what makes the number the hub prints
     * the number that was true when you left the trainer.
     */
    Pause.setFrameHidden($("frame"), true);
    wallTick();
    wallSave();
    $("stage").hidden = true;
    $("settings").hidden = true;
    $("hub").hidden = false;
    document.title = "mindbuild";
    /* Recount here rather than on a timer: returning to the hub is both the
       moment the number is worth having and a moment when nothing is being
       timed, so this is the one place the sweep is free. */
    invalidate();
    renderToday();
  }

  /* ---- the bar over a running trainer ---- *
   *
   * Minimizing it hands the trainer the whole window. Several of these draw a
   * scene sized to the viewport and a couple are played close to the screen,
   * and 38 pixels of someone else's chrome above them is the shell asserting
   * itself over the thing it is supposed to be getting out of the way of.
   *
   * What is left behind is a tab, not nothing. The frame takes the keyboard as
   * soon as it is clicked into, so a key to bring the bar back would stop
   * working at the exact moment it was needed — the way out of a minimized bar
   * has to be visible and clickable, and it is the same corner the Hub button
   * was in.
   *
   * The choice is remembered, under the shell's own key. Someone who wants the
   * bar gone wants it gone every evening, not once per visit. */
  var BAR_KEY = "mindbuild.stagebar.hidden";

  function setBar(hidden) {
    $("stage").classList.toggle("bar-hidden", hidden);
    $("stage-show").hidden = !hidden;
    try { localStorage.setItem(BAR_KEY, hidden ? "1" : "0"); }
    catch (e) { /* storage off: the bar simply does not remember */ }
  }

  function barHidden() {
    try { return localStorage.getItem(BAR_KEY) === "1"; } catch (e) { return false; }
  }

  function route() {
    var m = /^#\/([a-z0-9-]+)$/.exec(location.hash || "");
    if (m && m[1] === "settings") settings();
    else if (m && byId[m[1]]) show(m[1]);
    else home();
  }

  /* Settings is a page of the hub, not a trainer: the frame is covered and
     paused exactly as it is by the hub itself. */
  function settings() {
    home();
    $("hub").hidden = true;
    $("settings").hidden = false;
    document.title = "Settings — mindbuild";
    window.scrollTo(0, 0);
  }

  /* ---------------------------------------------------------------- *
   * The plain clock                                                  *
   * ---------------------------------------------------------------- *
   *
   * Every minute with any page open in the frame — a trainer, one of the
   * uncounted ones, the archive — added up for the UTC day, with nothing
   * taken off: no caps, no pauses, no adapter's idea of what a session was.
   * It is shown beside the real figure, greyed, and nothing reads it. The
   * quota and the bar stay on the adapters' count; this is only there so the
   * time you actually sat here is a number you can see.
   *
   * Counted by the shell's own one-second tick rather than by the trainers,
   * so it needs nothing from them. Only while the window is visible, and a
   * gap between ticks is capped — a laptop closed with a trainer open is not
   * an hour of training. Saved every few seconds rather than every tick: the
   * write is a storage event in the frame, and a timing-critical trainer is
   * running in it. */
  var WALL_KEY = "mindbuild.wallclock.v1";
  var WALL_GAP_MS = 5000, WALL_SAVE_MS = 15000;
  var wall = (function () {
    try { return JSON.parse(localStorage.getItem(WALL_KEY)) || {}; } catch (e) { return {}; }
  })();
  var wallTickAt = 0, wallSavedAt = 0;

  function wallToday() {
    var day = new Date().toISOString().slice(0, 10);
    if (wall.day !== day) wall = { day: day, ms: 0 };
    return wall;
  }

  function wallSave() {
    wallSavedAt = Date.now();
    try { localStorage.setItem(WALL_KEY, JSON.stringify(wallToday())); } catch (e) { /* storage off */ }
  }

  function wallTick() {
    var now = Date.now();
    var running = !$("stage").hidden && current && document.visibilityState === "visible";
    if (running && wallTickAt) {
      wallToday().ms += Math.min(now - wallTickAt, WALL_GAP_MS);
      if (now - wallSavedAt >= WALL_SAVE_MS) wallSave();
    }
    wallTickAt = running ? now : 0;
  }

  function renderWall() {
    var el = $("wall");
    if (!el) return;
    var mins = wallToday().ms / 60000;
    el.textContent = mins >= 1 ? fmt(mins) + " min with any page open today" : "";
  }

  function tick() {
    wallTick();
    if ($("stage").hidden || !openedAt) return;
    var s = Math.floor((Date.now() - openedAt) / 1000);
    $("clock").textContent = Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  }

  /* ---------------------------------------------------------------- *
   * Files dropped on the shell                                       *
   * ---------------------------------------------------------------- */

  /**
   * Open the archive and give it the files.
   *
   * Same origin, so the archive's own `takeFiles` is callable directly — no
   * postMessage protocol, and nothing added to the archive for the shell's
   * benefit. If it is not ready yet the drop waits for its load rather than
   * being dropped on the floor, because a file the user has already let go of
   * cannot be asked for again.
   */
  function handOffToArchive(files) {
    var wasOpen = current === "archive";
    location.hash = "#/archive";

    var tries = 0;
    (function give() {
      var frame = $("frame");
      var win = null;
      try { win = frame.contentWindow; } catch (e) { /* not ready */ }

      if (win && typeof win.takeFiles === "function") {
        win.takeFiles(files);
        if (!wasOpen) win.focus();
        return;
      }
      /* Twenty seconds at 250ms. The archive is a local page; if it has not
         come up by then something is wrong that retrying will not fix. */
      if (++tries < 80) setTimeout(give, 250);
    })();
  }

  /* ---------------------------------------------------------------- *
   * The gate                                                         *
   * ---------------------------------------------------------------- */

  /* Where to look for the daemon.

     The gate can now serve this page itself, from loopback, so that the quota
     can be met with no network at all — and when it does, it *is* this origin.
     Asking here first is worth doing for more than tidiness: a same-origin
     POST is not mixed content, so Firefox stops refusing it, and it is not a
     page reaching into the private network, so Port Authority and uBlock's
     LAN list stop blocking it. The two reasons the heartbeat never arrives,
     both gone, without an exception having to be added anywhere.

     Served from anywhere else, it is the cross-origin request to localhost it
     always was, which simply fails when no gate is installed — the common
     case, and not an error worth showing as one.

     Both are tried rather than one being chosen, because a hub opened from
     some other local server (`python -m http.server`, a dev build) is on
     loopback without being the gate, and guessing from the origin alone would
     leave that case posting into nothing. */
  var GATES = [];
  if (/^https?:\/\/(127\.0\.0\.1|localhost|\[::1\])(:|$)/.test(location.origin)) {
    GATES.push(location.origin);
  }
  if (GATES.indexOf("http://127.0.0.1:8787") < 0) GATES.push("http://127.0.0.1:8787");
  /* Rotated on a miss and then left alone: once one of them has answered, that
     is the gate, and the other is not tried again. */
  var gateAt = 0;
  var gateFound = false;

  /* No gate on most machines, so the common case is a request that fails. Two
     things follow: it must not recount to build a body nobody reads, and it
     must stop asking so often — an unreachable localhost POST every thirty
     seconds is a console full of network errors and a wakeup for nothing. */
  var beatMisses = 0;
  var beatTimer = null;

  function scheduleHeartbeat() {
    clearTimeout(beatTimer);
    /* 30s while a gate is answering; backing off to five minutes once it is
       clear there is not one. Any success resets it. */
    var delay = beatMisses >= 3 ? 300000 : 30000;
    beatTimer = setTimeout(function () { heartbeat(); scheduleHeartbeat(); }, delay);
  }

  /* The gate's config is the quota. The page kept a default of its own, so
     setting 120 minutes in gate.json locked the machine for 120 while the hub
     went on saying 20 — two answers to the one question this page exists to
     answer. Whatever the gate reports wins, and is remembered, so the hub still
     shows it on a visit when the gate cannot be reached. */
  function adoptGateSettings(state) {
    if (!state) return;
    var changed = false;
    try {
      var req = Number(state.required);
      if (isFinite(req) && req > 0 && String(req) !== localStorage.getItem(QUOTA_KEY)) {
        localStorage.setItem(QUOTA_KEY, String(req));
        changed = true;
      }
      if (state.caps && typeof state.caps === "object") {
        var c = JSON.stringify(state.caps);
        if (c !== localStorage.getItem(CAPS_KEY)) {
          localStorage.setItem(CAPS_KEY, c);
          changed = true;
        }
      }
    } catch (e) { /* storage off: the page just keeps its defaults */ }
    if (changed) {
      invalidate();
      if (!$("hub").hidden) renderToday();
      renderGoal();
    }
  }

  function heartbeat() {
    var applied = currentCount();

    fetch(GATES[gateAt] + "/heartbeat", {
      method: "POST",
      headers: { "Content-Type": "text/plain" },
      body: JSON.stringify({ day: Today.utcDay(), minutes: applied.total, bySource: applied.counted }),
    }).then(function (r) { return r.json(); }).then(function (state) {
      beatMisses = 0;
      gateFound = true;
      if (!gateOwnsGoal) { gateOwnsGoal = true; renderGoal(); }
      adoptGateSettings(state);
      $("gate-state").textContent = state.armed
        ? "Armed. " + fmt(state.required) + " min required; the lock lifts when the day's total reaches it."
        : "Installed, not armed.";
    }).catch(function () {
      beatMisses++;
      if (!gateFound) gateAt = (gateAt + 1) % GATES.length;
      $("gate-state").textContent =
        "Not running on this machine. The quota above is advice only until the gate is installed.";
    });
  }

  /* ---------------------------------------------------------------- *
   * The look: light, dark or the phone's, and an accent               *
   * ---------------------------------------------------------------- */

  /* Through shared/theme.js, which every page that wears the minimal look
     also follows, so a choice made here repaints an open trainer at once. The
     sage theme's background photograph went with the sage theme: on a white
     page a picture is either the page or a smudge on it. */
  function renderLook() {
    if (!window.HubTheme) return;
    var m = HubTheme.mode();
    Array.prototype.forEach.call(document.querySelectorAll('#mode input'), function (r) {
      r.checked = r.value === m;
    });
    var h = HubTheme.hue();
    var input = $("hue");
    if (input && document.activeElement !== input) input.value = h === null ? 210 : h;
    $("hue-reset").disabled = h === null;
    $("hue-note").textContent = h === null
      ? "No accent: buttons and progress are " + (HubTheme.resolved() === "dark" ? "white" : "black")
        + ". Move the slider to choose one."
      : "Kept in this browser. Every hue is set to stay readable in both themes.";
  }

  /* ---------------------------------------------------------------- *
   * Wiring                                                           *
   * ---------------------------------------------------------------- */

  renderGroups();
  route();
  $("archive-link").href = "#/archive";
  $("back").addEventListener("click", function () { location.hash = ""; });
  $("stage-hide").addEventListener("click", function () { setBar(true); });
  $("stage-show").addEventListener("click", function () {
    setBar(false);
    /* Focus the control that replaced the one just clicked, so the bar can be
       put away again without reaching for the mouse a second time. */
    $("stage-hide").focus();
  });
  setBar(barHidden());
  window.addEventListener("hashchange", route);

  /* A trainer writing its progress is a storage event in every other frame on
     this origin but its own — so the meter follows a session as it happens,
     without the shell having to ask the trainer anything. The interval is the
     fallback for the apps that batch their writes. */
  /* A file dropped on any page the browser has not been told to expect one on
     is a navigation: the window leaves for the JSON and the shell is gone,
     which reads exactly like "it would not take the file". The archive guards
     its own drop zone, but the hub, the stage bar and every trainer are all
     fair game, and the target is small on a page this size.
     
     So the shell catches the whole window, and rather than merely refusing the
     drop it does the obvious thing with it — opens the archive and hands the
     file over. Dropping an export anywhere in the app now imports it. */
  window.addEventListener("dragover", function (e) {
    if (e.dataTransfer && Array.prototype.indexOf.call(e.dataTransfer.types || [], "Files") >= 0) {
      e.preventDefault();
      e.dataTransfer.dropEffect = "copy";
    }
  });

  window.addEventListener("drop", function (e) {
    var files = e.dataTransfer && e.dataTransfer.files;
    if (!files || !files.length) return;
    e.preventDefault();
    handOffToArchive(files);
  });

  /* The one signal that the day's total has moved. It fires in this document
     because the write happened in the frame, which is a different browsing
     context on the same origin — so the meter follows a session without the
     shell polling for it and without the trainer reporting anything. */
  window.addEventListener("storage", function (e) {
    /* Another hub tab saved its clock. Take the larger, so two tabs open on
       one day do not keep writing each other's minutes away. */
    if (e && e.key === WALL_KEY) {
      try {
        var theirs = JSON.parse(e.newValue) || {};
        var ours = wallToday();
        if (theirs.day === ours.day && theirs.ms > ours.ms) ours.ms = theirs.ms;
      } catch (err) { /* not ours to read */ }
      if (!$("hub").hidden) renderWall();
      return;
    }
    invalidate();
    if (!$("hub").hidden) renderToday();
    /* The open hub and the gated one are the same origin and share the key, so
       a goal set in one is news in the other. */
    if (!e || !e.key || e.key === QUOTA_KEY) renderGoal();
  });

  /* Coming back to the hub is the other moment the number is worth having, and
     it is a moment when nothing is being timed. */
  setInterval(tick, 1000);
  /* The last few seconds before the window goes, which the periodic save
     would otherwise lose. */
  window.addEventListener("pagehide", function () { wallTick(); wallSave(); });
  document.addEventListener("visibilitychange", function () { wallTick(); wallSave(); });

  renderGoal();
  $("goal-set").addEventListener("click", commitGoal);
  /* `change` as well as the button: a number field is stepped and typed in as
     often as it is submitted, and on a phone the keyboard is dismissed rather
     than the button pressed. */
  $("goal").addEventListener("change", commitGoal);
  $("goal").addEventListener("keydown", function (e) {
    if (e.key === "Enter") { e.preventDefault(); commitGoal(); }
  });
  $("goal-clear").addEventListener("click", function () { setGoal(0); });

  if (window.HubTheme) {
    HubTheme.watch(document.documentElement, renderLook);
    $("mode").addEventListener("change", function (e) {
      HubTheme.setMode(e.target.value);
      HubTheme.paint(document.documentElement);
      renderLook();
    });
    $("hue").addEventListener("input", function (e) {
      HubTheme.setHue(Number(e.target.value));
      HubTheme.paint(document.documentElement);
      renderLook();
    });
    $("hue-reset").addEventListener("click", function () {
      HubTheme.setHue(null);
      HubTheme.paint(document.documentElement);
      renderLook();
    });
  }

  /* The only thing on this page that speaks to the machine it is displayed on.
     A website POSTing to 127.0.0.1 is what a port scan looks like, and the
     extensions that say so are right to — so the gate-free build does not
     make the request and get refused, it does not make it. */
  if (GATE_ON) {
    scheduleHeartbeat();
    heartbeat();
  }
})();
