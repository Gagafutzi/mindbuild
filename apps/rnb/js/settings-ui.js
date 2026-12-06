"use strict";

/* ============================================================
   16. SETTINGS UI
   ============================================================ */

function renderStreamRows() {
  const wrap = $('streamRows');
  wrap.innerHTML = '';
  STREAM_KEYS.forEach(k => {
    const spec = STREAMS[k];
    const row = document.createElement('div');
    row.className = 'stream-row';
    row.innerHTML = `<span class="swatch" style="background:${spec.color}"></span>
      <span class="nm">${spec.label}</span>
      <select data-stream="${k}">
        <option value="off">Off</option>
        <option value="identity">Identity</option>
        ${spec.idOnly ? '' : '<option value="relational">Relational</option>'}
        ${CROSS_STREAMS.includes(k) ? '<option value="cross">Same way as position</option>' : ''}
        ${spec.metaMode ? '<option value="meta">Second order</option>' : ''}
      </select>`;
    const sel = row.querySelector('select');
    /* A profile saved before this stream existed, or hand-edited, could still name a
       mode the stream cannot serve. */
    if (spec.idOnly && freeCfg.streams[k] === 'relational') freeCfg.streams[k] = 'identity';
    sel.value = freeCfg.streams[k] || 'off';
    sel.onchange = () => {
      freeCfg.streams[k] = sel.value; applyFree(); updateHUD(); saveProgress();
      /* The view stream switches the spin off, and the spin's checkbox has to say so. */
      if (k === 'view') syncSettingsUI();
    };
    wrap.appendChild(row);
  });
}

/*
 * Progression's stimuli: the ladder's list in its order, each stream Off,
 * Identity or Relational, the same three choices Free Play offers. Position is
 * shown and fixed — see `progStreams`. A change lands on the ladder at once:
 * the stimulus digit counts through the new list, and a stream count past its
 * end comes down to it.
 */
function renderProgStreamRows() {
  const wrap = $('progStreamRows');
  if (!wrap) return;
  wrap.innerHTML = '';
  const chosen = {};
  progStreams().forEach(s => { chosen[s.key] = s.mode; });
  PROG_CHOICES.forEach(s => {
    const spec = STREAMS[s.key];
    const row = document.createElement('div');
    row.className = 'stream-row';
    row.innerHTML = `<span class="swatch" style="background:${spec.color}"></span>
      <span class="nm">${spec.label}</span>
      <select data-prog-stream="${s.key}">
        <option value="off">Off</option>
        <option value="identity">Identity</option>
        ${spec.idOnly ? '' : '<option value="relational">Relational</option>'}
        ${CROSS_STREAMS.includes(s.key) ? '<option value="cross">Same way as position</option>' : ''}
      </select>`;
    const sel = row.querySelector('select');
    sel.value = chosen[s.key] || 'off';
    if (s.key === 'position') sel.disabled = true;
    sel.onchange = () => {
      const pick = {};
      progStreams().forEach(x => { pick[x.key] = x.mode; });
      PROG_CHOICES.forEach(x => { if (!pick[x.key]) pick[x.key] = 'off'; });
      pick[s.key] = sel.value;
      progCfg.streams = pick;
      applyProgression(); updateHUD(); saveProgress();
      renderProgStreamRows(); renderLadderState();
    };
    wrap.appendChild(row);
  });
  const glyph = progStreams().find(x => x.key === 'glyph');
  $('progGlyphRelGroup').style.display = glyph && glyph.mode === 'relational' ? '' : 'none';
  $('progGlyphRel').value = progCfg.glyphRel === 'rank' ? 'rank' : 'map';
  $('progStreamsDefault').disabled = !progCfg.streams;
}

let capturingId = null;

function renderKeybinds() {
  capturingId = null;
  const wrap = $('keybindList');
  wrap.innerHTML = '';

  STREAM_KEYS.forEach(k => {
    const spec = STREAMS[k];
    const head = document.createElement('div');
    head.className = 'kb-stream';
    head.innerHTML = `<span style="color:${spec.color}">■</span> ${spec.label}`;
    wrap.appendChild(head);

    CHANNEL_MODES.forEach(mode => {
      (spec[mode] || []).forEach(c => {
        const row = document.createElement('div');
        row.className = 'kb-row';
        row.innerHTML =
          `<span class="kb-glyph" style="color:${c.color || spec.color}">${c.glyph}</span>
           <span class="kb-label">${c.label}${
             mode === 'relationalScreen' ? ' <span style="opacity:.45">screen</span>' :
             mode === 'metaScreen' ? ' <span style="opacity:.45">vs. previous · screen</span>' :
             mode === 'meta' ? ' <span style="opacity:.45">vs. previous</span>' :
             mode === 'identity' ? ' <span style="opacity:.45">id</span>' : ''}</span>`;

        /* For a channel that's live right now, show the key that ACTUALLY works —
           assignKeys may have bumped it off its preferred key to keep the live deck
           unambiguous. Dormant channels show their configured key instead. */
        const live = runtimeKey(c.id);
        const bumped = live && live !== effectiveKey(c.id);
        if (!live) row.style.opacity = '.5';

        const btn = document.createElement('button');
        btn.className = 'kb-key' + (keyBinds[c.id] ? ' custom' : '') + (bumped ? ' clash' : '');
        btn.dataset.id = c.id;
        btn.textContent = keyLabel(live || effectiveKey(c.id));
        if (bumped) btn.title = `Wanted ${keyLabel(effectiveKey(c.id))}, but another ` +
          `active button already has it — using ${keyLabel(live)} instead.`;
        else if (!live) btn.title = 'This stream is not active right now.';
        btn.onclick = () => {
          if (capturingAction) renderShortcuts();   // only one editor may await a key
          wrap.querySelectorAll('.kb-key.capturing').forEach(b => {
            b.classList.remove('capturing');
            b.textContent = keyLabel(effectiveKey(b.dataset.id));
          });
          capturingId = c.id;
          btn.classList.add('capturing');
          btn.textContent = 'press…';
        };
        row.appendChild(btn);
        wrap.appendChild(row);
      });
    });
  });
}

/* The key a channel responds to right now, or undefined if its stream is dormant. */
function runtimeKey(id) {
  for (const k in state.keyIndex) if (state.keyIndex[k] === id) return k;
  return undefined;
}

let capturingAction = null;

/* Drop a capture that is waiting in this list. Kept separate from a full re-render
   because the click handler below runs on a button inside it — re-rendering would
   detach the very element about to be styled. */
function clearShortcutCapture(wrap) {
  wrap.querySelectorAll('.kb-key.capturing').forEach(b => {
    b.classList.remove('capturing');
    b.textContent = keyLabel(effectiveAction(b.dataset.action));
  });
  capturingAction = null;
}

/* The shortcut editor. Same widget as the keybind rows, but the clash it warns about
   runs the other way. There, a channel loses its preferred key to another channel and
   is handed a replacement. Here nothing is handed over: the keydown handler consults
   the deck first, so a response button sitting on a shortcut's key just makes the
   shortcut stop working, with nothing on screen to say why. Hence the red key and the
   explicit tooltip. */
function renderShortcuts() {
  const wrap = $('shortcutList');
  capturingAction = null;
  wrap.innerHTML = '';

  ACTIONS.forEach(a => {
    const key = effectiveAction(a.id);
    const row = document.createElement('div');
    row.className = 'kb-row';
    row.innerHTML = `<span class="kb-label">${a.label}
      <span class="kb-note">${a.hint}</span></span>`;

    const shadow = key ? state.keyIndex[key] : undefined;
    const btn = document.createElement('button');
    btn.className = 'kb-key' + (key !== ACTION_BY_ID[a.id].key ? ' custom' : '')
                             + (shadow ? ' clash' : '');
    btn.dataset.action = a.id;
    btn.textContent = keyLabel(key);
    btn.title = shadow
      ? `${keyLabel(key)} is a live response button right now (${
          (CHANNEL_BY_ID[shadow] || {}).label || shadow}), so it answers the task ` +
        `instead of running this. Pick another key.`
      : key ? 'Click, then press the key you want.'
            : 'Not bound to anything. Click, then press the key you want.';
    btn.onclick = () => {
      if (capturingId) renderKeybinds();   // only one editor may await a key
      clearShortcutCapture(wrap);
      capturingAction = a.id;
      btn.classList.add('capturing');
      btn.textContent = 'press…';
    };
    row.appendChild(btn);
    wrap.appendChild(row);
  });
}

function renderLadderState() {
  const levels = spinLevels();
  const active = progStreams().slice(0, prog.streamCount);
  const pos = ladderPosition();
  $('ladderState').innerHTML = `
    <div><span class="k">Milestone</span><b>${pos.index}</b> of ${pos.total}</div>
    <div><span class="k">Stimuli</span><b>${active.length}</b> — ${
      active.map(s => `${STREAMS[s.key].label}<span style="opacity:.5">·${s.mode === 'relational' ? 'rel' : s.mode === 'cross' ? '⇈pos' : 'id'}</span>`).join(', ')}</div>
    <div><span class="k">${nWord()}</span><b>${prog.n}</b>${nestedTier()
      ? ' <span style="opacity:.5">levels that can be suspended at once</span>' : ''}</div>
    <div><span class="k">Rotation</span><b>${prog.spinLevel === 0 ? 'still' : levels[prog.spinLevel] + 's/turn'}</b>${
      prog.spinLevel > 0 ? ` <span style="opacity:.5">(step ${prog.spinLevel}/${levels.length - 1})</span>` : ''}</div>
    <div><span class="k">Interval</span><b>${(prog.interval / 1000).toFixed(2)}s</b>
      <span style="opacity:.5">→ ${(tune.targetInterval / 1000).toFixed(2)}s</span></div>` +
    (laddersAxes() ? `
    <div><span class="k">Axes</span><b>${3 + ladderCoordAxes(progCfg).length}</b>${
      ladderCoordAxes(progCfg).length
        ? ` <span style="opacity:.5">cube plus ${ladderCoordAxes(progCfg).map(labelFor).join(', ')}</span>`
        : ' <span style="opacity:.5">the cube alone</span>'}</div>
    <div><span class="k">Furthest step</span><b>${ladderMagnitudeCap(progCfg)}</b>
      <span style="opacity:.5">${ladderMagnitudeCap(progCfg) === 3 ? 'four' : 'three'} levels per axis</span></div>` : '') + `
    <div><span class="k">Lure rate</span><b>${Math.round((prog.lureRate ?? 0.2) * 100)}%</b>
      <span style="opacity:.5">adapts on lure trials only</span></div>` +
    /* Only once the tone stream is actually in play, and not once the ladder has
       converted it into an axis of the move: before the one the pool is a number
       about a stream nobody has met, and after the other it is the wrong pool —
       a coordinate draws from COORD_POOLS, which this never touches. */
    (active.some(s2 => s2.key === 'pitch') &&
     ladderCoordAxes(progCfg).indexOf('pitch') < 0 ? `
    <div><span class="k">Tone pool</span><b>${toneCount({ toneCount: prog.tones })}</b>
      <span style="opacity:.5">notes, ${toneStepSemitones(toneCount({ toneCount: prog.tones }))} semitones apart · adapts on the tone stream only</span></div>` : '') +
    (tune.adapt === 'bayes' && stairLog ? `
    <div><span class="k">Threshold</span><b>${(stairThresholdMs() / 1000).toFixed(2)}s</b>
      <span style="opacity:.5">90% CI ${stairCI(0.9).map(v => (v / 1000).toFixed(2)).join('–')}s</span></div>
    <div><span class="k">Confidence</span><b>${Math.round(stairMassBelow(tune.targetInterval) * 100)}%</b>
      <span style="opacity:.5">below target · need ${Math.round(STAIR.clearAt * 100)}%</span></div>` : '');

  $('rcTier').value = String(rcTier);
  $('rcHint').textContent =
    nestedTier()
      ? 'Nested reports which way each move went, like first-order, but against the last item of its own level instead of the one N back. The stream opens and closes levels, marked ( to go in, \u00b7 to stay and ) to come out; on the way out the item is compared with one from before the whole inner episode. With two branches per level a fourth mark, |, switches to the level\u2019s other branch. The ladder\u2019s N digit is the depth here: how many levels can be waiting at once. Its own ladder, staircase and targets, and a higher target than the other tracks, because most returns are to the nearest level and a lower one would clear a depth you were not holding.'
    : rcTier >= 5
      ? 'Two frames asks the second-order relation twice — once against the cube, once against the screen — and a turning cube is what stops the second answer being the first one copied out. Rotation never switches off on this tier. Two judgements held at once, not a deeper one.'
    : rcTier >= 4
      ? 'Second-order compares the direction you stored with the new one: same, opposite, at right angles, or at no tidy angle. With moves along one axis it can still be answered axis by axis; with diagonal moves the angle between two multi-axis moves cannot, which is the closest this trainer comes to integrating relations. Its own ladder, staircase and targets, independent of first-order.'
      : 'First-order reports which way each move went: a two-place relation, answerable one axis at a time. The standard track. Its ladder and its targets are its own — editing them leaves second-order untouched.';

  /* Every section whose numbers are stored per tier is stamped with the tier they
     belong to. Without it, the same four panels showing different values depending on
     a dropdown further up reads as a bug rather than as the point. */
  document.querySelectorAll('.tier-tag').forEach(el => {
    el.textContent = RC_NAMES[rcTier];
    el.title = `Saved separately for each tier. ` +
               `You are editing the ${RC_NAMES[rcTier]} track.`;
  });

  /*
   * What the target actually buys, in the terms the panel already uses: where the
   * interval gets placed, and where the up/down band sits. Both move together --
   * a target the Bayesian mode honoured and the fixed-step mode ignored would be a
   * setting that silently does nothing on half the screen.
   */
  const ta = targetAccuracy();
  $('targetAccuracyHint').innerHTML =
    `Blocks are placed where you score about <b>${Math.round(ta * 100)}%</b>, ` +
    `chance-corrected — 0% is what always giving the commonest answer scores, 100% is perfect. ` +
    `Above <b>${Math.round(advanceAt() * 100)}%</b> speeds you up, ` +
    `below <b>${Math.round(demoteAt() * 100)}%</b> eases off. ` +
    /*
     * The raw figure alongside it, because the corrected one is unintuitive. It is
     * converted with the chance level measured for this configuration (the
     * commonest answer's long-run share, see `chanceOf`), not with an assumed
     * one: the old hint assumed two thirds of position judgments were "press
     * nothing" when about one third are, and so promised 80% right where the
     * default gave 60%.
     */
    (() => {
      const st = cfg.streams.position && cfg.streams.position !== 'off' ? 'position'
        : Object.keys(cfg.streams).find(k => cfg.streams[k] && cfg.streams[k] !== 'off');
      const measured = st ? longRunChance(st) : null;
      /* Before any history: the first-order position rate the sampler gives. */
      const c = measured != null ? measured : (cfg.meta ? 0.25 : 1 / 3);
      return `On your ${st ? labelFor(st).toLowerCase() : 'main'} stream that is about ` +
        `<b>${Math.round((c + ta * (1 - c)) * 100)}%</b> of judgments answered exactly right ` +
        `(chance there is ${Math.round(c * 100)}%${measured != null ? ', measured over your blocks' : ', expected'}). `;
    })() +
    `Aim lower for a harder, faster session; higher to consolidate.`;

  $('adaptHint').textContent = tune.adapt === 'bayes'
    ? 'Estimates your speed threshold and places each block where it learns most. Carries what it knows across milestones instead of restarting at the top.'
    : 'Walks the interval down one fixed step per good block, resetting to the start at every milestone.';

  const nx = describeNext(prog);
  $('nextUp').innerHTML = `Clear this milestone and <b>${nx.what}</b>.<br>
    <span style="opacity:.75">${nx.why}</span>`;

  $('spinLadderHint').textContent =
    `${levels.length - 1} rotation steps: ${levels.slice(1).join('s, ')}s per turn.`;
}

/* The coordinate-axis controls, which both modes have a set of — one function
   rather than two copies, because the first version of this drifted the moment
   Progression got its own copy of the settings. */
function syncCoordUI(boxesId, capId, countId, loudId, c) {
  const coords = c.coordAxes || [];
  document.querySelectorAll('#' + boxesId + ' input[data-coord]').forEach(box => {
    box.checked = coords.indexOf(box.getAttribute('data-coord')) >= 0;
  });
  $(capId).value = String(c.magnitudeCap === 3 ? 3 : 2);
  $(countId).textContent = (3 + coords.length) + ' axes in play'
    + (coords.length ? ' — cube plus ' + coords.map(labelFor).join(', ') : '');
  $(loudId).checked = !!c.pitchLoudness;
}

function syncSettingsUI() {
  $('feedbackMode').value = progCfg.feedback;
  /* At quaternary and up the ladder owns the axes, so the panel shows what the
     LADDER has rather than what the boxes remember, and goes read-only to say so.
     Showing the remembered set next to a block that is not using it is the same
     class of bug as a mode overwriting another mode's settings. */
  const ladderOwns = laddersAxes();
  syncCoordUI('progCoordAxes', 'progMagnitudeCap', 'progCoordCount', 'progPitchLoudness',
              ladderOwns
                ? { ...progCfg, coordAxes: ladderCoordAxes(progCfg),
                    magnitudeCap: ladderMagnitudeCap(progCfg) }
                : progCfg);
  document.querySelectorAll('#progCoordAxes input[data-coord]')
    .forEach(b => { b.disabled = ladderOwns; });
  $('progMagnitudeCap').disabled = ladderOwns;
  /* The two halves of one rule, and they say opposite things by tier — so neither
     is written into the page. A rung has to mean the same thing each time you reach
     it; below quaternary that is served by the ladder never touching these, and at
     quaternary by the ladder owning them outright. */
  $('progCoordOwned').textContent = ladderOwns
    ? 'The ladder is driving these: axis count is the digit above stream count, and ' +
      'the furthest step is the one above that. Drop to first-order to choose them yourself.'
    : '';
  $('progCoordRule').textContent = ladderOwns
    ? 'A rung has to mean the same thing each time you reach it, so at this tier the ' +
      'axes are the ladder\'s rather than yours — they are the last thing left to climb.'
    : 'The ladder never moves these at first-order — a rung has to mean the same thing each ' +
      'time you reach it. Changing them changes what your recorded speed and N are about.';
  $('feedbackModeF').value = freeCfg.feedback;
  $('adaptMode').value = tune.adapt;
  $('startInterval').value = tune.startInterval / 1000;
  $('targetInterval').value = tune.targetInterval / 1000;
  $('intervalStep').value = tune.intervalStep / 1000;
  $('targetAccuracy').value = Math.round(targetAccuracy() * 100);
  $('spinStart').value = tune.spinStart;
  $('spinEnd').value = tune.spinEnd;
  $('spinStep').value = tune.spinStep;
  $('nMax').value = tune.nMax;
  $('nAfterStimulus').value = tune.nAfterStimulus;
  $('blockLengthP').value = tune.blockLength;

  $('nValue').value = freeCfg.n;
  $('intervalMs').value = freeCfg.interval;
  $('blockLengthF').value = freeCfg.blockLength;
  $('cubeDimension').value = freeCfg.dim;
  $('openSpaceF').checked = !!freeCfg.openSpace;
  $('everyAxisF').checked = freeCfg.everyAxis !== false;
  $('everyAxisF').disabled = !freeCfg.openSpace;
  /* Open space draws its own way; the layout only matters with it off. */
  $('cubeLayout').disabled = openSpaceOn();
  $('letterVoice').value = cfg.letterVoice;
  $('letterVoiceHint').textContent = cfg.letterVoice === 'mix'
    ? 'A new speaker every trial. The letter is still the whole question, so the voice '
      + 'becomes noise you have to hear past — the setting that stops the sound being '
      + 'memorised as a sound.'
    : 'Reads the eight letters for the Spoken letter stream.';
  $('voiceSet').value = cfg.voiceSet;
  $('voiceSetHint').textContent = cfg.voiceSet === 'vowels'
    ? 'Vowel colours — the most separable set. The resonances track the note rather '
      + 'than sitting at fixed frequencies, so the brightness order holds at every '
      + 'pitch and the vowels stay out of the pitch channel.'
    : cfg.voiceSet === 'reeds'
    ? 'Harmonic profiles rather than raw waveforms — more separable than the plain '
      + 'oscillators, and each sounds the same at every pitch, so timbre and pitch '
      + 'stay independent.'
    : 'The four raw oscillator shapes. Cleanest separation from the pitch stream, '
      + 'least separation from each other.';
  $('spinPath').value = cfg.spinPath;
  $('spinPathHint').textContent = cfg.spinPath === 'free'
    ? 'Sweeps the tilt as well as the turn, so four times a revolution the view looks '
      + 'straight down a cube axis and a whole column of slots lands on one point. '
      + 'Fuller motion; the active slot is briefly unreadable.'
    : 'Turntable at a solved tilt plus an in-plane roll. No two slots ever coincide, '
      + 'and every axis still sweeps every screen direction. Costs the exploded '
      + 'layout about half its slot size, since cells must fit the tightest moment.';
  $('rotationOn').checked = freeCfg.rotation;
  /* The view stream turns the space itself, trial by trial. */
  $('rotationOn').disabled = !!(freeCfg.streams.view && freeCfg.streams.view !== 'off');
  $('rotationSpeed').value = freeCfg.spin;
  syncCoordUI('coordAxes', 'magnitudeCap', 'coordCount', 'pitchLoudness', freeCfg);
  const tc = toneCount(freeCfg);
  $('toneCount').value = tc;
  $('toneCountVal').textContent = tc;
  /* The step, not just the count: "nine notes" means nothing on its own, and
     "4.5 semitones apart" is the number that says how hard the stream now is. */
  $('toneStepVal').textContent =
    `· ${toneStepSemitones(tc)} semitones apart · ` +
    `${poolFor('pitch', { ...freeCfg, coordAxes: [] })[0]}–` +
    `${poolFor('pitch', { ...freeCfg, coordAxes: [] }).slice(-1)[0]} Hz`;
  $('frameMode').value = freeCfg.frame;
  /*
   * What the frame means once the judgement is second order, and the one way to
   * set this up and get nothing for it.
   *
   * A rotation preserves angles, so the relation between two moves is the same
   * number in the cube frame and the screen frame unless the cube turned BETWEEN
   * them. Meta + both frames + a still cube therefore asks the identical question
   * twice and scores it twice, which looks like the hardest setting in the app and
   * is the quaternary one wearing a second deck.
   */
  $('frameMetaHint').innerHTML = !freeCfg.meta
    ? ''
    : freeCfg.frame !== 'both'
      ? 'With meta on, this picks which frame the <b>relation between the two moves</b> ' +
        'is read in — not which frame the move is reported in.'
      : freeCfg.rotation
        ? 'Two frames: the relation between the two moves, asked once against the cube and ' +
          'once against the screen. They differ only by however far the cube turned ' +
          'between the two moves.'
        : '<b style="color:#ff922b">Turn rotation on.</b> Angles survive a rotation, so ' +
          'with a still cube the screen answer is always the cube answer — two decks ' +
          'asking one question.';
  $('varPriority').checked = !!freeCfg.varPriority;
  $('fixedGlyphMap').checked = !!freeCfg.fixedGlyphMap;
  $('glyphRelF').value = freeCfg.glyphRel === 'rank' ? 'rank' : 'map';
  /* The map does not exist in rank only, so neither does fixing it. */
  $('fixedGlyphMap').disabled = freeCfg.glyphRel === 'rank';
  $('metaOn').checked = !!freeCfg.meta;
  $('singleAxis').checked = !!freeCfg.singleAxis;
  $('metaPairsF').checked = !!freeCfg.metaPairs;
  const pairsBlocked = !freeCfg.meta || !!nestDepth(freeCfg) || !!(freeCfg.coordAxes || []).length;
  $('metaPairsF').disabled = pairsBlocked;
  $('progSingleAxis').checked = !!progCfg.singleAxis;
  $('gateOn').value = String(freeCfg.gate || 0);
  $('retroOn').value = String(freeCfg.retro || 0);
  /* Nested levels replace the n-back rule, so everything that works on the lag
     is shown as unavailable while they are on rather than left looking live —
     `applyFree` has already switched each of them off. Their settings are kept,
     and come back when nesting goes off. */
  const nestF = nestDepth(freeCfg);
  $('nestDepthF').value = String(nestF);
  $('nestWidthF').value = String(freeCfg.nestWidth >= 2 ? 2 : 1);
  $('nestWidthF').disabled = !nestF;
  $('progNestWidth').value = String(progCfg.nestWidth >= 2 ? 2 : 1);
  const frameVal = v => v === 'turn' ? 'turn' : v ? '1' : '0';
  $('nestFramesF').value = frameVal(freeCfg.nestFrames);
  /* A mirror means something only for the move's direction, cube frame. Under
     meta-relations it makes returns relate across levels (nestCross). */
  $('nestFramesF').disabled = !nestF || (freeCfg.streams || {}).position !== 'relational' ||
    (freeCfg.frame || 'cube') !== 'cube';
  $('progNestFrames').value = frameVal(progCfg.nestFrames);
  $('progNestOrder').value = String(progCfg.nestOrder === 2 ? 2 : 1);
  /* What a move is matters only where a move is related to another one. */
  $('nestMoveF').value = freeCfg.nestMove === 'level' ? 'level' : 'seen';
  $('nestMoveF').disabled = !nestF || !freeCfg.meta;
  $('progNestMove').value = progCfg.nestMove === 'level' ? 'level' : 'seen';
  $('progNestMove').disabled = progCfg.nestOrder !== 2;
  $('progNestWidthRow').style.display = nestedTier() ? '' : 'none';
  $('nestHintF').textContent = nestF
    ? `On at depth ${nestF}${freeCfg.meta ? ', second order' + (freeCfg.nestMove === 'level' ? ', moves from the level' : '') : ''}. N, the gate, variable N ` +
      `and the retro-cue are set aside until it is off.`
    : '';
  /* Pairs mode replaces N too: each move is against the one before it. */
  $('nValue').disabled = !!nestF || (!pairsBlocked && !!freeCfg.metaPairs);
  $('gateOn').disabled = !!nestF;
  $('retroOn').disabled = !!freeCfg.meta || !!nestF;
  $('varNBack').value = String(freeCfg.varN || 0);
  /* Shown as unavailable rather than silently ignored: applyFree already forces the
     spread to zero under a retro-cue, and a control that keeps its setting while
     doing nothing is worse than one that says so. */
  $('varNBack').disabled = cfg.retro > 0 || !!nestF;
  $('testerLabel').value = progress.tester || '';
  $('lureRateF').value = Math.round(freeCfg.lureRate * 100);
  $('lureVal').textContent = Math.round(freeCfg.lureRate * 100);
  $('gizmoMode').value = cfg.gizmo;
  $('cellVis').value = cfg.cellVis;
  $('cellFill').value = cfg.cellFill || 'solid';
  $('slotReadout').value = cfg.slotReadout || 'off';
  $('componentLines').checked = !!cfg.componentLines;
  $('componentLines').disabled = !openSpaceOn();
  $('cubeLayout').value = cfg.layout;
  $('layoutHint').textContent = LAYOUT_HINT[cfg.layout] || '';
  $('dailyGoal').value = cfg.dailyGoal || 0;
  $('hideTimer').checked = !!cfg.hideTimer;
  $('hideAccuracy').checked = !!cfg.hideAccuracy;
  $('depthView').value = cfg.depthView || 'perspective';
  applyDepthView();
  $('controlsMode').value = cfg.controls || 'full';
  applyControlsMode();
  $('hideHud').checked = !!cfg.hideHud;
  document.body.classList.toggle('hide-hud', !!cfg.hideHud);
  $('buzzer').checked = !!cfg.buzzer;
  $('haptics').checked = !!cfg.haptics;
  $('moveTraceOn').checked = !!cfg.moveTrace;
  $('autoAdvance').value = String(cfg.autoAdvance || 0);
  $('cubeSize').value = Math.round((cfg.cubeScale || 1) * 100);
  $('cubeSizeVal').textContent = Math.round((cfg.cubeScale || 1) * 100);
  document.documentElement.style.setProperty('--cube-scale', cfg.cubeScale || 1);
  applyCellVis();

  renderStreamRows();
  renderProgStreamRows();
  renderLadderState();
  renderKeybinds();
  renderShortcuts();
}

function onConfigChanged(rebuildCube) {
  if (rebuildCube) buildCube(cfg.dim);
  applyRotation();
  applyGizmoMode();
  buildDeck();
  primeLetters();
  renderGlyphLegend();
  renderKeybinds();   // live/dormant state changes with the active streams
  renderShortcuts();  // and with them, which shortcut keys the deck is shadowing
  updateHUD();        // single place, so the readout can never drift from cfg
}

function renderDataPanel() {
  $('minutesToday').textContent = timerHidden() ? '\u2014' : Math.floor(progress.dailyMinutes[today()] || 0);
  $('bestLoad').textContent = progress.bestLoad || 0;
  const st = $('dataStatus');
  if (!st) return;
  const n = progress.blocks.length;
  const days = Object.keys(progress.dailyMinutes || {}).length;
  const rolled = Object.values(progress.rollup || {}).reduce((s2, r) => s2 + r.blocks, 0);
  const detail = progress.blocks.filter(b => b.presses || b.pressSummary).length;

  /* Nagging in proportion to what is actually at risk: silent on a fresh profile,
     a note once there is a week of work in there, red once it is a fortnight old. */
  const since = progress.lastExport ? Date.now() - progress.lastExport : null;
  let backup;
  if (!n) backup = '';
  else if (since == null)
    backup = `<br><span style="color:${n >= 10 ? '#ff6b6b' : 'inherit'}">` +
             `Never exported. This record only exists in this browser.</span>`;
  else if (since > 14 * DAY_MS)
    backup = `<br><span style="color:#ff6b6b">Last export ${AGE_LABEL(since)} — ` +
             `everything since then exists only in this browser.</span>`;
  else backup = `<br>Last export ${AGE_LABEL(since)}.`;

  st.innerHTML = `Build <b>${BUILD}</b> · ${n} block${n === 1 ? '' : 's'} recorded` +
    ` over ${days} day${days === 1 ? '' : 's'}` +
    (detail < n ? ` · ${detail} with per-press detail` : '') +
    (rolled ? ` · ${rolled} older folded into daily totals` : '') +
    backup +
    (progress.saveWarning ? `<br><span style="color:#ff6b6b">${progress.saveWarning}</span>` : '');
}

function renderProfileUI() {
  const sel = $('profileSel');
  if (!sel) return;
  sel.innerHTML = '';
  profiles.list.forEach(p => {
    const o = document.createElement('option');
    o.value = p.id; o.textContent = p.name;
    sel.appendChild(o);
  });
  sel.value = profiles.active;
  $('profileDelete').disabled = profiles.list.length < 2;
  $('profileHint').innerHTML =
    `${profiles.list.length} profile${profiles.list.length === 1 ? '' : 's'} on this ` +
    `device. Each keeps its own ladder, staircase, keybinds and history. ` +
    `<span style="opacity:.7">Appearance is shared.</span>`;
}

/* ---- export / import ---- */

function exportPayload() {
  return JSON.stringify({
    build: BUILD,
    tester: progress.tester || '',
    profile: activeProfile().name,
    exportedAt: new Date().toISOString(),
    timezoneOffsetMin: new Date().getTimezoneOffset(),
    data: progress,
  }, null, 1);
}

function downloadJSON() {
  const label = (progress.tester || activeProfile().name || 'tester').replace(/[^a-z0-9_-]+/gi, '-').toLowerCase();
  const name = `rnb-${label}-${today()}.json`;
  const blob = new Blob([exportPayload()], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  markExported();
  return name;
}

/* The whole record lives in localStorage, which one "clear site data" wipes without
   asking. Nothing in the app ever mentioned that, so a copy off-device was something
   you had to think of yourself. Stamping the exports is what lets the panel say how
   long it has been. */
function markExported() {
  progress.lastExport = Date.now();
  saveProgress();
  renderDataPanel();
}

const DAY_MS = 86400000;
const AGE_LABEL = ms => {
  const d = Math.floor(ms / DAY_MS);
  return d < 1 ? 'today' : d === 1 ? 'yesterday' : `${d} days ago`;
};

function importJSON(text) {
  const parsed = JSON.parse(text);
  const data = parsed && parsed.data ? parsed.data : parsed;
  if (!data || !Array.isArray(data.blocks)) throw new Error('not a Relational N-Back export');
  progress = data;
  if (progress.prog) Object.assign(prog, progress.prog);
  if (progress.tune) Object.assign(tune, progress.tune);
  if (progress.freeCfg) Object.assign(freeCfg, progress.freeCfg);
  if (progress.progCfg) Object.assign(progCfg, progress.progCfg);
  if (progress.keyBinds) keyBinds = progress.keyBinds;
  if (progress.actionBinds) actionBinds = progress.actionBinds;
  if (Array.isArray(progress.stair) && progress.stair.length === STAIR.steps)
    stairLog = progress.stair.slice();
  if (progress.display) {
    cfg.gizmo = progress.display.gizmo || cfg.gizmo;
    cfg.cellVis = progress.display.cellVis || cfg.cellVis;
    cfg.cellFill = progress.display.cellFill || cfg.cellFill;
    cfg.slotReadout = progress.display.slotReadout || cfg.slotReadout;
    cfg.componentLines = !!progress.display.componentLines;
    cfg.spinPath = progress.display.spinPath || cfg.spinPath;
    cfg.voiceSet = progress.display.voiceSet || cfg.voiceSet;
  }
  setMode(progress.mode || 'progression');
  renderDataPanel();
  return progress.blocks.length;
}


/* What sits under the cube, as body classes the stylesheet reads. */
function applyControlsMode() {
  const m = cfg.controls || 'full';
  document.body.classList.toggle('hide-dock', m === 'none');
  document.body.classList.toggle('compact-controls', m === 'compact');
  /* Open space is fitted to the screen above the controls (openSpaceFit). */
  if (openSpaceOn() && state.cells.length && !state.running) buildCube(cfg.dim);
}

function applyDepthView() {
  const m = cfg.depthView || 'perspective';
  document.body.classList.toggle('depth-flat', m === 'flat');
  document.body.classList.toggle('depth-strong', m === 'strong');
}
