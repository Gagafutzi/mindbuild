"use strict";

/* ============================================================
   8. TRIAL GENERATION — the model
   ============================================================ */

/*
 * What a trial IS, with nothing about how it looks.
 *
 * This half of trial generation touches no DOM, plays no sound and knows
 * nothing about the cube on screen — it draws a lag, picks a cell, picks a
 * relation to the previous move, and returns an object. `trials.js` keeps the
 * other half, which turns that object into a lit slot and a tone.
 *
 * It is a file of its own so it can be read back. The checks in `tools/` used
 * to reach it by standing up a `vm` context and feeding it a page of stubs,
 * and `ladder-check` went further and sliced `pickMetaMove` out of the source
 * by string index — which is why adding `pickMetaType` beside it broke that
 * tool with a ReferenceError seven hundred lines from the cause. A tool can now
 * require this file and ask it questions.
 *
 * `createSampler` takes the world rather than reaching for it. Everything named
 * here is a global in the browser and a plain object in a test, and `cfg` and
 * `state` are mutated in place rather than reassigned, so holding the reference
 * is holding the live thing. `boot.js` wires it up once everything is loaded.
 *
 * `moveVectorOf` and `metaRelationOf` came over from `judgments.js`. They say
 * what a move IS and how two of them stand to each other, which the sampler has
 * to know to draw a relation at all; scoring a press against them is the part
 * that stayed behind.
 */

function createSampler(env) {
  const {
    cfg, state,
    STREAM_KEYS, TARGET_RATE, META_SHARE, META_FLOOR, PANS, LETTER_KEYS,
    GLYPH_SET_KEYS, dimCount, magnitudeCap, coordAxes, poolFor, voiceSet,
  } = env;
  /* Cross streams' reference axis and "up" (constants.js); defaults for a host
     that predates them. */
  const crossRef = env.crossRef || (k => (k === 'pan' ? 0 : 2));
  const crossUp = env.crossUp || (k => (k === 'color' ? -1 : 1));
  const randInt = n => Math.floor(Math.random() * n);
  const pick = a => a[randInt(a.length)];

  /* Lure budget for the trial being sampled. Decided ONCE per trial and assigned to a
     single stream: letting every active stream roll independently makes the observed
     rate compound with stream count (30% configured read as 44% with two streams), so
     the axis would mean something different at every milestone. */
  let usedLure = false;
  let lureTarget = null;

  /* Index sampler with controlled target and lure rates. */
  /* A uniform draw that will not land on one particular index.
     Falls back to a plain draw where there is nothing else to pick, so a
     one-cell grid still produces a trial. */
  function randExcept(len, forbid) {
    if (forbid == null || len <= 1) return randInt(len);
    let i, guard = 0;
    do { i = randInt(len); guard++; } while (i === forbid && guard < 40);
    return i;
  }

  /*
   * A place for the cube, drawn evenly — except in open space, where the lattice
   * is one layer wider on every side and 98 of the 125 places are outside the old
   * cube. Drawn evenly there, the cube was outside nine trials in ten, mostly out at
   * the corners, far from the axes it is read against. So an outer place is drawn
   * OPEN_OUTSIDE of the time, and the old cube's places the rest.
   */
  const OPEN_OUTSIDE = env.OPEN_OUTSIDE ?? 0.35;

  /*
   * Open space moves on every axis (`everyAxis`, on unless turned off): out there
   * the cube is small and far, too small to tell a step on an axis from none, so
   * an answer that hangs on "it stayed level" is a guess. Every place the cube is
   * read against — the item it is judged with, and the one it just left — differs
   * from the new place in x, in y and in z, and every axis has a direction to
   * report. Second order steps diagonally, one place on each axis; pairs take
   * vectors with no zero in them. A match is the one exception, being the same
   * place by definition.
   */
  const everyAxis = () => !!cfg.openSpace && cfg.everyAxis !== false;
  /* Apart on every axis from each of `refs` (cell indices; nulls ignored). */
  function apartFrom(i, refs) {
    const c = state.cells[i];
    return refs.every(r => {
      if (r == null) return true;
      const q = state.cells[r];
      return c.x !== q.x && c.y !== q.y && c.z !== q.z;
    });
  }

  let placeCache = null;
  /* `apart`, when given, is the places the new one must differ from on every
     axis. The side is drawn first, as without it; if nothing on that side is
     apart, the other side is tried, and only then is `apart` given up. */
  function randCell(forbid, avoid, apart) {
    const cells = state.cells;
    if (!placeCache || placeCache.cells !== cells)
      placeCache = { cells, out: cells.map((c, i) => c.outside ? i : -1).filter(i => i >= 0),
                     inn: cells.map((c, i) => c.outside ? -1 : i).filter(i => i >= 0) };
    if (!placeCache.out.length) {
      let i, guard = 0;
      do { i = randInt(cells.length); guard++; }
      while ((i === forbid || i === avoid) && guard < 40 && cells.length > 1);
      return i;
    }
    const outFirst = Math.random() < OPEN_OUTSIDE;
    const side = outFirst ? placeCache.out : placeCache.inn;
    const free = i => i !== forbid && i !== avoid;
    let cand = side.filter(i => free(i) && (!apart || apartFrom(i, apart)));
    if (!cand.length && apart) {
      cand = (outFirst ? placeCache.inn : placeCache.out).filter(i => free(i) && apartFrom(i, apart));
      if (!cand.length) cand = side.filter(free);
    }
    return cand.length ? pick(cand) : randExcept(cells.length, forbid);
  }

  function sampleIndex(streamKey, len, nbackIdx, lureIdxs, forbid, apart) {
    /* Lure is checked BEFORE the target-match roll. A lure is by definition not an
       n-back match, so rolling for a match first would silently eat the lure on 28% of
       the trials that were chosen to carry one. */
    /* Open space, every axis: a lure is an earlier place, and only one apart on
       every axis from the item judged against and the one just left is used. */
    const lures = (lureIdxs || []).filter(i => i != null && i !== nbackIdx && i !== forbid &&
      (!apart || apartFrom(i, apart)));
    if (lures.length && lureTarget === streamKey) {
      lureTarget = null; usedLure = true;
      return pick(lures);
    }
    /* A match that would leave the cube where it stands is not shown. The caller
       only forbids anything above lag one, where a match is never a repeat by
       construction — so this costs the occasional match and never all of them. */
    if (nbackIdx != null && nbackIdx !== forbid && Math.random() < TARGET_RATE) {
      return nbackIdx;
    }
    if (streamKey === 'position') return randCell(forbid, nbackIdx, apart);
    let i, guard = 0;
    do { i = randInt(len); guard++; }
    while ((i === nbackIdx || i === forbid) && guard < 40 && len > 1);
    return i;
  }

  /* Counts back through the ADMITTED chain, not every trial shown. With gating on,
     a compare-only trial never becomes anybody's n-back item. */
  function backAt(k) {
    const c = state.chain;
    return k >= 1 && c.length >= k ? c[c.length - k] : null;
  }

  /* ---- Variable N ----
     The deepest lag the current settings can ask for. Anything sized against "how far
     back might this block reach" has to use this rather than cfg.n, or it reserves
     room for the centre of the range and the top of it goes unprotected. */
  const maxLag = () => cfg.n + (cfg.varN || 0);

  /* The lag THIS trial is judged at, drawn fresh per trial and then carried on the
     trial itself. Fixed N is just the zero-spread case.

     The draw is clamped to the chain that actually exists, which matters at the start
     of a block: an uncued 4-back over two items has no answer, and cueing one would be
     asking a question the player cannot be wrong about. Early trials therefore run
     shallow and deepen as the chain fills, the same warm-up fixed N already has.

     Sampling here rather than in tick() is deliberate — the whole point of knowing the
     lag before the stimulus is chosen is that targets and lures can be planted AT that
     lag. Deciding it afterwards would leave a variable-N block with no targets. */
  function trialLag() {
    if (!cfg.varN) return cfg.n;
    const hi = Math.min(cfg.n + cfg.varN, Math.max(1, state.chain.length));
    const lo = Math.min(Math.max(1, cfg.n - cfg.varN), hi);
    return lo + randInt(hi - lo + 1);
  }

  /* Cells reachable from `from` by a single-axis move. Once a move could run on
     several axes at once the meta branch stopped needing this — the relation is an
     angle, and every angle has an answer now that oblique is one of them. What is
     left is the relational lure, which wants a clean cardinal step so that
     mis-counting your lag yields a confident wrong answer rather than noise. */
  function cardinalNeighbours(fromIdx) {
    const f = state.cells[fromIdx];
    return state.cells.map((c, i) => ({ c, i })).filter(({ c }) => {
      const d = [c.x - f.x, c.y - f.y, c.z - f.z];
      const nz = d.filter(v => v !== 0).length;
      return nz === 1;
    }).map(({ i }) => i);
  }

  /* Choose the next cell by which meta-relation it should realise, uniformly over the
     types actually reachable from here. `A` is the previous move as [axis, sign]. */
  /*
   * The move that realises a drawn relation to the previous one.
   *
   * Returns a destination on every axis at once — `{ cellIdx, levels }` — because
   * with coordinate axes the axis is part of the choice. With none configured the
   * levels come back empty and this behaves exactly as it did.
   *
   * The coordinate axes are where the extra orthogonality lives. A step along one
   * of them against a spatial previous move is orthogonal by construction, and
   * against a previous move on the same axis it is the only way to state same or
   * opposite — so an axis is not decoration, it is another way to answer
   * "orthogonal" where there were two.
   *
   * They are also where most of the oblique relations live, for the same reason:
   * a wider space has more directions in it that are neither aligned with a given
   * move nor square to it, and those are now drawn rather than skipped.
   *
   * `from` is the reference trial rather than a cell index, because a move starts
   * from a position on every axis.
   */
  /* `choose`, when given, picks among the reachable moves instead of the relation
     to A — the pairs mode plants two relations on one move (pairPlan). */
  function pickMetaMove(fromIdx, from, A, forbid, choose, apart) {
    const dims = dimCount();
    const f = state.cells[fromIdx];

    /*
     * Every move of one step or none on each axis, the standing-still one aside.
     *
     * Composite, which is the change: a move used to be one axis, so "orthogonal"
     * could only mean "a different axis" and there were two of those in three
     * dimensions. A vector of ±1s has 26 directions in three dimensions and 80 in
     * four, and orthogonality becomes a dot product with far more ways to satisfy
     * it — which is what makes the relation worth deriving rather than reading off
     * the one axis that moved.
     */
    /*
     * Steps per axis, up to the cap. Two by default — three positions on an axis
     * leave displacements of one and two — and three when the cap is raised,
     * which is why the pools grow a level with it.
     *
     * The cube keeps ±1: a lattice three cells wide has nowhere to put a longer
     * spatial step, and the cap is about the coordinate axes, where a pool can be
     * spread as far as the property allows.
     */
    const cap = magnitudeCap();
    /* Open space, every axis: a step on each one. One axis per move, asked for
       by name, still wins. */
    const spatial = everyAxis() && !cfg.singleAxis ? [-1, 1] : [-1, 0, 1];
    const along = [];
    for (let m = -cap; m <= cap; m++) along.push(m);

    const offsets = [];
    const walk = (v) => {
      if (v.length === dims) {
        if (v.some(c => c !== 0)) offsets.push(v.slice());
        return;
      }
      (v.length < 3 ? spatial : along).forEach(c => walk(v.concat(c)));
    };
    walk([]);

    /*
     * The old moves, on request: one axis at a time.
     *
     * Before moves could combine axes, a quaternary move was a step on exactly
     * one axis, so the relation to the previous move was always same, opposite
     * or orthogonal — read off which axis moved and which way — and oblique
     * never came up. Some players train on that version, so it stays a choice.
     */
    if (cfg.singleAxis) {
      for (let i = offsets.length - 1; i >= 0; i--)
        if (offsets[i].filter(c => c !== 0).length !== 1) offsets.splice(i, 1);
    }

    /* A move has to land somewhere that exists — inside the lattice, and inside
       the pool on the axis that is heard. */
    const cellAt = {};
    state.cells.forEach((c, i) => { cellAt[c.x + ',' + c.y + ',' + c.z] = i; });

    const axes = coordAxes();
    let moves = [];
    offsets.forEach(o => {
      const key = (f.x + o[0]) + ',' + (f.y + o[1]) + ',' + (f.z + o[2]);
      const idx = cellAt[key];
      if (idx == null) return;

      /* Each coordinate has to land inside its own pool, as a cell has to land
         inside the lattice. */
      const levels = {};
      let ok = true;
      axes.forEach((k, i) => {
        const v = (from[k] ?? 0) + o[3 + i];
        if (v < 0 || v >= poolFor(k).length) ok = false;
        levels[k] = v;
      });
      if (!ok) return;

      /* Standing exactly where it already stands reads as nothing happening. */
      const still = idx === forbid && axes.every(k => levels[k] === (from[k] ?? 0));
      if (still) return;
      moves.push({ cellIdx: idx, levels: levels, vec: o });
    });
    /* Above lag one the place just left is not `from`. It is kept apart too, on
       as many axes as the lattice allows: by a wall the one diagonal that would
       clear it on every axis can be off the grid. The move judged, from `from`,
       is diagonal whatever happens here. */
    if (apart && moves.length) {
      const C = state.cells;
      const score = m => apart.reduce((s, r) => r == null ? s
        : s + ['x', 'y', 'z'].filter(k => C[m.cellIdx][k] !== C[r][k]).length, 0);
      const best = Math.max(...moves.map(score));
      moves = moves.filter(m => score(m) === best);
    }

    if (choose && moves.length) return choose(moves);
    if (!A || !moves.length) {
      return moves.length
        ? pick(moves)
        : { cellIdx: randCell(forbid, null, everyAxis() ? [fromIdx].concat(apart || []) : null), levels: {} };
    }

    /*
     * Bucketed by the relation each move would state — all four of them.
     *
     * Oblique used to be dropped here, on the grounds that no button says
     * "neither". That reasoning had it backwards: the answer to a relation no
     * button names is to press nothing, which every other stream in the app
     * already asks for. Dropping it restricted the draw to the three special
     * cases of a move that may now run on any number of axes, and those are by
     * far the rarer ones — most pairs of composite moves are oblique, so the
     * generator was throwing away most of the space it had just been given in
     * order to protect a deck that needed no protecting.
     */
    const byType = { same: [], opp: [], diff: [], obl: [] };
    moves.forEach(m => {
      const rel = metaRelationOf(A, m.vec);
      if (rel) byType[rel].push(m);
    });

    const avail = ['same', 'opp', 'diff', 'obl'].filter(k => byType[k].length);
    if (!avail.length) return pick(moves);
    return pick(byType[pickMetaType(avail)]);
  }

  /*
   * Which relation to aim for next, among the ones this position can state.
   *
   * Proportional to how far each type is BEHIND `META_SHARE`, rather than to a
   * fixed weight. The weights this replaces could not deliver a share, because a
   * weight is spent whether or not the type it names was on offer: `same` means
   * continuing straight and a wall blocks it two trials in three, so its mass
   * went to whatever was reachable instead — mostly `opp`, which is reachable
   * from everywhere, always, since the cube can always turn round and go back.
   *
   * A deficit cannot be spent while its type is blocked. It accumulates instead,
   * and the relation is taken the moment a wall stops being in the way, which is
   * the correction a scarce relation actually needs.
   *
   * `META_FLOOR` keeps a type that is already ahead of its share in the draw, so
   * this stays a sampler and not a schedule — nothing here is ever due, and a
   * block cannot be read off by counting what has not come up yet.
   *
   * The tally is the block's, cleared by `startBlock`, because the histogram the
   * score is corrected against is the block's too: `chanceOf` reads the answer
   * pattern this draw produces, so the two have to be counting the same trials.
   */
  /* `slot` is the tally it balances against: position's by default, and the view
     stream keeps its own, since the two relations are drawn on different trials'
     grids and one must not pay off the other's deficit. */
  function pickMetaType(avail, slot = 'metaDrawn') {
    const seen = state[slot] ||
      (state[slot] = { same: 0, opp: 0, diff: 0, obl: 0 });
    const drawn = seen.same + seen.opp + seen.diff + seen.obl;
    /* Diagonal steps on every axis are never square to each other, so the shares
       are of the three that can come up; aimed at a quarter each, every type was
       soon past its share and the draw went flat, leaving `same` (the one walls
       block most) behind. */
    const orthGone = slot === 'metaDrawn' && everyAxis() && !cfg.singleAxis && !coordAxes().length;
    const live = orthGone ? META_SHARE.same + META_SHARE.opp + META_SHARE.obl : 1;
    /* `drawn + 1` counts the trial being drawn now, so the first of a block has a
       deficit to work with rather than four zeroes and a coin toss. */
    const w = avail.map(k =>
      Math.max(META_FLOOR, META_SHARE[k] / live * (drawn + 1) - seen[k]));
    let r = Math.random() * w.reduce((s, v) => s + v, 0);
    const type = avail[w.findIndex(v => (r -= v) < 0)] ?? avail[avail.length - 1];
    seen[type]++;
    return type;
  }

  /*
   * A cross stream's level: a step drawn against the position's step on the
   * stream's reference axis, so the three answers come up about equally often.
   * When the position moved on that axis the stream goes the same way or the
   * opposite way, half and half (or whichever the pool's edge allows); when it
   * did not, the stream moves or stays at random and the answer is "press
   * nothing" either way. Drawn against the n-back partner, as it is judged.
   */
  function crossLevel(key, len) {
    /* The partner `sampleTrial` settled on. Under nested levels that is not the
       item a lag back, and drawing against the wrong one would balance the three
       answers for a pair nobody is asked about. */
    const nb = state.__nb !== undefined ? state.__nb : backAt(state.__lag || 1);
    if (!nb || nb[key] == null) return randInt(len);
    const pos = state.__cell != null && nb.cellIdx != null
      ? (() => { const ca = state.cells[nb.cellIdx], cb = state.cells[state.__cell];
                 return Math.sign([cb.x - ca.x, cb.y - ca.y, cb.z - ca.z][crossRef(key)]); })()
      : 0;
    const from = nb[key], up = crossUp(key);
    const can = dir => { const v = from + dir * up; return v >= 0 && v < len; };
    if (pos) {
      const want = Math.random() < 0.5 ? pos : -pos;
      const dir = can(want) ? want : can(-want) ? -want : 0;
      return from + dir * up;
    }
    const steps = [0, 1, -1].filter(d => d === 0 || can(d));
    return from + pick(steps) * up;
  }

  /* ---- Nested levels ----
   *
   * The other way to find the earlier item. N-back holds a queue: the partner is
   * whatever was shown n items ago. Here the stream opens and closes LEVELS, and
   * the partner is the last item of this item's own level:
   *
   *   in    this item starts an inner level; the level you were on is suspended
   *   stay  this item continues the current level
   *   out   the inner level has ended; this item is back on the level above
   *
   * So on `stay` the partner is the previous item, on `out` it is an item last
   * seen before the whole inner episode, and on `in` there is none — a level
   * starts empty. `cfg.nest` is the most levels that may be suspended at once,
   * and it is the number that plays the part n plays in n-back.
   *
   * What it asks for that a queue never does: holding an item PENDING across an
   * episode that has to be dropped when it ends, and returning to it. That is
   * Koechlin's branching (Koechlin et al. 1999) at depth one, the managing of
   * goals Carpenter, Just & Shell (1990) found separating high from low scorers
   * on Raven's, and Charron & Koechlin (2010) put its ceiling near two: with
   * three tasks people perform as if they had forgotten one.
   *
   * DIVES AND CLIMBS COME IN RUNS, and that is not decoration. A walk that turns
   * round freely hovers near the top of the stack, where only the innermost
   * suspended item is ever returned to — simulated, a player who can hold ONE
   * suspended item scored 95% at any depth, so depth was not the load at all.
   * Keeping the direction more often than not makes the stream unwind several
   * levels in a row, and then each level past what you can hold costs: the
   * same one-item player scores about 68% at depth two and 57% at three
   * (tools/nest-check.js keeps that true).
   */
  const NEST_RUN = env.NEST_RUN ?? 0.78;     // chance of keeping the direction
  const NEST_STAY = env.NEST_STAY ?? 0.12;   // chance of staying on the level
  /*
   * WIDTH: a side branch per level.
   *
   * At width 2 every level has two branches, and a fourth mark switches to the
   * other one where you are: the item is judged against the last item of the
   * branch that was waiting, and the branch just left waits in its place. Two
   * branches need no names, so the mark is enough to address the return. The
   * first switch on a level opens its side branch empty and asks nothing, as an
   * opening bracket does. Going in suspends the level with both its branches;
   * coming out returns to whichever branch it was on, the other still waiting.
   *
   * So at depth 1 there are already three live items (the current branch, its
   * side and the suspended level), past where Charron & Koechlin (2010) found
   * people acting as if one had been forgotten. Depth stays the first dial;
   * width is a second one on top of it.
   *
   * A switch does not interrupt a run of dives or climbs (`last` keeps the
   * direction), so the stream still unwinds several levels in a row and depth
   * still costs (tools/nest-check.js).
   */
  /* A switch back to a waiting branch is the point; one that opens an empty
     branch asks nothing, and since new levels start without one, an even rate
     spent most switches opening branches. So it is likelier where a branch waits.
     0.40 is set by what forgetting the side branch costs: at 0.30 a player who
     never holds it still scored 84%, a hair under the 85% target, so the branch
     was optional; at 0.40 it falls to about 70-78%. */
  const NEST_SWITCH = env.NEST_SWITCH ?? 0.40;        // chance of a switch where a side branch waits
  const NEST_SWITCH_OPEN = env.NEST_SWITCH_OPEN ?? 0.12;  // and where the level has none yet
  /*
   * FRAMES: what a level means depends on the levels around it.
   *
   * Without frames the levels are independent: each is its own 1-back, and an
   * outer level only waits. With them, the item that opens a level mirrors one
   * axis, and every move inside that level is answered in the mirrored frame:
   * a move north inside a level that mirrored north–south is answered south.
   * Mirrors compose — the frame inside is every open level's mirror at once,
   * and the same axis mirrored twice reads straight — and closing a level drops
   * its mirror. So an answer depends on the whole chain of levels above it, and
   * on the way out you need to know which axis the closed level had mirrored:
   * one flip flag per axis is not enough, the stack itself is (tools/frame-check.js).
   *
   * Only the move's spatial direction is mirrored (first order, cube frame):
   * that is the judgement a mirror has a meaning for.
   */
  const NEST_FRAME_BIAS = env.NEST_FRAME_BIAS ?? 0.5;   // see sampleTrial
  const nestOn = () => (cfg.nest | 0) > 0;
  const nestWidth = () => ((cfg.nestWidth | 0) >= 2 ? 2 : 1);
  const nestFrames = () => nestOn() && !!cfg.nestFrames &&
    cfg.streams && cfg.streams.position === 'relational' && (cfg.frame || 'cube') === 'cube';
  /*
   * TURN FRAMES: the same idea with quarter-turns in place of mirrors.
   *
   * A level's opener names a quarter-turn by what it does — "N→E" answers north
   * as east, east as south, south as west, west as north, and leaves A–B alone —
   * and the turns of the open levels apply oldest first. Mirrors commute, so the
   * order of the levels never mattered: only which axes were open. Quarter-turns
   * about different axes do not, so the frame inside depends on the order the
   * levels opened in, and holding the set of turns without their order is not
   * enough (tools/frame-check.js). The frame is a 3×3 signed permutation.
   */
  const nestFrameKind = () => nestFrames() ? (cfg.nestFrames === 'turn' ? 'turn' : 'mirror') : null;
  /* Second order measuring a move from its level's last item (constants.js). */
  const nestByLevel = () => nestOn() && !!cfg.meta && cfg.nestMove === 'level';
  const UNIT = { E: [1, 0, 0], W: [-1, 0, 0], S: [0, 1, 0], N: [0, -1, 0], A: [0, 0, 1], B: [0, 0, -1] };
  /* In the order constants.js names them (TURN_NAME). */
  const TURN_PAIRS = [['N', 'E'], ['N', 'W'], ['E', 'A'], ['E', 'B'], ['N', 'A'], ['N', 'B']];
  const IDENTITY = [1, 0, 0, 0, 1, 0, 0, 0, 1];
  /* R u = v, R v = −u, and the third axis fixed: R = I − uuᵀ − vvᵀ + vuᵀ − uvᵀ. */
  const TURN_M = TURN_PAIRS.map(([a, b]) => {
    const u = UNIT[a], v = UNIT[b], R = [];
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++)
      R.push((i === j ? 1 : 0) - u[i] * u[j] - v[i] * v[j] + v[i] * u[j] - u[i] * v[j]);
    return R;
  });
  const matMul = (A, B) => {
    const C = [];
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++)
      C.push(A[3 * i] * B[j] + A[3 * i + 1] * B[3 + j] + A[3 * i + 2] * B[6 + j]);
    return C;
  };
  /* What an opener names, by the kind of frame in play. */
  const frameDraw = () => {
    const k = nestFrameKind();
    return k === 'mirror' ? { mirror: Math.floor(Math.random() * 3) }
      : k === 'turn' ? { turn: Math.floor(Math.random() * TURN_PAIRS.length) } : {};
  };
  const nestState = () => state.nest ||
    (state.nest = { stack: [], sides: [], anchor: null, side: null, last: 'stay',
                    flip: [0, 0, 0], flips: [], M: IDENTITY, Ms: [] });

  /* What the next item is to be, decided before it is drawn so that targets and
     lures can be planted against the right partner — the same reason the lag is
     drawn first. Reads the stack and changes nothing; `nestCommit` does that. */
  function nestPlan() {
    const s = nestState(), d = s.stack.length;
    /* A block's first item opens the outermost level and has nothing before it. */
    /* Under frames it also mirrors the outermost level's axis: without that the
       outer level, where most of a shallow stream is spent, was never mirrored,
       and at depth one a player ignoring frames still scored 89%. */
    if (!s.anchor) return { tag: 'first', partner: null, lureA: null, lureB: null, ...frameDraw() };
    /* The side branch: the branch just left is the lure (not switching), and
       so is the level waiting below (switching levels instead of branches). */
    if (nestWidth() >= 2 && Math.random() < (s.side ? NEST_SWITCH : NEST_SWITCH_OPEN))
      return { tag: 'switch', partner: s.side, lureA: s.anchor, lureB: s.stack[d - 1] || null };
    const canIn = d < (cfg.nest | 0), canOut = d > 0;
    const turn = 1 - NEST_RUN - NEST_STAY, even = (1 - NEST_STAY) / 2;
    let wIn  = s.last === 'in'  ? NEST_RUN : s.last === 'out' ? turn : even;
    let wOut = s.last === 'out' ? NEST_RUN : s.last === 'in'  ? turn : even;
    /* At the floor and the ceiling the blocked direction's share goes to the
       other one, not to staying: a stream that idles at the bottom of the stack
       is plain 1-back for as long as it does. */
    if (!canIn)  { wOut += wIn; wIn = 0; }
    if (!canOut) { wIn += wOut; wOut = 0; }
    const r = Math.random() * (wIn + wOut + NEST_STAY);
    const tag = r < wIn ? 'in' : r < wIn + wOut ? 'out' : 'stay';
    if (tag === 'in') return { tag, partner: null, lureA: null, lureB: null, ...frameDraw() };
    /*
     * The lures are the items a wrong reading of the structure would compare
     * with, in the two slots the queue uses for n−1 and n+1.
     *
     * On `out` the first is the item just left behind — the last of the level
     * that closed, and the last thing seen. Matching it is what plain 1-back
     * does and what failing to let go of a finished level does. The second is
     * the level below the one being returned to: a level skipped.
     *
     * On `stay` they are the suspended items: something still pending showing
     * up on the current level, where it is not a match.
     */
    /* With a side branch, its waiting item is the second lure on a stay, and on
       a return the other branch of the level returned to: the wrong branch. */
    if (tag === 'stay')
      return { tag, partner: s.anchor, lureA: s.stack[d - 1] || null, lureB: s.side || s.stack[d - 2] || null };
    return { tag, partner: s.stack[d - 1], lureA: s.anchor, lureB: s.sides[d - 1] || s.stack[d - 2] || null };
  }

  /* Every item becomes the last item of its level, whatever it was judged
     against, so a lost thread mends itself the next time that level is seen. */
  function nestCommit(plan, t) {
    const s = nestState();
    /* The jump that brought the cube here, from the item shown before: what second
       order relates, under nesting. Nesting picks WHICH earlier jump a move is
       compared with (the one that brought the cube to its partner), never what a
       move is. The first version used the step from the partner instead, which on
       a return is a move nobody saw, and it read as the moves not matching up. */
    t.visMove = s.anchor ? [s.anchor, t] : null;
    /* And that first version, kept as a choice (`nestMove: 'level'`): the step from
       the partner, which on a return starts at an item from before the inner
       episode. An item with no partner, a level's opener, made the jump into it;
       without that, an item whose partner opened its level would have no move to
       be related to, and at depth three three items in four asked nothing. */
    t.levelMove = plan.partner ? [plan.partner, t] : (s.anchor ? [s.anchor, t] : null);
    if (plan.tag === 'in') {
      s.stack.push(s.anchor); s.sides.push(s.side); s.side = null;
      s.flips.push(s.flip);
      s.flip = s.flip.slice();
      if (plan.mirror != null) s.flip[plan.mirror] ^= 1;
      /* The new level's turn goes on after the ones already open. */
      s.Ms.push(s.M);
      s.M = plan.turn != null ? matMul(TURN_M[plan.turn], s.M) : s.M;
    }
    else if (plan.tag === 'out') {
      s.stack.pop(); s.side = s.sides.pop() || null; s.flip = s.flips.pop() || [0, 0, 0];
      s.M = s.Ms.pop() || IDENTITY;
    }
    else if (plan.tag === 'switch') s.side = s.anchor;
    else if (plan.tag === 'first') {
      s.flip = [0, 0, 0]; s.flips = [];
      if (plan.mirror != null) s.flip[plan.mirror] ^= 1;
      s.M = plan.turn != null ? TURN_M[plan.turn] : IDENTITY; s.Ms = [];
    }
    s.anchor = t;
    /* A switch keeps the run going: it moves sideways, not up or down. */
    if (plan.tag !== 'switch') s.last = plan.tag === 'first' ? 'stay' : plan.tag;
    t.nest = plan.tag;
    t.depth = s.stack.length;          // levels suspended while this item is up
    t.partner = plan.partner;
    /* The frame the item is answered in, and the axis a level's opener mirrors. */
    const kind = nestFrameKind();
    if (kind === 'mirror') { t.flip = s.flip.slice(); if (plan.mirror != null) t.mirror = plan.mirror; }
    else if (kind === 'turn') { t.frameMap = s.M.slice(); if (plan.turn != null) t.turn = plan.turn; }
  }

  /* The frame the planned item will be answered in, before nestCommit applies it. */
  function plannedFlip(plan) {
    const s = nestState();
    return plan.tag === 'out' ? (s.flips[s.flips.length - 1] || [0, 0, 0]) : s.flip;
  }

  /*
   * Frames as matrices, for second order (see nestCross in constants.js). A move
   * is read in the frame of the item it lands on: a turn's matrix, or a mirror's
   * diagonal of ±1. Both are orthogonal, so the transpose undoes one.
   */
  const frameOf = t => t && t.frameMap ? t.frameMap
    : t && t.flip ? [t.flip[0] ? -1 : 1, 0, 0, 0, t.flip[1] ? -1 : 1, 0, 0, 0, t.flip[2] ? -1 : 1]
    : IDENTITY;
  function plannedFrame(plan) {
    const s = nestState();
    if (nestFrameKind() === 'mirror') return frameOf({ flip: plannedFlip(plan) });
    return plan.tag === 'out' ? (s.Ms[s.Ms.length - 1] || IDENTITY) : s.M;
  }
  const applyT = (M, v) => [0, 1, 2].map(i => M[i] * v[0] + M[3 + i] * v[1] + M[6 + i] * v[2]);
  const applyM = (M, v) => [0, 1, 2].map(i => M[3 * i] * v[0] + M[3 * i + 1] * v[1] + M[3 * i + 2] * v[2]);
  /* The reference move, read in its own frame, as seen from the frame the planned
     item will be answered in: Mᵀ_item · M_ref · w. A raw move v then stands to
     it exactly as the two framed moves stand to each other. Spatial axes only;
     coordinate axes are not turned. */
  const intoFrame = (w, Mref, Mitem) => applyT(Mitem, applyM(Mref, w.slice(0, 3))).concat(w.slice(3));

  /*
   * THE VIEWPOINT (constants.js, STREAMS.view): one of nine, three across by
   * three high. Identity draws matches and lures like any identity stream, and
   * relational draws freely, since every pair of views answers something.
   *
   * Second order relates a change of view to the change that led to the partner,
   * as position's second order relates moves: from the partner (plain N-back) or
   * from the view just shown (nested, where the jumps are the ones seen). Drawn
   * freely on a 3 × 3 grid, "same" and "opposite" are rare — most pairs of moves
   * are oblique — so the relation is chosen first, evenly among those reachable
   * from here, and then a view that realises it (tools/view-check.js).
   */
  const VIEWS = 9;
  const vVec = (i, j) => [j % 3 - i % 3, Math.floor(j / 3) - Math.floor(i / 3)];
  function drawView(nest, nb, lureA, lureB) {
    const m = cfg.streams.view;
    if (m === 'identity')
      return sampleIndex('view', VIEWS, nb ? nb.view : null, [lureA && lureA.view, lureB && lureB.view]);
    if (m !== 'meta') return randInt(VIEWS);
    /* From the level's last item when moves are measured that way. */
    const byLevel = nest && nestByLevel();
    const from = nest && !byLevel ? nestState().anchor : nb;
    if (!from || from.view == null) return randInt(VIEWS);
    const refPair = nb && (nest ? (byLevel ? nb.levelMove : nb.visMove) : nb.pair);
    const ref = refPair && refPair[0].view != null && refPair[1].view != null
      ? vVec(refPair[0].view, refPair[1].view) : null;
    const cands = [];
    for (let v = 0; v < VIEWS; v++) if (v !== from.view) cands.push(v);
    if (!ref || (!ref[0] && !ref[1])) return pick(cands);
    const byRel = {};
    cands.forEach(v => {
      const r = metaRelationOf(ref, vVec(from.view, v));
      if (r) (byRel[r] = byRel[r] || []).push(v);
    });
    const kinds = Object.keys(byRel);
    /* From the end of a change, carrying on the same way is often off the grid
       while going back never is, so an even pick among what is reachable still
       gave "same" 5% and "opposite" 37%. Balanced against the running tally, as
       position's relations are. */
    return kinds.length ? pick(byRel[pickMetaType(kinds, 'viewMetaDrawn')]) : pick(cands);
  }

  /*
   * PAIRS: second order taken a layer further (Free Play, `metaPairs`).
   *
   * The moves come in fours, 1 2 3 4, counted from the block's first. After move
   * 2 it asks how 1 relates to 2, after move 4 how 3 relates to 4, and also how
   * the sum 1 + 2 relates to the sum 3 + 4. The first pair's sum has to be formed
   * and held through two more moves before it is used.
   *
   * A move here is a vector and nothing else: each one starts at a place of its
   * own (`t.fromIdx`, drawn as an outline beside the lit end), not where the one
   * before it ended. Chained, a pair's sum was simply the jump from where the
   * pair started to where it ended, readable off two positions with no adding at
   * all; and the walls of the lattice decided which moves could follow which.
   *
   * The four is planned whole when move 1 is drawn, as four vectors. The three
   * relations are drawn first, each against its running tally (the pair
   * relations share position's, the sums keep their own); then vectors are
   * searched for that give all three, with up to two places on any axis. What
   * cannot be met is given up in order: the second pair's relation, then the
   * first's; the sums' is kept. Only then does each vector get a start, anywhere
   * it fits (tools/pairs-check.js).
   */
  const rel0 = k => cfg.streams && cfg.streams[k] === 'relational';
  const pairsOn = () => !!cfg.meta && !!cfg.metaPairs && rel0('position') &&
    (cfg.frame || 'cube') === 'cube' && !(cfg.coordAxes || []).length;
  const KINDS = ['same', 'opp', 'diff', 'obl'];
  function drawKind(slot) {
    const seen = state[slot] || (state[slot] = { same: 0, opp: 0, diff: 0, obl: 0 });
    const drawn = KINDS.reduce((t, k) => t + seen[k], 0);
    const w = KINDS.map(k => Math.max(META_FLOOR, META_SHARE[k] * (drawn + 1) - seen[k]));
    let r = Math.random() * w.reduce((t, v) => t + v, 0);
    return KINDS[w.findIndex(v => (r -= v) < 0)] ?? KINDS[3];
  }
  const tally = (slot, k) => { if (k && state[slot]) state[slot][k]++; };
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = randInt(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const PAIR_REACH = 2;
  const add3 = (u, v) => [u[0] + v[0], u[1] + v[1], u[2] + v[2]];
  /* Per lattice: every vector that fits in it somewhere, with the places it fits
     from, and every two of them by their relation. A pair that sums to nothing
     stays in: its sum has no relation to any other, so the sums' test in
     planFour never takes it. */
  let pairBook = null;
  function vectorBook() {
    const cells = state.cells, every = everyAxis();
    if (pairBook && pairBook.cells === cells && pairBook.every === every) return pairBook;
    const key = (x, y, z) => x + ',' + y + ',' + z;
    const at = new Map(cells.map((c, i) => [key(c.x, c.y, c.z), i]));
    const vecs = [];
    for (let x = -PAIR_REACH; x <= PAIR_REACH; x++)
      for (let y = -PAIR_REACH; y <= PAIR_REACH; y++)
        for (let z = -PAIR_REACH; z <= PAIR_REACH; z++) {
          if (!x && !y && !z) continue;
          if (every && !(x && y && z)) continue;
          const fits = [];
          cells.forEach((c, i) => {
            const j = at.get(key(c.x + x, c.y + y, c.z + z));
            if (j != null) fits.push([i, j]);
          });
          if (fits.length) vecs.push({ v: [x, y, z], fits });
        }
    const byRel = { same: [], opp: [], diff: [], obl: [] };
    vecs.forEach(A => vecs.forEach(B => {
      byRel[metaRelationOf(A.v, B.v)].push({ A, B, S: add3(A.v, B.v) });
    }));
    byRel.any = [].concat(byRel.same, byRel.opp, byRel.diff, byRel.obl);
    return (pairBook = { cells, every, byRel });
  }
  const sample = (list, n) => {
    const out = [];
    for (let i = 0; i < n && list.length; i++) out.push(list[randInt(list.length)]);
    return out;
  };
  function planFour() {
    const book = vectorBook().byRel;
    const want12 = drawKind('metaDrawn'), want34 = drawKind('metaDrawn'), wantS = drawKind('sumDrawn');
    const tries = [[want12, want34], [want12, 'any'], ['any', 'any']];
    for (const [k12, k34] of tries) {
      for (const f of sample(book[k12], 40)) {
        for (const s of sample(book[k34], 400)) {
          if (metaRelationOf(f.S, s.S) !== wantS) continue;
          tally('metaDrawn', metaRelationOf(f.A.v, f.B.v));
          tally('metaDrawn', metaRelationOf(s.A.v, s.B.v));
          tally('sumDrawn', wantS);
          return [f.A, f.B, s.A, s.B].map(V => pick(V.fits));
        }
      }
    }
    /* Nothing fits: any two pairs. */
    const f = pick(book.any), s = pick(book.any);
    return [f.A, f.B, s.A, s.B].map(V => pick(V.fits));
  }
  function pairPlan(nest) {
    if (nest || !pairsOn()) return null;
    const k = state.chain.length, role = k % 4;
    const move = () => {
      const q = state.pairQueue;
      if (role === 0 || !q || q.start !== k - role || q.cells !== state.cells)
        state.pairQueue = { start: k - role, cells: state.cells, plan: planFour() };
      const [fromIdx, cellIdx] = state.pairQueue.plan[role];
      return { fromIdx, cellIdx, levels: {} };
    };
    return { step: role + 1, move };
  }

  function sampleTrial() {
    /* Nested levels replace the lag: the plan names the partner and the lures. */
    const nest = nestOn() ? nestPlan() : null;
    const n = nest ? 1 : trialLag();
    const nb = nest ? nest.partner : backAt(n);
    const lureA = nest ? nest.lureA : backAt(n - 1);
    const lureB = nest ? nest.lureB : backAt(n + 1);
    const rel = k => cfg.streams[k] === 'relational';
    const on  = k => cfg.streams[k] && cfg.streams[k] !== 'off';
    const t = {};
    usedLure = false;
    /* One lure per trial at most, on a randomly chosen stream that can actually carry
       one. Relational feature streams sample freely and have no lure concept, so
       targeting them would silently waste the trial's lure budget. */
    const eligible = STREAM_KEYS.filter(k =>
      on(k) && (cfg.streams[k] === 'identity' || k === 'position'));
    lureTarget = (eligible.length && Math.random() < cfg.lureRate) ? pick(eligible) : null;

    /* The cube always moves.
       Standing still reads as nothing having happened — the eye has no event to
       attach the judgement to, and above lag one it is never a target either, so
       the trial asks for a comparison against a picture that did not change.

       Lag one is the whole exception: there the previous trial *is* the n-back
       item, so a position match is a repeat by definition and forbidding one would
       make the match unstateable.

       Above that the rule is unconditional, including when the n-back cell happens
       to be where the cube already stands. That trial simply is not a match —
       matches are drawn at a rate rather than owed on particular trials, and the
       first attempt at this exempted the case, which let a stationary cube back in
       on about one trial in twenty-six. */
    /* Nested: the last item shown is always the current level's last item. On
       `stay` it is the partner, so a repeat is allowed for the reason it is at
       lag one. On `in` the cube moves, so that a level's first item never looks
       like a match with the item before it. On `out` it moves too when position
       is relational — but not when it is an identity stream, where landing on
       the cell just left IS the lure (see `nestPlan`). */
    const prev = nest ? nestState().anchor : backAt(1);
    const noRepeat = nest
      ? (prev && (nest.tag === 'in' || ((nest.tag === 'out' || nest.tag === 'switch') && rel('position'))
          || (nest.tag === 'switch' && !nest.partner)) ? prev.cellIdx : null)
      : (prev && n > 1 ? prev.cellIdx : null);
    /* Open space, every axis: the new place differs on every axis from the item
       it is judged against and from the one it just left (see everyAxis). */
    const apart = everyAxis() ? [nb && nb.cellIdx, prev && prev.cellIdx] : null;
    /* Set by the meta branch when it picks the axis as well as the cell. */
    let metaMove = null;

    /* Identity mode needs forced matches (1/27 is far too rare otherwise);
       relational mode is dense by construction, so sample freely. */
    const pairs = pairPlan(nest);
    if (pairs) {
      metaMove = pairs.move();
      t.fromIdx = metaMove.fromIdx;
      t.cellIdx = metaMove.cellIdx;
      t.pairStep = pairs.step;
    } else if (cfg.meta && rel('position') && nb) {
      /* Every delta cardinal, so both first-order directions are unambiguous — and the
         target is chosen by RELATION type, not by neighbour. Sampling neighbours
         uniformly yields same 5% / opposite 28% / different 66%, because four of six
         directions leave the axis and walls block continuing straight; "always answer
         different" would then score 66%. */
      /* Nested, the move to plant is the visible jump, from the item shown last —
         or, measured by level, the step from the partner, against the partner's
         own step. Planting one and scoring the other skews the four relations:
         from the jump and scored by level, to about 2/9/20/69%; the other way
         round, about 7/7/20/67% (tools/nest-check.js). The cube still has to move on
         screen, which `noRepeat` keeps it doing. */
      const byLevel = nest && nestByLevel();
      const from = nest && !byLevel ? (nestState().anchor || nb) : nb;
      /* Under frames a return is related to the last move of the level just
         closed, which is the item shown last (nestCross, constants.js). */
      const cross = nest && nest.tag === 'out' && nestFrames();
      const refItem = cross ? nestState().anchor : nb;
      const ref = nest ? (byLevel ? refItem.levelMove : refItem.visMove) : nb.pair;
      let A = ref ? moveVectorOf(...ref) : null;
      /* And each move read in its own frame: planted against the reference as
         the planned item's frame sees it, or the four relations drawn would be
         the raw ones, not the ones asked. */
      if (A && nest && nestFrames()) A = intoFrame(A, frameOf(ref[1]), plannedFrame(nest));
      metaMove = pickMetaMove(from.cellIdx, from, A,
                              noRepeat, undefined, apart && [prev && prev.cellIdx]);
      t.cellIdx = metaMove.cellIdx;
    } else if (rel('position') && nb && lureTarget === 'position') {
      /* Relational lure: make the move from the (n−1)-back item clean and cardinal,
         so mis-counting your lag yields a confident WRONG answer rather than noise.
         Without this the lure axis would do nothing until identity streams appear. */
      /* Every axis has no cardinal step to offer. There the lure is a place apart
         on every axis from both items, whose directions from the one a lag short
         differ on some axis from the true ones, so the miscount still answers
         wrong, and confidently. */
      const C = state.cells, sgn = (i, r) => ['x', 'y', 'z'].map(k => Math.sign(C[i][k] - C[r][k])).join();
      const cand = !lureA ? []
        : apart ? C.map((c, i) => i).filter(i => i !== noRepeat &&
            apartFrom(i, apart.concat(lureA.cellIdx)) && sgn(i, lureA.cellIdx) !== sgn(i, nb.cellIdx))
        : cardinalNeighbours(lureA.cellIdx).filter(i => i !== nb.cellIdx && i !== noRepeat);
      if (cand.length) { t.cellIdx = pick(cand); usedLure = true; lureTarget = null; }
      else t.cellIdx = randCell(noRepeat, null, apart);
    } else if (nest && nb && nestFrameKind() === 'mirror' && plannedFlip(nest).some(x => x) &&
               Math.random() < NEST_FRAME_BIAS) {
      /* A frame only matters on the axes it flips. Drawn freely, a move touches a
         given axis about two times in three, so with one axis mirrored most of
         the answers would read the same either way; half the moves inside a
         mirrored frame are made to cross a flipped axis. */
      const f = plannedFlip(nest), from = state.cells[nb.cellIdx];
      const cand = state.cells.map((c, i) => i).filter(i => {
        if (i === noRepeat || (apart && !apartFrom(i, apart))) return false;
        const c = state.cells[i];
        const d = [c.x - from.x, c.y - from.y, c.z - from.z];
        return d.some((v, k) => v && f[k]);
      });
      t.cellIdx = cand.length ? pick(cand) : randCell(noRepeat, null, apart);
    } else if (rel('position') || !on('position')) {
      t.cellIdx = randCell(noRepeat, null, apart);
    } else {
      t.cellIdx = sampleIndex('position', state.cells.length, nb ? nb.cellIdx : null,
                              [lureA && lureA.cellIdx, lureB && lureB.cellIdx],
                              noRepeat, apart);
    }

    state.__lag = n; state.__cell = t.cellIdx; state.__nb = nb;
    const feature = (key, pool) => {
      if (!on(key)) return null;
      if (rel(key)) return randInt(pool.length);
      if (cfg.streams[key] === 'cross') return crossLevel(key, pool.length);
      return sampleIndex(key, pool.length, nb ? nb[key] : null,
                         [lureA && lureA[key], lureB && lureB[key]]);
    };

    /* `poolFor` rather than the raw pools: a property that is a coordinate has a
       pool of its own, and drawing a stream against the wrong length is how an
       index lands outside what gets rendered. (A coordinate's stream is off, so
       these return null for it and the block below draws it instead.) */
    t.pitch    = feature('pitch',    poolFor('pitch'));
    t.timbre   = feature('timbre',   voiceSet().voices);
    t.pan      = feature('pan',      PANS);
    t.color    = feature('color',    poolFor('color'));
    t.size     = feature('size',     poolFor('size'));
    t.quantity = feature('quantity', poolFor('quantity'));
    t.letter   = feature('letter',   LETTER_KEYS);
    t.view     = on('view') ? drawView(nest, nb, lureA, lureB) : null;

    /*
     * The coordinates, once the features have had their say.
     *
     * Written last because they are not features: a coordinate is part of *where
     * the stimulus is*, and `feature(k, …)` would have drawn it as an independent
     * stream — the one thing it must not be, since nothing is judged twice.
     */
    coordAxes().forEach(k => {
      if (!rel('position')) return;
      const pool = poolFor(k);
      if (metaMove) {
        t[k] = metaMove.levels[k] ?? (nb ? nb[k] ?? 0 : 0);
      } else if (nb) {
        /*
         * A step on this axis alongside whatever the others did, rather than
         * instead of them. The move is a vector, so every component is drawn the
         * same way and nothing is held back to keep the move on one axis.
         */
        const cap = magnitudeCap();
        const from = nb[k] ?? 0;
        const steps = [0];
        for (let m = 1; m <= cap; m++) {
          if (from - m >= 0) steps.push(-m);
          if (from + m < pool.length) steps.push(m);
        }
        t[k] = from + pick(steps);
      } else if (t[k] == null) {
        t[k] = randInt(pool.length);
      }
    });

    if (on('glyph')) {
      if (rel('glyph')) {
        /* Rank only keeps the block's one set, so rank is the only thing that moves. */
        t.glyphSet = glyphRankOnly() ? (state.glyphAxisSet || 0) : randInt(GLYPH_SET_KEYS.length);
        t.glyphIdx = randInt(5);
      } else {
        /* Glyph builds its value from two fields, so it can't use sampleIndex — it
           needs its own lure branch, or targeting it silently wastes the trial's
           lure budget. */
        const cands = [lureA, lureB].filter(x => x && x.glyphSet != null &&
          !(nb && x.glyphSet === nb.glyphSet && x.glyphIdx === nb.glyphIdx));
        if (lureTarget === 'glyph' && cands.length) {
          const L = pick(cands);
          t.glyphSet = L.glyphSet; t.glyphIdx = L.glyphIdx;
          lureTarget = null; usedLure = true;
        } else {
          const same = nb && nb.glyphSet != null && Math.random() < TARGET_RATE;
          t.glyphSet = same ? nb.glyphSet : randInt(GLYPH_SET_KEYS.length);
          t.glyphIdx = same ? nb.glyphIdx : randInt(5);
        }
      }
    } else { t.glyphSet = null; t.glyphIdx = null; }

    t.isLure = usedLure;
    /* The lag this trial was built around. tick() reads it back to pick the partner,
       so the judgement is scored against the same item the stimulus was sampled
       against — and the cue shows the player the same number. */
    t.n = n;
    /* Gate: a compare-only trial must still be judged, but never joins the chain.
       Never close the gate before there is a chain to protect — measured at the
       DEEPEST lag in play, since eating an item the top of the range still needs would
       strand those trials. */
    t.gate = (!nest && cfg.gate > 0 && state.chain.length > maxLag() && Math.random() < cfg.gate)
      ? 'compare' : 'update';
    if (nest) nestCommit(nest, t);
    return t;
  }
  /**
   * The move as a vector — every axis it happened on, not the one it happened on.
   *
   * A move on several axes at once was previously nameless: `cardinalOf` returns
   * null unless exactly one component is non-zero, and the meta relation was
   * built on that, so "orthogonal" could only ever mean "a different axis". With
   * a vector it means what it says — a zero dot product — and there are far more
   * ways to satisfy it, which is the whole reason to allow composite moves.
   */
  function moveVectorOf(a, b) {
    const ca = state.cells[a.cellIdx], cb = state.cells[b.cellIdx];
    const d = [cb.x - ca.x, cb.y - ca.y, cb.z - ca.z];
    /* One component per coordinate axis, in the order they were chosen — the same
       order `CARDINAL_IDS` names them in, or a move would be reported as a step on
       somebody else's property. */
    coordAxes().forEach(k => d.push((b[k] ?? 0) - (a[k] ?? 0)));
    return d;
  }

  const dot = (A, B) => A.reduce((s, v, i) => s + v * (B[i] || 0), 0);
  const norm = A => Math.sqrt(dot(A, A));

  /**
   * How one move stands to another: parallel, antiparallel, orthogonal, or
   * oblique — none of the three.
   *
   * Oblique is a relation, not a gap. Single-axis moves never produced one — two
   * axis-aligned vectors are always parallel, antiparallel or perpendicular — so
   * for as long as a move was one axis the three answers were exhaustive.
   * Composite moves break that: (1,0,0) and (1,1,0) sit at 45°, which is a
   * perfectly definite thing for two moves to do and was being thrown away.
   *
   * It is returned as `'obl'` rather than suppressed, and answered by pressing
   * nothing. That is the point of it: the selection pressure on this mode was
   * always "only draw what a button can say", which quietly restricted the space
   * to the special cases. A relation with no button widens the space at no
   * response cost — and it is the one answer the deck cannot prompt you toward,
   * so it has to be derived rather than recognised.
   *
   * `null` now means only that there is no relation to state at all: a missing
   * move, or one that went nowhere.
   */
  function metaRelationOf(A, B) {
    if (!A || !B) return null;
    const na = norm(A), nb = norm(B);
    if (!na || !nb) return null;

    const d = dot(A, B);
    if (d === 0) return 'diff';

    /* Cosine rather than a component test, because either vector may be composite. */
    const cos = d / (na * nb);
    if (cos > 1 - 1e-9) return 'same';
    if (cos < -1 + 1e-9) return 'opp';
    return 'obl';
  }

  return {
    randInt, pick, randExcept, sampleIndex, backAt, maxLag, trialLag,
    cardinalNeighbours, pickMetaMove, pickMetaType, sampleTrial,
    pairPlan, nestPlan, nestCommit, NEST_RUN, NEST_STAY, NEST_SWITCH, NEST_SWITCH_OPEN, NEST_FRAME_BIAS, TURN_M,
    moveVectorOf, metaRelationOf,
  };
}

if (typeof module !== 'undefined' && module.exports) module.exports = createSampler;
