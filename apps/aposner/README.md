# aPOSNER

Paced auditory arithmetic with a four-way answer cross. A voice says a digit
at a steady pace; each new digit is combined, by the **+** or **−** in the
centre, with the digit heard **n** digits before it, and the answer is picked
from four tiles with the arrow keys, WASD/ZQSD, or a tap.

One page, no build step, nothing fetched from the network. Speech is the
browser's own synthesis.

## Speed

Three modes:

- **Bayesian** (the default). CCT's staircase with this task's guess rate: a
  posterior over T, the interval (log₁₀ ms) at which you score the target,
  on a grid from 150 ms to 8 s. One answer at interval x is right with
  probability `γ + (1 − γ − λ) · logistic(β(x − T) + c)`, with γ = 0.25 (four
  tiles), λ = 0.04, β = 10 per log₁₀ unit, and c set so the curve passes
  through the target at x = T. Before each update the log-posterior is scaled
  by `1 − 1/memory`, so the estimate rests on roughly the last `memory`
  answers. Each digit is placed at the posterior mean, moving at most 15%.
- **Streaks**: n right in a row → faster, n wrong → slower, by a fixed step.
- **Manual**: − / + during play.

## Level

A second posterior runs in every mode at a fixed 80%, so the level a session
records does not depend on the controller or the target. As in CCT, the level
is answers a minute at the 80% threshold as it stands at the end of the
session (once it has 20 answers), times `1 + log₂ n` for the depth held.

## Prospective memory

Off by default; Settings → Prospective memory. While the digits go on, an
instruction appears for a few seconds at an unpredictable moment and is gone:
"Press K at 2:41" (the session clock), "Press K in 40 s", or "The next 7 you
hear: press K". Nothing reminds you when it is due. The key has to be pressed
inside a response window — centred on the moment, or opening at it — and any
letter pressed outside one is scored as early, late, wrong or stray. Several
can be held at once, each with up to four keys in order.

Letters go by physical key, so they work on any layout, and W, A, S, D and P,
which answer and pause, are never asked for. On a touch screen the letters in
play are on screen below the cross. The clock can be hidden: hold Tab, or tap
it, to look; the looks are counted.

The results add instructions carried out, by kind; the mean timing of the
hits; the keys out of place; and the arithmetic's accuracy with an instruction
held against with none. Sessions with the layer are recorded as `… + PM`, with
the summary in `extra.pm` and the instruction log in `extra.pmLog`.

The engine is `../shared/prospective.js`, shared with CCT and tested in
`test/prospective.test.js`. Opened on its own, without the hub around it, the
page has no layer and is otherwise unchanged.

## Record

Sessions are written in the Chimera record format
(`../relations/harness/FORMAT.md`) under `chimera.aposner.record.v1`, which is
what the hub's meter, the archive and the gate read — no adapter of its own.
Trial logs are kept on the five latest sessions; a three-hour session is
thousands of answers. `test/sample-record.json` is a real one, trimmed.
