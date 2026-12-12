# Running Order

Relational reasoning training at CCT's pace.

An episode opens with a **board**: a few symbols, one in every slot, shown all
at once to be learnt. Every beat after that, one card places a new symbol some
number of steps from one you already hold — up or down, and higher up the
ladder also left or right, back or front, and bigger or smaller. The card is a
small grid, and counting its cells is reading the distance. The new symbol
takes that slot, the symbol that was there leaves, and **nothing else moves**.
You answer the new symbol's rank, on the axis the card asks about, before the
next card arrives.

```
holding  A B C  (slots 1 2 3)      card: new two above C
  → 3 − 2 = slot 1, where A was; A leaves, B and C stay put
  → answer: 1
```

The home page shows that example with real symbols, dealt from whichever set is
in play, because written out in fixed shapes it would be a picture of a game
nobody plays.

### It used to be an insertion

Until the fixed slots, the new symbol went in *directly* next to the reference,
everything past it shifted down a rank, and then the oldest symbol left and
everything past *that* shifted back up. A card could move three symbols it never
mentioned, so most of the effort went on the bookkeeping rather than on the
relation the card showed. Now a card changes exactly one slot.

What leaves is the symbol in the landing slot, not the oldest. With nothing
moving, leaving by age would send new symbols into the slots in the same order
every lap — the answers would repeat with a period of the board size, and a
rhythm is a lot easier to learn than a board.

## Why this shape

The obvious way to speed up relational reasoning is to shorten the premises
until they fit in a second. That fails in a specific way: a task whose stimuli
keep a fixed meaning is learned as a lookup table, and a lookup table is no
longer loading what the task was chosen to load — the finding is Ackerman's, and
it is the reason consistent-mapping practice stops predicting ability.

So the rule here is that **no card contains its own answer**. The new symbol's
rank is its reference's rank plus the steps on the card, and where the
reference stands depends on the cards before it. Every card rewrites one slot of
the board you hold; keeping the board current is the work, and letting go of
the symbol that was replaced is part of it. A card never spans the whole board
on the axis it asks about, since "all the way up" would be an answer that needs
no board. The symbols themselves are
generated stroke by stroke and never repeat, so none of them can come to mean
anything. The animal set trades that away on purpose — see "What is on the
cards" below, which says what it buys and what it costs.

What that leaves is binding and updating under time pressure — holding a
structure of relations and revising it faster than it can be rehearsed
(Oberauer and colleagues on which working-memory functions predict
intelligence; Halford on relational complexity; Chuderski on what time pressure
does to the relationship between working memory and reasoning).

### What it is, named

**Relational updating.**

*Updating*, because the board outlives the card. It is laid out once at the top
of an episode and then revised one slot at a time for the rest of it, so what
is held is a set of bindings — which symbol is in which slot, on every axis —
and the job is keeping that set current while it is overwritten under you.
Letting go of the symbol that just left is as much of the work as taking on the
one that replaced it.

*Relational*, because the slot to revise is never named. It is addressed: a
reference symbol and a distance from it. You cannot act on a card at all
without already holding where its reference stands, so the relation is not
something the card asks about afterwards — it is the only route to the thing
the card changes.

**Not *visual*.** The marks are, and that is the one part of this the eye does:
after a card is read the picture is spent. What survives it is an ordered set
of slot assignments, and a slot is not a picture. Calling the task visual would
put the load in a modality it is not in, and would be wrong about the failure
mode too — you lose track of where something stands, not of what it looked
like. (The generated marks are unnameable by design, which blocks verbal
labelling of the *symbols*; it does not follow that the *order* is non-verbal,
and nothing here has tested that.)

**Not relational *integration*,** which is the neighbouring thing and is what
Syllogimous does. There the premises stay on the screen and the work is
composing a path between two of them; nothing has to be held that is not in
front of you. Here nothing is in front of you at all, and the work is keeping a
structure current rather than composing over one that is given. Updating and
relational integration come out as separable facets in the
individual-differences work, so this is not a quibble about wording — it says
which literature the task may borrow claims from, and it is the less flattering
of the two: the transfer evidence is thinnest for exactly the updating family.

That last point is worth holding against the next paragraph rather than
softening it.

**It is not a claim that training this raises anything.** Meta-analyses of
working-memory training find far transfer weak at best. What the design can
honestly claim is that it keeps the task at the edge of capacity and measures it
cleanly.

## Forgetting

Off by default. Without it a symbol stays in play for as long as no card lands
on its slot, and on a board of five that is twenty cards about one time in a
hundred — a placement nobody could still recall, asked about anyway.

**Forget after** sets a horizon in symbols. Once that many newer symbols have
arrived, a symbol is forgotten: it keeps its slot, so a card may still land
there and replace it, but no card is placed against it and no conclusion asks
about it. The opening board is learnt as one, so its symbols age together.

With a horizon, new symbols land on **forgotten** slots, at random among them,
and a symbol still held is never overwritten — it leaves only by ageing out.
Landing anywhere evicted a held symbol a third to a half of the time, so the few
symbols being held kept knocking each other out of the same slots. There are
always at least two slots it could land on: with one forgotten slot the answer
would be wherever that symbol was, so the oldest held symbol, the next to go
anyway, is added as a candidate. The cost is that the answer comes from fewer
slots than the board is wide, which is part of why a capped session keeps its
own best.

In **two dimensions and up** the board has `s^d` cells and only a handful hold
anything, so landing on a forgotten symbol's own cell kept every new symbol in
the few cells the opening board happened to use: the symbols did nothing but
replace one another. There a forgotten symbol leaves the board as soon as it is
forgotten, and a new symbol lands on any cell no held symbol is in, at random
among them — nothing is displaced, and the held symbols spread over the whole
board. Two symbols can then share a row or a column, so a step of zero on an
axis is a real step, and a relation conclusion is only ever asked about two
symbols that are some step apart. If the open cells ever all share one rank on
the asked axis, the oldest held symbols are added as candidates, as above.
Without a horizon nothing is forgotten, so a card still replaces the symbol in
its slot.

A capped session keeps its own best, one per cap, since the cap removes most of
what makes a long episode hard.

## Conclusion beats

Off by default. Turned up, some beats ask a question instead of dealing a card.
Nothing is placed and the board does not change, so a conclusion beat is the
one that only asks whether the board is still there — every other beat revises
it. Both kinds are answered **↑ true** or **↓ false**.

A **relation** asks whether one symbol really is that many steps from another.
The claimed step is drawn, never written: a count of pips under a forward
arrow, with the two symbols ordered so the arrow never has to point backwards.
A false claim is off by a real step in the same space — never by a direction
the axis does not have, and never by zero, which would be two symbols in one
slot and is not a claim the board can make.

An **analogy** asks whether the step between one pair is the same as the step
between a second. It needs a board of four: on three, the only two pairs with
the same step share a symbol, and "A is to B as B is to C" is a chain rather
than an analogy. Below four, every conclusion is a relation rather than a
dropped beat, so the rate you set is the rate you get whatever the span.

Two sliders. The first is the share of beats that are conclusions; the second
is the share of those that are analogies, so either at an end gives you only
the other kind. Half of each kind is true, drawn as the claim before the pairs
that state it, so neither key is the one to press when unsure.

The axis sits between the two relations it joins, in its own colour, with a
rule either side. Beside the card it would be a label on the question; between
the rows it is the thing the two rows are being compared along. A relation has
only one row, so the axis heads it instead.

Nothing on a conclusion card shows where anything stands, and nothing is
coloured as new. Where the symbols stand is the whole of what is being asked,
and all of them are already held.

A conclusion is answered from two options where a card is answered from as many
as the board is wide, so bits per second is not comparable with a session of
cards alone and the best-ever figure is kept apart — the same way a spoken
session and an animal session keep their own. Within a session a conclusion is
credited for the board it interrogates rather than for its two options, since
the same board has to be held either way; the guessing correction comes from
the two options, as it does everywhere else.

## Dimensions, and what picking one means

Picking a dimension used only to say which levels were *allowed*. The ladder
still began at 1D with three symbols and climbed through everything below it,
so choosing 3D and then playing 1D was not merely possible but the default —
which is not what choosing 3D looks like it means.

With **Climb from 1D** off, the chosen dimension is the floor as well as the
ceiling: the ladder is that dimension's spans and nothing else, and the span is
what rises and falls. On, it is a ceiling again and the whole teaching ladder
is in play.

## What is on the cards

Three stimulus sets, and the choice is a real trade rather than a skin.

**Generated marks** are the default. Each is three or four strokes on a 3×3
lattice, connected, spanning the lattice both ways, and at least two strokes from
anything held or just departed — measured up to all eight turns and mirrors, so a
mirrored twin never appears beside its twin. They never repeat, which is the
argument in the section above: nothing about a mark can be learned in place of
the order.

**Animals** are a fixed pool of 34 silhouettes, named and recognisable at a
glance. A picture with a name is encoded in one word, so almost none of the beat
goes on taking the symbol in and almost all of it on the order — which is the
point, and also why it is easier. They are drawings, not characters from a font:
SVG paths on the same kind of grid the marks use, so they scale with the size
axis and take the accent colour when they are the new one, exactly as a mark
does. Which also means they look the same on every machine, which an emoji
does not. It is the way in when the marks are the part that defeats you, and it
is honest about what it costs: the pool is small, so stimuli recur, and a fixed
set is exactly the consistent mapping that automatises. What it measures drifts
from relational load toward how good a verbal chain you can build.

So bits per second is **not comparable between the sets**. Every session record
carries the set it used, the best-ever figure is kept per set, and the archive
reads it as `raw.stimuli`.

**Pictures** are the far end: real colour photographs of everyday things —
fruit, animals, vehicles, objects — each with a name anyone would use. They are
the easiest to take in. They come from Wikimedia Commons, only under licences
that allow reuse (public domain, CC0, CC BY, CC BY-SA), and every one is
credited in the app under the setting, with its author, licence and source.

`tools/fetch-pictures.mjs` fetches them and `.github/workflows/pictures.yml`
runs it whenever `pictures/list.json` changes, committing 256px squares and
`pictures/pictures.js` (the list the page loads, credits included). The photos
are files in the repository, so the APK carries them offline. To replace a bad
photo, pin a Commons `file` for that name in the list, or add the bad one to
its `reject`, and push. A photo brings its own colours, so the new one on a
card stands in an accent frame instead of being tinted.

### Speaking the names

With **Speak the names** on, the animals and pictures are also said aloud: the
whole board in reading order when an episode opens, then each new symbol as its
card lands. Every utterance cuts off the one before, so speech never runs
behind the cards. The generated marks have no names and stay silent.

In a browser this is the Web Speech API. The Android app runs the site in a
WebView, which has none, so the APK carries Capacitor's native text-to-speech
plugin (`@capacitor-community/text-to-speech`) and the page asks for that first.

Hearing a word as well as seeing it is a second way in, so a spoken session is
recorded as spoken and keeps its own best score, apart from the silent ones.

## The walkthrough

The rules are three sentences long and still do not read well on paper, because
what they describe is a thing that changes. So there is a walkthrough — "How it
works" beside the start button, and offered by itself on a first visit.

It shows the same cards the session deals, untimed, with the list drawn **before
and after** each one and a sentence saying what moved and why. The list is
visible while the idea is new, then taken away — which is the task itself. Then
eight paced beats at 2.6 s, recorded nowhere, before the second and third
dimensions arrive the same way.

## The beat

A card is on screen for a slice of the interval — never more than half of it —
and then a **masking screen** takes its place: a scatter of the same kind of
symbols over the whole card, strokes for strokes and animals for animals,
because a mask has to be made of what it masks. It is there so the card does
not sit on the retina after it has gone, which is what keeps the order
something you hold rather than something you are still looking at.

An episode opens differently. The whole board is shown, and the **encoding
period** is how long for each symbol on it — a board of five gets five times
the period — never shorter than one interval. The board goes at 85% of that, so
there is a real gap before the first card.

### Three dimensions and four

From three dimensions up, the board and the cards are a glass box in true
perspective (`cube.js`), drawn the way Relational N-back draws its cube but
without its direction markers: a lattice of cells, its outer edges heavier
than the walls inside it and every line dimmer the further back it is, and
each symbol a small solid cube with its image on all six faces. What is
further away is smaller and higher; rank 1 on depth is the back, up and to the
right. The board numbers its ranks along three edges in the colours of their
axes. In four dimensions a symbol's cube is drawn at its size rank and tagged
with it, since perspective scales things too.

A box in perspective can put a symbol at the front over one at the back, and
the board is the screen whose only job is to be read, so its camera is turned
— a few degrees, never out of sight of the usual view — until no two symbols
stand closer than a cube's width; about half the boards need no turn at all.
Until this the box was an oblique wire drawing with no perspective, flat
symbols on drop lines over floor shadows, and the board was drawn flat with
depth as a tag, because that box hid symbols behind one another.

Standard mode fixes all three: 0.4 s visible, masked, and 1.5 s per symbol to
learn the board. Custom mode puts the exposure and the encoding period on
sliders and lets the mask be turned off. Both are worth knowing about when
reading a figure: an unmasked card is worth an afterimage, and a long encoding
period is a head start, so neither kind of session is comparable with one run
the standard way — the same caution the two stimulus sets come with, and for
the same reason.

## The ladder, and what holds you on it

Difficulty moves on three fronts, and the controller drives them together:

- **Pace.** Every answer moves the interval its own way, faster when right and
  slower when wrong, with the steps weighted so it settles at a target accuracy,
  stated above chance so it means the same at every size (80% above chance is
  87% right on a board of three, 83% on seven). It used to follow the last
  twenty answers' accuracy, which lagged and could slow down through a run of
  right answers.
- **Symbols.** 3 to 7 of them — how many are held, not which set they come from.
- **Dimensions.** Height, then width, then depth, then size — 1D to 4D.

When the pace is at its floor and you are still above target, speed has nowhere
to go and the level rises instead: symbols first, then a dimension, with the
symbol count dropping back when a dimension is added. At the ceiling and below
target it goes the other way. The ladder is ordered by what it makes you carry,
`d · log2(s)` bits, so every rung is more than the one before it.

The score is that same quantity over time — **relational throughput**, in bits
per second, discounted for guessing. It rises with pace, symbols and dimensions
alike, which is what lets one number follow you across levels that are otherwise
not comparable.

## Files

```
index.html    the page: settings, the stream, the results
model.js      the model, the glyphs, the controller, the score — no DOM
animals.js    the animal silhouettes, as path data, with their credit
test/run.js   node apps/rrt/test/run.js
```

`model.js` is separate so the parts that must be right can be tested without a
browser: that ranks stay a permutation on every axis, that a card moves nothing
but the symbol it places, that the new symbol lands at the reference plus the
steps, that answers come out even across the ranks and fall into no rhythm, that
no step count alone gives the answer, that pressing one key forever scores
exactly chance, and that the model is indifferent to which stimulus set fills
the cards.

## Credits

The animal drawings in `animals.js` are from
[game-icons.net](https://game-icons.net) ([the
repository](https://github.com/game-icons/icons)), by **Delapouite**, **Lorc**,
**Skoll** and **Caro Asercion** — the comment above each row says which. Their
path data is used unmodified under the [Creative Commons Attribution 3.0
Unported licence](https://creativecommons.org/licenses/by/3.0/), and the same
credit appears beside the setting in the app. Everything else here is the
repository's own.

## Storage

Everything under `rrt_prog`, `rrt_sett` and `rrt_theme`. This page shares an
origin with every other trainer in mindbuild, so **"Wipe data" removes those
three keys and nothing else** — `localStorage.clear()` here would take the whole
record with it.

The archive reads `rrt_prog` through `apps/archive/js/adapters.js`, the same way
it reads CCT: by storage snapshot, because this trainer has no export of its own.
It keeps the last thousand sessions.
