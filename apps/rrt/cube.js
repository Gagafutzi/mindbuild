/*
 * Running Order in three dimensions: the board as a glass cube in true
 * perspective, after Relational N-back's, and every symbol a small solid cube
 * carrying its image on all six faces.
 *
 * It replaces an oblique drawing: a wire box sheared up and to the right, flat
 * symbols standing in it on drop lines over floor shadows. That had no
 * perspective at all, so a symbol at the back was drawn the size of one at the
 * front, and depth was read off the shear and the shadows — which is to say
 * decoded rather than seen. Here the browser projects a real box: what is
 * further away is smaller and higher, the lattice converges, and nearer lines
 * are brighter than far ones.
 *
 * Unlike RNB's cube there are no direction markers on the box. Running Order
 * asks for ranks, not compass moves, and the rank numbers sit on the edges.
 *
 * The geometry (where a cell is, how the camera turns, what lands where on the
 * screen) is plain functions, tested under node in test/run.js; `render` is the
 * only part that touches the page.
 */
(function (root) {
  "use strict";

  /* The camera: pitched down and turned left, so the top, the front and the
     left side of the box show and its back runs up and to the right. Rank 1 on
     depth is the back, as the axis cue says. */
  var VIEW = { pitch: -22, yaw: -30 };
  /* Perspective distance as a multiple of the box's longest side. RNB uses 3.2;
     closer than that here, so that depth is seen in the sizes and not only in
     the lattice. Too close and the front of a five-deep box balloons. */
  var PERSPECTIVE = 2.3;
  /* A symbol cube's edge as a share of its cell: room between it and the walls
     so it reads as standing in the cell, not filling it. */
  var SYMBOL = 0.66;
  /* Symbols this far apart on the screen, in cells, do not overlap (boardView). */
  var APART = 0.9;

  var rad = function (deg) { return deg * Math.PI / 180; };

  /** Cell `at` = [longitude, height, depth] of a box `dims` cells across, as a
      point in cell units with the box centred on the origin. x right, y down,
      z toward the viewer — so index 0 is left, top and back. */
  function centre(at, dims) {
    return [at[0] - (dims[0] - 1) / 2, at[1] - (dims[1] - 1) / 2, at[2] - (dims[2] - 1) / 2];
  }

  /** A point turned as CSS turns it under `rotateX(pitch) rotateY(yaw)`. */
  function rotate(p, view) {
    var b = rad(view.yaw), a = rad(view.pitch);
    var x = p[0] * Math.cos(b) + p[2] * Math.sin(b);
    var z = -p[0] * Math.sin(b) + p[2] * Math.cos(b);
    var y = p[1];
    return [x, y * Math.cos(a) - z * Math.sin(a), y * Math.sin(a) + z * Math.cos(a)];
  }

  /** Where a point lands on the screen, and how much it is scaled there, under
      a perspective `dist` away (CSS: nearer than the screen plane is bigger). */
  function project(p, view, dist) {
    var r = rotate(p, view), k = dist / (dist - r[2]);
    return [r[0] * k, r[1] * k, k];
  }

  /**
   * One card as a box: along every axis one cell more than the steps between
   * the two symbols, the reference in one corner and the new symbol in the
   * opposite one, so counting cells is reading the distance. Negative steps
   * are toward rank 1 — up, left, back — and put the new symbol on that side.
   * `dist` is the card's [height, longitude, depth, …] as the model gives it.
   */
  function cardCells(dist) {
    var n = function (a) { return Math.abs(dist[a] || 0) + 1; };
    var ends = function (a) { return (dist[a] || 0) < 0 ? [0, n(a) - 1] : [n(a) - 1, 0]; };
    return {
      dims: [n(1), n(0), n(2)],
      now: [ends(1)[0], ends(0)[0], ends(2)[0]],
      ref: [ends(1)[1], ends(0)[1], ends(2)[1]],
    };
  }

  /**
   * The view for a board: the one, near the usual camera, that keeps the
   * symbols furthest apart on the screen. A cube in perspective can put a
   * symbol at the front exactly over one at the back, and the board is the
   * screen whose whole job is to be read, so the angle is searched for rather
   * than fixed (RNB solves its lattice the same way). The search stays within
   * a few degrees of the usual view, so the box never looks like another box.
   */
  function boardView(cells, dims) {
    var span = Math.max(dims[0], dims[1], dims[2]), dist = PERSPECTIVE * span;
    var pts = cells.map(function (c) { return centre(c, dims); });
    var best = null;
    for (var p = VIEW.pitch - 8; p <= VIEW.pitch + 8; p += 2) {
      for (var y = VIEW.yaw - 12; y <= VIEW.yaw + 12; y += 2) {
        var view = { pitch: p, yaw: y }, sc = pts.map(function (q) { return project(q, view, dist); });
        var sep = Infinity;
        for (var i = 0; i < sc.length; i++)
          for (var j = i + 1; j < sc.length; j++)
            sep = Math.min(sep, Math.hypot(sc[i][0] - sc[j][0], sc[i][1] - sc[j][1]));
        /* Apart is enough: a cube's width between centres and a little air.
           Beyond that the camera is not moved for more, so most boards are
           seen from the usual angle and only a crowded one is turned. */
        var off = Math.abs(p - VIEW.pitch) / 8 + Math.abs(y - VIEW.yaw) / 12;
        var score = Math.min(sep, APART) - off * 0.03;
        if (!best || score > best.score) best = { view: view, sep: sep, score: score };
      }
    }
    return best ? { view: best.view, sep: best.sep } : { view: VIEW, sep: Infinity };
  }

  /* ---------------------------------------------------------------- page */

  /* Every element is placed from its own top-left corner, so a transform reads
     as: move there, turn, then centre the element on the point. */
  function el(doc, cls, w, h, transform) {
    var e = doc.createElement("div");
    e.className = cls;
    e.style.width = w + "px";
    e.style.height = h + "px";
    e.style.transform = transform;
    return e;
  }
  var at3 = function (p) { return "translate3d(" + p[0] + "px," + p[1] + "px," + p[2] + "px) "; };
  var centred = function (w, h) { return " translate(" + (-w / 2) + "px," + (-h / 2) + "px)"; };

  /* A line of the lattice is two thin planes crossed along it. One plane seen
     edge-on is a hairline or nothing; two at right angles keep the line within
     a third of its width whichever way the box is turned. */
  function rod(doc, a, b, t, cls, alpha) {
    var mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
    var len = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    var axis = a[0] !== b[0] ? 0 : a[1] !== b[1] ? 1 : 2;
    var turns = axis === 0 ? ["", "rotateX(90deg)"]
              : axis === 1 ? ["rotateZ(90deg)", "rotateZ(90deg) rotateX(90deg)"]
              : ["rotateY(90deg)", "rotateY(90deg) rotateX(90deg)"];
    return turns.map(function (turn) {
      var e = el(doc, "c3-rod " + cls, len + t, t, at3(mid) + turn + centred(len + t, t));
      e.style.opacity = alpha;
      return e;
    });
  }

  /**
   * Draws a box into `host`.
   *
   * spec.dims     [across, down, deep] in cells
   * spec.entries  [{ stim, at, cls: 'ref' | 'new', scale, tag }]
   * spec.labels   [{ at: [x, y, z] in cell units, text, cls }], drawn facing
   *               the camera, for the rank numbers along the edges
   * spec.view     the camera, or the usual one
 * spec.symbol   a symbol cube's edge in cells, if not the usual
   * spec.face     (stim, px, cls) → an element for one face of a symbol
   */
  function render(host, spec) {
    var doc = host.ownerDocument;
    host._spec = spec;
    host.replaceChildren();
    var W = host.clientWidth, H = host.clientHeight;
    if (!W || !H) return;
    var view = spec.view || VIEW, dims = spec.dims;
    var span = Math.max(dims[0], dims[1], dims[2]);

    /* Sized to fit: the box's corners and the labels, projected at a step of
       one, measured, and scaled to the room on the stage. Perspective scales
       with the box, so the shape of the projection does not depend on the size
       and one measurement fits every size. The pad sits at the stage's right
       edge, so the box keeps clear of it. */
    var hx = dims[0] / 2, hy = dims[1] / 2, hz = dims[2] / 2, pts = [];
    [-hx, hx].forEach(function (x) { [-hy, hy].forEach(function (y) { [-hz, hz].forEach(function (z) { pts.push([x, y, z]); }); }); });
    (spec.labels || []).forEach(function (l) { pts.push(l.at); });
    var pr = pts.map(function (q) { return project(q, view, PERSPECTIVE * span); });
    var xs = pr.map(function (q) { return q[0]; }), ys = pr.map(function (q) { return q[1]; });
    var minX = Math.min.apply(null, xs), maxX = Math.max.apply(null, xs);
    var minY = Math.min.apply(null, ys), maxY = Math.max.apply(null, ys);
    var step = Math.min(0.7 * W / (maxX - minX), 0.84 * H / (maxY - minY), 0.21 * W);
    var dist = PERSPECTIVE * span * step;

    var stage = el(doc, "c3-view", 0, 0, "");
    stage.style.left = (W / 2 - (minX + maxX) / 2 * step) + "px";
    stage.style.top = (H / 2 - (minY + maxY) / 2 * step) + "px";
    stage.style.perspective = dist + "px";
    var world = el(doc, "c3-world", 0, 0, "rotateX(" + view.pitch + "deg) rotateY(" + view.yaw + "deg)");
    stage.appendChild(world);

    /* The glass: the six walls of the box, faintly filled, held a line's width
       inside the edges so a wall and the rod along its edge are never the
       same plane — two coplanar planes flicker as the browser sorts them. */
    var X = dims[0] * step, Y = dims[1] * step, Z = dims[2] * step, inset = 4;
    [
      [[0, 0, Z / 2], "", X, Y], [[0, 0, -Z / 2], "rotateY(180deg)", X, Y],
      [[-X / 2, 0, 0], "rotateY(-90deg)", Z, Y], [[X / 2, 0, 0], "rotateY(90deg)", Z, Y],
      [[0, -Y / 2, 0], "rotateX(90deg)", X, Z], [[0, Y / 2, 0], "rotateX(-90deg)", X, Z],
    ].forEach(function (g) {
      var w = Math.max(0, g[2] - inset), h = Math.max(0, g[3] - inset);
      world.appendChild(el(doc, "c3-glass", w, h, at3(g[0]) + g[1] + centred(w, h)));
    });

    /* The lattice: every wall between cells, as lines. The box's own twelve
       edges heavier than the walls inside it, and every line dimmer the
       further back it is — a second depth cue beside the perspective, and
       the one that tells a near line from a far one where they cross. */
    /* Widths follow the cell, with a floor: a phone's five-deep board has
       cells a quarter the size of a desktop card's, and lines drawn at the
       card's width there bury the symbols. For the same reason the walls of a
       big box are lighter inside — five cells deep is sixteen walls to look
       through — while its outer edges stay at full strength. */
    var thin = Math.max(0.9, step * 0.03), thick = Math.max(1.8, step * 0.055);
    var inner = Math.min(1, 3.5 / span);
    var ticks = function (n, half) { var t = []; for (var i = 0; i <= n; i++) t.push(-half + i * step); return t; };
    var tx = ticks(dims[0], X / 2), ty = ticks(dims[1], Y / 2), tz = ticks(dims[2], Z / 2);
    var depthAlpha = function (a, b) {
      var m = rotate([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], view)[2];
      var far = Math.hypot(X, Y, Z) / 2 || 1;
      return (0.62 + 0.38 * (m / far + 1) / 2).toFixed(3);
    };
    var edge = function (i, n) { return i === 0 || i === n; };
    var line = function (a, b, outer) {
      rod(doc, a, b, outer ? thick : thin, outer ? "c3-edge" : "c3-wall", depthAlpha(a, b) * (outer ? 1 : inner))
        .forEach(function (r) { world.appendChild(r); });
    };
    ty.forEach(function (y, j) { tz.forEach(function (z, k) { line([-X / 2, y, z], [X / 2, y, z], edge(j, dims[1]) && edge(k, dims[2])); }); });
    tx.forEach(function (x, i) { tz.forEach(function (z, k) { line([x, -Y / 2, z], [x, Y / 2, z], edge(i, dims[0]) && edge(k, dims[2])); }); });
    tx.forEach(function (x, i) { ty.forEach(function (y, j) { line([x, y, -Z / 2], [x, y, Z / 2], edge(i, dims[0]) && edge(j, dims[1])); }); });

    /* The symbols: a cube each, its image on all six faces, so whichever side
       the camera sees, it sees the symbol. */
    var turns = ["", "rotateY(180deg)", "rotateY(90deg)", "rotateY(-90deg)", "rotateX(90deg)", "rotateX(-90deg)"];
    var facing = "rotateY(" + (-view.yaw) + "deg) rotateX(" + (-view.pitch) + "deg)";
    (spec.entries || []).forEach(function (en) {
      /* Size is the fourth axis, so a symbol can be drawn bigger than the
         others — never so big it touches the walls of its cell. */
      var c = centre(en.at, dims), e = Math.min(0.86, (spec.symbol || SYMBOL) * (en.scale || 1)) * step;
      var g = el(doc, "c3-sym " + (en.cls || "ref"), 0, 0, at3([c[0] * step, c[1] * step, c[2] * step]));
      turns.forEach(function (turn) {
        var f = el(doc, "c3-face", e, e, turn + " translateZ(" + e / 2 + "px)" + centred(e, e));
        var img = spec.face(en.stim, e, en.cls || "ref");
        if (img) f.appendChild(img);
        g.appendChild(f);
      });
      if (en.tag) {
        var t = el(doc, "c3-label c3-tag", 0, 0, "translate3d(0," + (-e * 0.95) + "px,0) " + facing);
        var s = doc.createElement("span");
        s.textContent = en.tag;
        t.appendChild(s);
        g.appendChild(t);
      }
      world.appendChild(g);
    });

    /* Labels turned back toward the camera, so they read flat on the screen
       wherever they stand in the box. */
    (spec.labels || []).forEach(function (l) {
      var t = el(doc, "c3-label " + (l.cls || ""), 0, 0, at3([l.at[0] * step, l.at[1] * step, l.at[2] * step]) + facing);
      var s = doc.createElement("span");
      s.textContent = l.text;
      s.style.fontSize = Math.max(11, Math.min(20, step * 0.32)) + "px";
      t.appendChild(s);
      world.appendChild(t);
    });

    host.appendChild(stage);
    /* What was drawn where, for checking the page against this file's own
       projection (the browser does the real one). */
    host._layout = { step: step, view: view, dist: dist,
                     left: W / 2 - (minX + maxX) / 2 * step, top: H / 2 - (minY + maxY) / 2 * step };
  }

  function clear(host) { if (host) { host._spec = null; host.replaceChildren(); } }

  var Cube = { VIEW: VIEW, PERSPECTIVE: PERSPECTIVE, SYMBOL: SYMBOL, APART: APART,
               centre: centre, rotate: rotate, project: project, cardCells: cardCells, boardView: boardView,
               render: render, clear: clear };
  if (typeof module !== "undefined" && module.exports) module.exports = Cube;
  else root.RRCube = Cube;
})(typeof window !== "undefined" ? window : this);
