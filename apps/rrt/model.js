/* ============================================================
   RUNNING ORDER — the model, the glyphs, the controller, the score
   ============================================================

   Everything here is pure, so node can test it without a browser; index.html
   only draws what this decides.

   THE TASK. A board of `s` slots on each of `d` axes (height, then width,
   then depth, then size) holds `s` symbols, one per slot on every axis. An
   episode opens by showing the whole board. Every beat after that shows one
   new symbol placed some number of steps from one symbol you hold — above or
   below it, left or right of it, and so on, one count per axis. The new
   symbol takes that slot, the symbol that was in it leaves, and nothing else
   moves. You answer the new symbol's rank on one axis.

   It used to be an insertion: the new symbol slotted in next to the
   reference, everything past it shifted a rank, and then the oldest left and
   everything closed up again. That moved symbols the card never mentioned,
   which made the bookkeeping the hard part rather than the relations. Fixed
   slots keep what mattered:

   - No card contains its answer. The rank is the reference's rank plus the
     steps on the card, and where the reference is depends on the cards before.
   - What leaves is decided by the card, not by age. Leaving by age in a board
     where nothing moves would put the new symbols into the slots in the same
     order every lap, and the answers would be a rhythm to learn instead of a
     board to hold.
   - The symbols are generated, not drawn from a set, so no symbol ever comes to
     mean anything. A task whose stimuli keep a fixed meaning automatises, and a
     task that has automatised has stopped loading what it was chosen to load.

   What goes on the cards is nonetheless a choice — see "Stimulus sets" below.
   Generated marks are the default and the honest one; a fixed pool of named
   animals encodes in a word, which spends the beat on the order instead of on
   the symbol, at the cost of the paragraph above. The model never looks inside
   a stimulus, so it does not care which.
*/

(function (root) {
  "use strict";

  /* ------------------------------------------------------------------ *
   * Glyphs                                                              *
   * ------------------------------------------------------------------ */

  /* Strokes on a 3×3 lattice of points, numbered row by row. A stroke joins two
     neighbouring points, diagonals included — twenty possible strokes. */
  var SEGMENTS = [];
  (function () {
    for (var a = 0; a < 9; a++) {
      for (var b = a + 1; b < 9; b++) {
        var dx = Math.abs(a % 3 - b % 3), dy = Math.abs(((a / 3) | 0) - ((b / 3) | 0));
        if (Math.max(dx, dy) === 1) SEGMENTS.push([a, b]);
      }
    }
  })();

  var SEG_INDEX = {};
  SEGMENTS.forEach(function (s, i) { SEG_INDEX[s[0] + "-" + s[1]] = i; });

  /* The eight ways to turn or mirror the lattice. Two symbols that are the same
     shape turned over are the same symbol to a reader in a hurry — and in a
     task about where things are, a mirrored twin is the worst confusion there
     is — so distance is measured up to these. */
  var SYMMETRIES = [
    function (x, y) { return [x, y]; },
    function (x, y) { return [2 - x, y]; },
    function (x, y) { return [x, 2 - y]; },
    function (x, y) { return [2 - x, 2 - y]; },
    function (x, y) { return [y, x]; },
    function (x, y) { return [2 - y, x]; },
    function (x, y) { return [y, 2 - x]; },
    function (x, y) { return [2 - y, 2 - x]; },
  ];

  function transform(glyph, f) {
    return glyph.map(function (si) {
      var s = SEGMENTS[si];
      var p = f(s[0] % 3, (s[0] / 3) | 0), q = f(s[1] % 3, (s[1] / 3) | 0);
      var a = p[1] * 3 + p[0], b = q[1] * 3 + q[0];
      return SEG_INDEX[Math.min(a, b) + "-" + Math.max(a, b)];
    }).sort(function (x, y) { return x - y; });
  }

  function symDiff(a, b) {
    var n = 0, i = 0, j = 0;
    while (i < a.length || j < b.length) {
      if (j >= b.length || (i < a.length && a[i] < b[j])) { n++; i++; }
      else if (i >= a.length || b[j] < a[i]) { n++; j++; }
      else { i++; j++; }
    }
    return n;
  }

  /** Strokes that differ between two glyphs, at the most flattering turn. */
  function glyphDistance(a, b) {
    var best = Infinity;
    for (var i = 0; i < SYMMETRIES.length; i++) {
      best = Math.min(best, symDiff(transform(a, SYMMETRIES[i]), b));
    }
    return best;
  }

  /* One connected figure of three or four strokes that spans the lattice both
     ways — a mark, not a tick. */
  function makeGlyph(rnd) {
    for (var tries = 0; tries < 100; tries++) {
      var want = 3 + Math.floor(rnd() * 2);
      var set = [Math.floor(rnd() * SEGMENTS.length)];
      var points = {};
      SEGMENTS[set[0]].forEach(function (p) { points[p] = true; });
      while (set.length < want) {
        var touching = [];
        for (var i = 0; i < SEGMENTS.length; i++) {
          if (set.indexOf(i) >= 0) continue;
          if (points[SEGMENTS[i][0]] || points[SEGMENTS[i][1]]) touching.push(i);
        }
        var add = touching[Math.floor(rnd() * touching.length)];
        set.push(add);
        points[SEGMENTS[add][0]] = points[SEGMENTS[add][1]] = true;
      }
      var xs = {}, ys = {};
      Object.keys(points).forEach(function (p) { xs[p % 3] = 1; ys[(p / 3) | 0] = 1; });
      if (Object.keys(xs).length === 3 || Object.keys(ys).length === 3) {
        if (Object.keys(xs).length >= 2 && Object.keys(ys).length >= 2) {
          return set.sort(function (x, y) { return x - y; });
        }
      }
    }
    return [0, 2, 9];
  }

  /**
   * A glyph at least two strokes away from everything in `avoid`, under every
   * turn and mirror. `avoid` is what the player is holding plus what just left:
   * a symbol that has only just gone is still in the head.
   */
  function newGlyph(avoid, rnd) {
    rnd = rnd || Math.random;
    var g;
    for (var tries = 0; tries < 300; tries++) {
      g = makeGlyph(rnd);
      var ok = true;
      for (var i = 0; i < avoid.length && ok; i++) {
        if (glyphDistance(g, avoid[i]) < 2) ok = false;
      }
      if (ok) return g;
    }
    return g;
  }

  /** SVG path data in lattice units (0–2 on both axes). */
  function glyphPath(glyph) {
    return glyph.map(function (si) {
      var s = SEGMENTS[si];
      return "M" + (s[0] % 3) + " " + ((s[0] / 3) | 0) + "L" + (s[1] % 3) + " " + ((s[1] / 3) | 0);
    }).join("");
  }

  /* ------------------------------------------------------------------ *
   * Stimulus sets                                                       *
   * ------------------------------------------------------------------ */

  /* What goes on the cards, and it is a real trade rather than a skin.

     GENERATED MARKS are the default and the reason the task was built this way:
     a mark that never repeats cannot come to mean anything, so nothing about it
     can be learned instead of the order, and encoding it costs what it costs.

     ANIMALS are the other end. A picture with a name is encoded in one word, so
     almost none of the beat is spent taking the symbol in and almost all of it
     is spent on the order — which is the point, and which is also why it is
     easier. The pool is fixed and small, so the stimuli DO recur, and a fixed
     set is exactly the consistent mapping that automatises: what it measures
     drifts away from relational load and toward how good a verbal chain you can
     build. Sessions are recorded with the set they used, because bits per
     second is not comparable across the two.

     A set is one function: the next stimulus, given what must not be confused
     with it (what is held, plus what has only just left — a symbol that has
     only just gone is still in the head). A generated mark is an array of
     stroke indices; an animal is `{name, path}`, a silhouette drawn on the
     same kind of grid and coloured the same way; a picture is
     `{name, image}`, a photograph. Nothing in the model looks inside any of them. The
     animal drawings live in animals.js, with their credit. */
  var ANIMALS = (typeof module !== "undefined" && module.exports)
    ? require("./animals.js")
    : (root.RunningOrderAnimals || []);

  /** An animal that is not one of `avoid`, uniformly among those that are left. */
  function newAnimal(avoid, rnd) { return fromPool(ANIMALS, avoid, rnd); }

  /* PICTURES go one step further than the animals: real photographs, in
     colour, of things from all over the house and the garden, each with a
     name that can be said aloud. They come from Wikimedia Commons under
     licences that allow it — tools/fetch-pictures.mjs fetches them, and
     pictures/pictures.js lists each with its author and licence. The files
     are part of the site, so the APK has them offline like everything else. */
  var PICTURES = (typeof module !== "undefined" && module.exports)
    ? (function () { try { return require("./pictures/pictures.js"); } catch (e) { return []; } })()
    : (root.RunningOrderPictures || []);

  /** One of `pool` whose name is not in `avoid`, uniformly among the rest. */
  function fromPool(pool, avoid, rnd) {
    rnd = rnd || Math.random;
    var taken = {};
    (avoid || []).forEach(function (a) { if (a && a.name) taken[a.name] = true; });
    var free = pool.filter(function (a) { return !taken[a.name]; });
    var from = free.length ? free : pool;
    return from[Math.floor(rnd() * from.length)];
  }

  function newPicture(avoid, rnd) { return fromPool(PICTURES, avoid, rnd); }

  var SETS = {
    glyphs: { id: "glyphs", label: "Generated marks", next: newGlyph },
    animals: { id: "animals", label: "Animals", next: newAnimal, named: true },
    pictures: { id: "pictures", label: "Pictures", next: newPicture, named: true },
  };

  /** The named set, or the generated marks for anything unrecognised — and for
      the animals when their drawings did not load, which beats a blank card. */
  function stimulusSet(id) {
    var set = SETS[id];
    if (!set || (set === SETS.animals && !ANIMALS.length)
        || (set === SETS.pictures && !PICTURES.length)) return SETS.glyphs;
    return set;
  }

  /* ------------------------------------------------------------------ *
   * The model                                                           *
   * ------------------------------------------------------------------ */

  /*
   * Axis 0 is height, 1 is longitude, 2 is latitude, 3 is size. Rank 0 is top,
   * left, back, biggest — the end a reader meets first. A direction of -1 means
   * "toward rank 0".
   *
   * The first three are one box: height up the page, longitude across it,
   * latitude into it. Longitude comes before latitude so that two dimensions is
   * still a flat plane — height and across — and the third is what turns the
   * plane into a box, rather than 2D being a page seen edge-on.
   *
   * Size is last and deliberately outside the box. It is the one axis that is a
   * property of the symbol rather than a place, so it cannot be drawn as one
   * more direction; and once it is an axis of its own, nothing else may use
   * scale — which is why depth is carried by offset and the drawn frame alone.
   */
  var AXES = [
    { id: "height", before: "above", after: "below" },
    { id: "longitude", before: "left of", after: "right of" },
    { id: "latitude", before: "behind", after: "in front of" },
    { id: "size", before: "bigger than", after: "smaller than" },
  ];

  /* `memory` is the forgetting horizon: a symbol is forgotten once that many
     newer symbols have been placed, and 0 (or nothing) means never. */
  function createModel(d, s, memory) {
    return { d: d, s: s, items: [], clock: 0, nextId: 1, memory: memory || 0 };
  }

  /**
   * The symbols a card or a conclusion may use.
   *
   * Without a horizon a symbol stays usable for as long as nobody lands on its
   * slot, and on a board of five that is twenty cards about one time in a
   * hundred — long after anyone could say where it was put. With one, a symbol
   * is forgotten once `memory` newer symbols have arrived: it is never again
   * the reference of a card or one side of a conclusion. In one dimension it
   * keeps its slot until a card lands there and replaces it; in two and up it
   * leaves the board (see `apply`). Forgetting it is then the
   * right move rather than a lapse.
   *
   * The opening board is one moment, so its symbols age together.
   */
  function remembered(model) {
    if (!model.memory) return model.items;
    return model.items.filter(function (it) { return model.clock - it.born < model.memory; });
  }

  /* A random order of 0..n-1. */
  function shuffled(n, rnd) {
    var out = [];
    for (var i = 0; i < n; i++) out.push(i);
    for (var j = n - 1; j > 0; j--) {
      var k = Math.floor(rnd() * (j + 1)), t = out[j];
      out[j] = out[k]; out[k] = t;
    }
    return out;
  }

  /**
   * The board an episode opens with: `s` symbols, one in every slot on every
   * axis, shown all at once to be learnt before the first card. From here on
   * the board is always full and a slot is a slot — nothing ever renumbers.
   */
  function fill(model, stims, rnd) {
    rnd = rnd || Math.random;
    var perms = [];
    for (var a = 0; a < model.d; a++) perms.push(shuffled(model.s, rnd));
    model.items = [];
    var born = ++model.clock;
    for (var i = 0; i < model.s; i++) {
      var ranks = [];
      for (var b = 0; b < model.d; b++) ranks.push(perms[b][i]);
      model.items.push({ id: model.nextId++, glyph: stims[i], ranks: ranks, born: born });
    }
    return model.items;
  }

  /**
   * The next card: the slot the new symbol lands in (the symbol there now is
   * the one it replaces), the held symbol it is placed against, how many steps
   * away that slot is on every axis, and which axis is asked about.
   *
   * The slot is picked first and uniformly, so the answers come out even over
   * the ranks and pressing one key forever scores exactly chance. The
   * reference is any other symbol, except one exactly the whole board away on
   * the asked axis: "all the way up" would say the answer without needing to
   * know where anything is.
   *
   * With a horizon set (see `remembered`), the reference is always a
   * remembered symbol, and the new one lands on a forgotten symbol's slot,
   * uniformly among them. Landing anywhere meant evicting a symbol still being
   * held a third to a half of the time, so the two or three you were holding
   * kept knocking each other out of the same slots. Now a held symbol leaves
   * only by ageing out, and the forgotten slots are the free ones.
   *
   * But never fewer than two slots to choose from: with one free slot the
   * answer is wherever the forgotten symbol was, and the card is not needed.
   * Short of two, the oldest held symbols — the next to be forgotten anyway —
   * make up the number, so the most a player can know without the card is
   * about a coin flip (a little more on a board of three, where the full-width
   * rule can rule a candidate out). While nothing is forgotten — the opening
   * board — that is the whole board, as with no horizon.
   *
   * In two dimensions and up a board of `s` per axis has `s^d` cells and only a
   * handful are ever filled, so landing on a forgotten symbol's own cell kept
   * every new symbol in the cells the opening board happened to use, and the
   * symbols seemed to do nothing but replace one another. With a horizon there
   * the new symbol lands on any cell no held symbol is in, uniformly among
   * them: the forgotten symbols simply go (see `apply`), and nothing has to be
   * evicted to make room. The target is then a bare cell, `{ranks}`, rather
   * than a symbol. Should the open cells all share one rank on the asked axis,
   * the oldest held symbols make up the numbers as above.
   */
  function planCard(model, rnd) {
    rnd = rnd || Math.random;
    var pick = function (arr) { return arr[Math.floor(rnd() * arr.length)]; };
    var axis = model.d > 1 ? Math.floor(rnd() * model.d) : 0;
    var pool = remembered(model);
    var refsFor = function (target) {
      return pool.filter(function (it) {
        return it !== target && Math.abs(target.ranks[axis] - it.ranks[axis]) < model.s - 1;
      });
    };
    var usable = function (it) { return refsFor(it).length > 0; };
    if (!model.memory) return finish(pick(model.items.filter(usable)));
    if (model.d > 1) return finish(pick(openCells(model, pool, axis, usable, rnd)));
    var targets = model.items.filter(function (it) { return pool.indexOf(it) < 0 && usable(it); });
    if (targets.length < 2) {
      /* Oldest first; symbols born together are shuffled so none is favoured. */
      var held = pool.filter(usable);
      var order = shuffled(held.length, rnd).map(function (i) { return held[i]; })
        .sort(function (x, y) { return x.born - y.born; });
      var oldest = order.length ? order[0].born : 0;
      for (var h = 0; h < order.length && targets.length < 2; h++) targets.push(order[h]);
      /* The opening board ages as one: if the oldest held are all one cohort,
         every one of them is a candidate, not just the first two shuffled. */
      if (order.length && order[order.length - 1].born === oldest) targets = model.items.filter(usable);
    }
    return finish(pick(targets));

    function finish(target) {
      var ref = pick(refsFor(target));
      var dist = [];
      for (var a = 0; a < model.d; a++) dist.push(target.ranks[a] - ref.ranks[a]);
      return { ref: ref, target: target, dist: dist, axis: axis };
    }
  }

  /* Every cell of the board as ranks, first axis slowest. */
  function cells(d, s) {
    var out = [[]];
    for (var a = 0; a < d; a++) {
      var next = [];
      out.forEach(function (c) { for (var r = 0; r < s; r++) next.push(c.concat([r])); });
      out = next;
    }
    return out;
  }

  /**
   * Where a new symbol may land on a board of two or more dimensions with a
   * horizon: every cell no held symbol is in and that has a usable reference.
   * A forgotten symbol still on the board is the target in its own cell, so it
   * is the one that leaves; an empty cell is a bare `{ranks}`.
   *
   * At least two ranks on the asked axis among them, or the answer would be
   * known without the card; short of that the oldest held symbols, the next
   * to be forgotten anyway, are added oldest first (a cohort in shuffled
   * order) until there are.
   */
  function openCells(model, pool, axis, usable, rnd) {
    var key = function (r) { return r.join(","); };
    var at = {};
    model.items.forEach(function (it) { at[key(it.ranks)] = it; });
    var out = [];
    cells(model.d, model.s).forEach(function (ranks) {
      var it = at[key(ranks)];
      if (it && pool.indexOf(it) >= 0) return;
      var target = it || { ranks: ranks };
      if (usable(target)) out.push(target);
    });
    var spread = function () {
      for (var i = 1; i < out.length; i++) if (out[i].ranks[axis] !== out[0].ranks[axis]) return true;
      return false;
    };
    if (!spread()) {
      var held = pool.filter(usable);
      var order = shuffled(held.length, rnd).map(function (i) { return held[i]; })
        .sort(function (x, y) { return x.born - y.born; });
      for (var h = 0; h < order.length && !spread(); h++) out.push(order[h]);
    }
    return out;
  }

  /**
   * A relation probe: is the step from one held symbol to another this one?
   *
   * The other kind of conclusion — a claim about a single relation rather than
   * about two of them. It asks the same thing an analogy asks of a pair, minus
   * the second pair to compare it against, so it is the shallower of the two
   * and the one worth mixing in rather than replacing with.
   *
   * The claimed step is drawn, never written: its size is a count of pips and
   * its sign is which way the arrow points, so nothing here has to be read as
   * a word.
   *
   * A false claim is off by a real step in the same space — never by a
   * direction the axis does not have, and never by zero, which would be two
   * symbols in one slot and is not a claim the board can make.
   */
  function planRelation(model, rnd) {
    rnd = rnd || Math.random;
    var items = remembered(model);
    if (items.length < 2) return null;
    var axis = model.d > 1 ? Math.floor(rnd() * model.d) : 0;
    /* Two symbols on one rank of the axis — which a board of two or more
       dimensions with a horizon allows — are no step apart, and a claim of
       none is never made, so such a pair would give a true claim away. Drawn
       again until the pair is a real step apart; a board where every symbol
       is in one row has nothing to ask. */
    var spread = items.some(function (it) { return it.ranks[axis] !== items[0].ranks[axis]; });
    if (!spread) return null;
    var a, b, real;
    do {
      var i = Math.floor(rnd() * items.length);
      var j = Math.floor(rnd() * (items.length - 1));
      if (j >= i) j++;
      a = items[i]; b = items[j];
      real = b.ranks[axis] - a.ranks[axis];
    } while (real === 0);
    var truth = rnd() < 0.5;
    var claim = real;
    if (!truth) {
      /* Every other step this board could state, so a wrong claim is always a
         step some pair really is apart. */
      var others = [];
      for (var v = -(model.s - 1); v <= model.s - 1; v++) {
        if (v !== 0 && v !== real) others.push(v);
      }
      if (!others.length) return null;
      claim = others[Math.floor(rnd() * others.length)];
    }
    return { kind: "relation", axis: axis, truth: truth,
             pair: [a, b], claim: claim };
  }

  /**
   * An analogy probe: is the step from one held symbol to another the same as
   * the step from a third to a fourth, on one axis?
   *
   * A probe, not a card — nothing is placed and the board does not change. It
   * asks whether the board is held rather than adding to it, so it is the one
   * beat that is pure retrieval, and the only one whose answer is a claim
   * rather than a position.
   *
   * All four symbols are distinct, which is why it needs a board of four: on
   * three, the only two pairs with the same step share a symbol, and "A is to B
   * as B is to C" is a chain rather than an analogy. Below that the caller
   * deals an ordinary card instead.
   *
   * Half the probes are true, drawn as the claim BEFORE the pairs that state
   * it, so neither answer is the one to press when unsure.
   */
  function planAnalogy(model, rnd) {
    rnd = rnd || Math.random;
    var items = remembered(model);
    if (items.length < 4) return null;
    var axis = model.d > 1 ? Math.floor(rnd() * model.d) : 0;
    var step = function (p) { return p[1].ranks[axis] - p[0].ranks[axis]; };
    var pairs = [];
    for (var i = 0; i < items.length; i++) {
      for (var j = 0; j < items.length; j++) if (i !== j) pairs.push([items[i], items[j]]);
    }
    var truth = rnd() < 0.5;
    /* Shuffled, or a first pair with no mate would bias the draw toward
       whichever pairs happen to come first in item order. */
    var order = shuffled(pairs.length, rnd);
    for (var n = 0; n < order.length; n++) {
      var a = pairs[order[n]];
      var mates = pairs.filter(function (b) {
        return b[0] !== a[0] && b[0] !== a[1] && b[1] !== a[0] && b[1] !== a[1]
            && (step(b) === step(a)) === truth;
      });
      if (mates.length) {
        return { kind: "analogy", axis: axis, truth: truth,
                 pair: a, mate: mates[Math.floor(rnd() * mates.length)] };
      }
    }
    return null;
  }

  /**
   * The card's symbol takes the target's slot; the target leaves. Nothing
   * else moves.
   *
   * On a board of two or more dimensions with a horizon the target may be an
   * empty cell, and then nothing is displaced. There the forgotten symbols
   * leave the board as they are forgotten — no card will land on them, and a
   * board that kept them would fill every cell. `removed` is the symbol that
   * was in the cell, or null; `gone` is everything that left this beat.
   */
  function apply(model, plan, glyph) {
    var i = model.items.indexOf(plan.target);
    var gone = i >= 0 ? model.items.splice(i, 1) : [];
    var x = { id: model.nextId++, glyph: glyph, ranks: plan.target.ranks.slice(), born: ++model.clock };
    model.items.push(x);
    if (model.memory && model.d > 1) {
      var kept = remembered(model);
      model.items.forEach(function (it) { if (kept.indexOf(it) < 0) gone.push(it); });
      model.items = kept;
    }
    return { item: x, removed: i >= 0 ? plan.target : null, gone: gone, answer: x.ranks[plan.axis] + 1 };
  }

  /* ------------------------------------------------------------------ *
   * Levels and the controller                                           *
   * ------------------------------------------------------------------ */

  /* Span first, then a dimension, and adding a dimension drops the span back:
     1D·7 holds 2.81 bits, 2D·3 holds 3.17. */
  var SIZES = { 1: [3, 4, 5, 6, 7], 2: [3, 4, 5], 3: [3, 4, 5], 4: [3, 4, 5] };

  /*
   * Ordered by what is carried, d·log2(s) bits — sorted rather than assumed.
   *
   * Nesting the loops happened to produce that order for three dimensions and
   * stops doing so at four: 4D·3 carries 6.34 bits and 3D·5 carries 6.97, so a
   * fourth dimension does not simply go on the end. Sorting states the rule the
   * comment always claimed, and leaves the first eleven rungs in exactly the
   * order they were in.
   */
  function ladder(maxD, minD) {
    var out = [];
    var top = Math.max(1, Math.min(4, maxD || 4));
    /* A floor as well as a ceiling. Picking a dimension used only to say which
       levels were ALLOWED, so "3D" still started at 1D·3 and climbed through
       everything below it — which is not what picking 3D looks like it means.
       With the floor equal to the ceiling the ladder is that dimension's spans
       and nothing else, and the span is what adapts. */
    for (var d = Math.max(1, Math.min(top, minD || 1)); d <= top; d++) {
      SIZES[d].forEach(function (s) { out.push({ d: d, s: s }); });
    }
    return out.sort(function (a, b) {
      return carriedBits(a.d, a.s) - carriedBits(b.d, b.s);
    });
  }

  function levelIndex(levels, level) {
    for (var i = 0; i < levels.length; i++) {
      if (levels[i].d === level.d && levels[i].s === level.s) return i;
    }
    /* A saved level the current dimension cap no longer allows: the highest
       one it does. */
    return level && level.d > levels[levels.length - 1].d ? levels.length - 1 : 0;
  }

  function carriedBits(d, k) { return k > 1 ? d * Math.log(k) / Math.LN2 : 0; }

  /** Accuracy with guessing taken out: 0 is chance, 1 is perfect. */
  function correctedAccuracy(oks, k) {
    if (!oks.length || k < 2) return 0;
    var p = oks.filter(Boolean).length / oks.length;
    return (p - 1 / k) / (1 - 1 / k);
  }

  /**
   * Keeps the task at the edge on two fronts. The interval moves on every
   * answer, in that answer's direction, and settles where the share right is
   * the target (see `update`).
   *
   * When speed has nowhere left to go — at the floor and still above target,
   * or at the ceiling and still below — the level moves instead, the interval
   * relaxes to its start, and nothing moves again until a fresh window has been
   * filled at the new level.
   */
  function createController(opts) {
    var levels = ladder(opts.maxD);
    return {
      levels: levels,
      level: levelIndex(levels, opts.level || levels[0]),
      interval: opts.start,
      start: opts.start,
      floor: opts.floor,
      ceil: Math.max(opts.floor, opts.ceil),
      target: opts.target,
      adaptLevel: opts.adaptLevel !== false,
      window: [],
      win: opts.window || 20,
    };
  }

  /* How much faster a right answer makes the pace, as a share of the interval:
     a perfect run speeds up 2% a card, as it always has. */
  var STEP = 0.02;

  /**
   * One scored trial at full size. Returns "up", "down" or null.
   *
   * The pace moves on THIS answer, in its direction: right is faster, wrong is
   * slower. The two steps are weighted so the pace settles where the share
   * right is the target (Kaernbach's weighted up-down): at a share p right,
   * p · faster = (1 − p) · slower. The target is stated above chance, so on a
   * board of three it is 87% right and on seven 83%, and a wrong answer slows
   * by 14% and 10% against 2% for a right one.
   *
   * The steps are powers of one factor rather than shares added and taken
   * away, because the interval moves in proportion: 2% off and 13% on do not
   * cancel in proportion, and the pace settled a point under target.
   *
   * It used to follow the last twenty answers' accuracy instead, which lagged
   * by up to twenty answers and moved against the one just given: after a bad
   * patch, ten right in a row went on slowing it for seven of them, which
   * players reported as the pace settling at 4 s whatever they did.
   */
  function update(c, ok) {
    var lvl = c.levels[c.level];
    c.window.push(!!ok);
    if (c.window.length > c.win) c.window.shift();

    var right = 1 / lvl.s + c.target * (1 - 1 / lvl.s);
    var factor = Math.pow(1 - STEP, ok ? 1 : -right / (1 - right));
    c.interval = Math.round(Math.max(c.floor, Math.min(c.ceil, c.interval * factor)));

    /* The level waits for a full window: one answer is enough to move the
       pace, not to change the rules. */
    if (!c.adaptLevel || c.window.length < c.win) return null;
    var acc = correctedAccuracy(c.window, lvl.s);
    var move = null;
    if (c.interval <= c.floor && acc >= c.target && c.level < c.levels.length - 1) move = "up";
    else if (c.interval >= c.ceil && acc < c.target && c.level > 0) move = "down";
    if (move) {
      c.level += move === "up" ? 1 : -1;
      c.interval = c.start;
      c.window = [];
    }
    return move;
  }

  /* ------------------------------------------------------------------ *
   * The score                                                           *
   * ------------------------------------------------------------------ */

  /* Credit for one trial: 1 if right, and the classical guessing correction if
     wrong — a wrong answer is evidence of a guess, and k−1 wrong guesses come
     with every right one. A miss is not a guess and costs nothing but the
     time it took. */
  function credit(t) {
    if (t.ok) return 1;
    return t.given == null ? 0 : -1 / (t.k - 1);
  }

  /**
   * Relational throughput in bits per second: what was carried, discounted
   * for guessing, over the time it took. It rises with speed, with size and
   * with dimensions alike, which is what lets one number follow a player up a
   * ladder whose levels are otherwise incomparable.
   */
  function throughput(trials) {
    var bits = 0, secs = 0;
    trials.forEach(function (t) {
      if (t.k < 2) return;
      /* `t.bits` where the trial carried something other than its answer's
         width — an analogy probe is answered from two options and holds the
         whole board. Records from before probes existed have no `bits` and are
         read the way they always were. */
      bits += credit(t) * (t.bits != null ? t.bits : carriedBits(t.d, t.k));
      secs += t.interval / 1000;
    });
    return secs > 0 ? Math.max(0, bits / secs) : 0;
  }

  /** The best stretch of `span` consecutive trials. */
  function peakThroughput(trials, span) {
    span = span || 20;
    var scored = trials.filter(function (t) { return t.k >= 2; });
    if (scored.length < span) return throughput(scored);
    var best = 0;
    for (var i = 0; i + span <= scored.length; i++) {
      best = Math.max(best, throughput(scored.slice(i, i + span)));
    }
    return best;
  }

  var api = {
    SEGMENTS: SEGMENTS, AXES: AXES, SIZES: SIZES, ANIMALS: ANIMALS, PICTURES: PICTURES, SETS: SETS,
    makeGlyph: makeGlyph, newGlyph: newGlyph, glyphDistance: glyphDistance, glyphPath: glyphPath,
    newAnimal: newAnimal, newPicture: newPicture, stimulusSet: stimulusSet,
    createModel: createModel, remembered: remembered, fill: fill, planCard: planCard, apply: apply,
    planAnalogy: planAnalogy, planRelation: planRelation,
    ladder: ladder, levelIndex: levelIndex, carriedBits: carriedBits,
    correctedAccuracy: correctedAccuracy, createController: createController, update: update,
    credit: credit, throughput: throughput, peakThroughput: peakThroughput,
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.RunningOrder = api;
})(this);
