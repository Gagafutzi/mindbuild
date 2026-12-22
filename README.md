# mindbuild

Ten trainers, one record, one day's total — and a quota the desktop enforces.

```
apps/       the seven grafted in with git subtree, histories intact; rrt,
            which was written here; relations and listening, copied in
            from Chimera Hub, where they were written; aposner, a
            single page brought in and given the hub's look; vmt,
            Veridical Mapping, brought in as it was; and loci, Loci
            Span, written here
apps/more/  DorsalFlow, offered by the hub in its own box, not yet counted
shell/      the hub: a menu, a frame to run a trainer in, and the meter
gate/       the quota, and the window that holds you to it
tools/      the build
sketches/   probes rather than trainers: one page, one question, a number
```

## Why it is a shell and not a rewrite

Eight repositories were merged here by **moving** them. An Angular app, a Vite
app, and six pages of plain HTML, each still exactly what it was and each still
buildable on its own — Syllogimous still produces its Android APK from
`apps/syllogimous` without knowing this repository exists.

The alternative was one framework and one rewrite, and it was never close.
Seven working trainers are worth more than seven consistent ones, and the merge
that rewrites them is the merge that never finishes.

So the shared part is small on purpose: `tools/build-site.mjs` decides where
each app lands, and nothing else touches an app's source.

## What actually makes it one application

Not the menu. The meter.

The archive already had adapters that turn any of these storage formats into
minutes-per-day — that is the only code in this project that understands all of
them, and it already has to be right for the archive to be worth anything. The
shell hands it the same snapshots and reads the same numbers back:

```
a trainer's localStorage  →  apps/archive/js/adapters.js  →  minutes for today
```

That is the reason to put them on one origin. They shared an origin on GitHub
Pages already, which is why moving them here changed nobody's saved history:
localStorage is per origin, not per path.

The shell never writes to a trainer's keys, never injects script into a frame,
and never asks a trainer to report anything. A trainer that has never heard of
this page works here exactly as well as one that has — which is the whole
reason eight repositories could be merged in an afternoon.

## The two from Chimera Hub

Relation Algebra (`apps/relations`) and Listening Integration
(`apps/listening`) were written in
[Chimera Hub](https://github.com/Project-Chimera-Hub/ChimeraHub) and copied
here as they were, without history — they have no repository of their own to
graft from, so changes to them belong upstream first. Both keep the **Chimera
record format** under `chimera.<app>.record.v1`; the archive's
`readChimeraRecord` reads it, and the meter, the archive's "Read this browser"
and the gate's Firefox reader all find those keys by pattern, so they count
with no adapter of their own.

One change to Relation Algebra was made here first and is not in Chimera Hub
yet: **routes on a cube** (`apps/relations/routes.js`), poses walked on a
cube's surface, where going round a corner turns you. It is proposal 5 in
[`research/relation-algebra.md`](research/relation-algebra.md), built.

Listening Integration's spoken numbers are Dark's recordings from Relational
Integration Training, shipped in Chimera Hub with Dark's permission and with
the licence still to be confirmed — see `apps/listening/AUDIO-LICENSE`.

## Reading an app's history

Every commit from all eight repositories is here — 1100 of them — but

```bash
git log -- apps/rnb          # shows about seven
```

is not how to see them. `git subtree add` grafts the original history on as a
parent, and those commits carry their *original* paths: RNB's work is recorded
against `js/deck.js`, not `apps/rnb/js/deck.js`. The path filter finds only the
graft and what came after.

```bash
git log --follow -- apps/rnb/js/deck.js   # crosses the rename
git log <a commit from before the graft>  # the old history, from its own tip
```

Nothing is lost; it is indexed under the name it had at the time.

## Build

```bash
node tools/build-site.mjs        # → dist/, based at /mindbuild/
BASE=/ node tools/build-site.mjs # → dist/, at a domain root
```

One run, two sites. `dist/` is the hub; `dist/open/` is the same hub with the
gate taken out. See below.

`.github/workflows/pages.yml` is the only workflow that runs. Each app kept its
own when it was grafted in; GitHub reads workflows from the root only, so those
are inert history rather than eight competing deploys.

**Running it on this machine.**

```bash
node tools/build-site.mjs       # once, and after any change
node tools/serve.mjs            # → http://127.0.0.1:8080/mindbuild/
node tools/serve.mjs --open     # and open it
```

Loopback only, no dependencies, and nothing else has to be running. The gate
serves `dist/` too, on 8787, but that is the gate's server: it exists so a
day's quota can be met with no network, and it is there only while the daemon
is. `systemctl --user stop mindbuild-gate` takes the site down with it, and
reading the record should not require the thing that nags you to add to it.

Not `file://`. The build bakes its base into three files absolutely — the
shell's `data-base`, Precision's module `src`, Syllogimous's `<base href>` —
so opened from the filesystem the hub loads and those two trainers 404. Both
servers read that base back out of the build and mount there.

**Old engines.** The build also rewrites what an older browser cannot parse:

```bash
node tools/css-fallbacks.mjs dist --check   # the build runs this for real
node tools/test-css-fallbacks.mjs
```

The one that matters is `@layer`. It is Chrome 99, an at-rule a browser does
not know is discarded *with its whole block*, and 94% of a Tailwind 4
stylesheet is inside one — so DorsalFlow arrived as unstyled text on
QtWebEngine 5.15 (Chromium 87, which is what qutebrowser carries on 22.04).
The layers are flattened, which gives up a later layer beating an earlier one
on specificity and keeps everything else; the sheet already emits them in
order, so it survives.

Under that: `oklch()` and `color-mix()` are both Chrome 111. Tailwind already
writes a hex beside every `color-mix` of its own, so most needed nothing; the
rest get the first colour of the mix at full strength, and oklch custom
properties are rewritten to hex with the originals restated inside
`@supports (color:oklch(0 0 0))`, which a current browser takes and an old one
skips. The conversion is checked against Tailwind's own published hexes for the
same palette entries — worst channel off by 3 of 255.

**Nothing is fetched at play time.** The build ends by scanning its own output
for anything another server would have to answer for — scripts, stylesheets,
fonts, images, importmap entries — and fails if it finds one:

```bash
node tools/check-offline.mjs dist   # the build runs this for you
node tools/fetch-vendor.mjs         # fetch the libraries, once, to vendor/
```

This had been a promise rather than a fact. Three trainers loaded their
libraries from a CDN, so with the network off EWMT and 3D Rotation drew
nothing, and Precision lost its styling, its audio and its Performance chart
at once — three.js, Tailwind, Tone and Chart.js, none of them present. They now
sit in each app's own `vendor/`, the way `more/reader` has always carried jszip
and epub.js, and `tools/fetch-vendor.mjs` is where the versions are pinned.

An app with its own `vendor/` is an app that still works copied somewhere by
itself, which is the same reason it is `vendor/` and not `shared/`. The one
remaining outbound request is Google Analytics inside the Syllogimous fork; it
is `async` and fails silently, and `ALLOWED` in `tools/check-offline.mjs` says
why it is still there.

**Visit counts.** Set a repository variable `GOATCOUNTER` to a
[GoatCounter](https://www.goatcounter.com) site code and the deployed hub
counts page views, one per hub visit and one per trainer opened (`/#/rrt`,
`/#/syllogimous`, …). No cookies and no personal data. The snippet is added by
the build, not written into `shell/index.html`, so the source, a local build
without the variable, and the APK make no outbound request at all. The
trainers themselves are never touched.

## Sharing data

The hub's **Share your data** card lets a player save an anonymised file of
their Syllogimous answers and upload it through a MEGA file
request. Nothing is sent by the page itself. The code is a standalone,
reusable kit — [`shared/share-kit/`](shared/share-kit/README.md), which also
explains what the system is for and how to add it to another tool — and
`node tools/check-shared.mjs <folder>` validates and merges the uploads into
`mindbuild-dataset/`, which is ignored by git.

## Android

```bash
tools/build-apk.sh              # → apk/mindbuild-debug.apk
```

A new version is that command again. There is no app source to update: the APK
is `tools/build-site.mjs`'s output in a WebView, so rebuilding the site is
rebuilding the app, and `tools/apk/` holds only what Capacitor needs to wrap it.
Both generated directories there — `www/`, a copy of `dist/`, and `android/`,
scaffolded from `capacitor.config.ts` — are ignored rather than checked in, for
the same reason `dist/` is.

It is not a browser pointed at the Pages site. The whole site is copied inside
and it runs with the network off, which is the same promise the archive makes
about a USB stick in five years and is worth more on a phone than anywhere
else. That promise is now checked rather than assumed — see **Build** — because
for three trainers it had quietly not been true. It is also not gated: the build sets `APK=1`, which puts the **gate-free**
hub at the root, because on a phone there is no daemon to answer `127.0.0.1`
and no screen for one to hold.

Building needs a JDK and an Android SDK. If you have neither, do not install
them — push a `v*` tag, or press **Run workflow** on *Build APK* in the Actions
tab, and let the runner hand you the file. That is the point of
`.github/workflows/apk.yml`: it runs on request rather than on every push,
because an APK is not something anyone wants forty of.

The icon and splash are generated from `shell/favicon.svg`, so the mark on the
home screen is the mark in the tab.

The output is signed with the debug key: enough to install on your own phone,
not enough for the Play Store.

## Test

```bash
node test/run.js                 # the shell's meter
node apps/archive/test/run.js    # the archive's merge
node apps/relations/test/algebra.test.js   # Relation Algebra's engine
node apps/relations/test/routes.test.js    # and its routes on a cube
python3 gate/test_gate.py        # the gate's decisions, with no display
```

## The gate

A training quota your desktop enforces: under it, a window sits over the screen
with the trainers in it. It counts off disk — out of Firefox's own SQLite,
through the same adapters — because a rule enforced by the thing it is a rule
about is not a rule.

It never touches PAM or the greeter, so it is escapable, deliberately:
**Ctrl-Alt-F3 → `systemctl --user stop mindbuild-gate`** always works. See
[gate/README.md](gate/README.md) before installing it.

## The hub without the gate, at `open/`

The hub posts a heartbeat to `127.0.0.1:8787` so the gate knows a session is
live. On a machine with no gate installed nothing answers it, and to a privacy
extension a website reaching into the local network is a port scan — Port
Authority and uBlock's LAN list both stop it and say so. They are right to. The
request was never going to be answered on that machine anyway, so all it could
produce there was the warning.

So the build writes a second site beside the first:

```
dist/        the hub, gate wiring and all
dist/open/   the same hub, and nothing that talks to this machine
```

No heartbeat, no gate card, and no quota line — nothing set that number and
nothing is enforcing it, so a "12 min to go" would be a demand invented by the
page making it. The figure, the bar, the streak and the caps stay, because what
happened is true either way.

It is one generated file. `tools/build-site.mjs` takes `shell/index.html`, cuts
between the `gate:begin`/`gate:end` markers, sets `data-gate="off"`, and points
every asset at the parent directory — the same stylesheet, the same scripts,
the same adapters, the same eight trainers, not copies of any of them. Nothing
here can drift from the site above it, because there is nothing here to drift:
one attribute, and `shell/js/shell.js` reads it.

Same origin, so the same saved history. `mindbuild/` and `mindbuild/open/` are
one localStorage between them — train in either and the other has counted it.

The two are identical in every other respect, the look included.

## The look, and the background

Monospace throughout, wide-tracked caps for anything that announces itself,
desaturated sage on near-black, and not one rounded corner. It replaced Loosh —
Syllogimous's theme, ported by hand: crimson, 16px radii, a sigil behind it all.

Still no build step and still no webfont. The display face is whatever monospace
the machine already has, for the same reason the archive has neither: a page
that renders identically on a plane is worth more than one that renders slightly
better online.

The hierarchy is type, not colour. A heading is a heading because it is tracked
out to `.3em`, not because it is a different colour from the paragraph under it
— which is why the background can be swapped for any photograph at all without
the page falling apart.

**Appearance → Background → Choose image** does exactly that, and it is the one
setting here. The picture is downscaled to 2560px, re-encoded, and kept in
**IndexedDB** — deliberately not in localStorage, because that is where every
trainer's history lives and the quota there is shared between all of them. A
couple of megabytes of wallpaper is exactly what would push a Syllogimous
history of a thousand items over the edge. Nothing decorative gets to compete
with a record.

It never leaves the machine. There is nowhere for it to go: these are static
pages, and the gate-free one does not make a request to anything.

The default is drawn rather than photographed — three stands of firs, seeded and
rejection-sampled onto a sloped ground, with fog between them, as an inline SVG.
No request to anybody, nothing to license, nothing to go 404 in a year.

One thing is deliberately not sage: the eight colour dots on the trainer
cards. They are the same eight hues as the segments in the day's bar, and that
pairing is the only thing tying a card to its share of the day. They are data,
not decoration.

The archive wears this theme too — the same palette, the same type, the same
drawing behind it. It cannot import the stylesheet, because it is published as
its own repository with no build step, so the theme is a copy and `test/run.js`
holds the two files to the same values. Two pages one click apart that look
like two applications is the thing a shared look exists to prevent.

## Isomorph, and what removing it kept

Isomorph was the ninth trainer and the only one that arrived as a *build*
rather than as a repository: one 2.2 MB file, Angular compiled to nothing but
itself, with no source here to build it from again. It was a second build of
the **Syllogimous codebase** with a different set of modes switched on.

It is gone, because it stopped being a different set. Every one of its
twenty-nine modes is a Syllogimous mode now, written from source with its own
tests, so the bundle was offering a subset of the trainer next to it in the
menu — two cards for one thing, and the older one unrebuildable.

**What was removed is the trainer. What reads its records stays**, and the
distinction is the whole reason this repository has an archive. Because
everything here shares an origin and localStorage is per origin rather than per
path, Isomorph's page shimmed `localStorage` so every key it wrote landed under
`ISO/` — otherwise it would have opened onto the Syllogimous history, appended
its own questions to it, and served a progression model trained on two
different sets of modes. It would not have looked like a collision; it would
have looked like the app forgetting things.

`readIsomorph` in `apps/archive/js/adapters.js` takes that prefix off again and
reads what is underneath with the Syllogimous reader — same code, because it is
the same format — under its own source name and its own difficulty unit. A
level of 27 on Isomorph's modes is not a level of 27 on Syllogimous's, and the
archive's rule is that a difficulty never travels without what it was measured
in. The meter and the browser sweep still find those keys too.

So a file somebody exported in 2025, or a browser they still have, is still
months of their training and still reads. A record that stops being readable
when an app is retired is not a record.

One case the prefix could not cover: a backup Isomorph exported *itself* was
written from inside the shim, so the keys in the file come out plain and the
file is indistinguishable from a Syllogimous backup. The shim therefore kept
one key the app did not ask for, `SYL_APP`, which the app's own export swept up
with the rest — so the file says which app it came from, and the archive files
it under that app rather than under a guess.

## The archive is not a trainer

It is the record, it is a file, and the file is the point — nothing a browser
holds survives clearing site data. Time spent maintaining it is not training and
is never counted toward the quota: a quota that could be met by tidying is a
quota that will be.

## More trainers, not counted

`apps/more/` holds trainers the hub opens like any other but keeps in a box of
their own, below the nine: none has an adapter yet, so the meter cannot see
them and their minutes do not count toward the day or the quota. Writing one an
adapter is what moves it up into `TRAINERS` in `shell/js/shell.js`.

- `dorsalflow/` — a Vite app's built output: the page, one script and one
  stylesheet in `assets/`. There is no source for it here, only the build, so
  the script is kept pretty-printed (`assets/dorsalflow.js`) and edited in
  place. Its one addition is **AudioFlow**, a third program beside Motion
  Discrimination and 2-Step Memory: the same task by ear. A band of noise
  sweeps left or right across the head, carried by interaural time and level
  differences, inside stereo static, and the answer is which way it went. It
  runs on DorsalFlow's own machinery — the staircase, the 20-level table, the
  session record (`mode: "audio-flow"`), the history and the level matrix —
  with the staircase driving the sweep's level against the static. A level's
  noise percentage is the static's loudness and its drift speed is how far the
  sound travels, with the start point jittered from Level 5 so the endpoints
  stop giving the direction away. Its styles are in `assets/audioflow.css`,
  because the compiled Tailwind sheet holds only the classes the original
  source used. Headphones are needed. The phone layout is `assets/phone.css`,
  through `df-*` hook classes added to the bundle; every rule in it is inside a
  phone-width or touch-only query, so a desktop window lays out as before.

- `hallucination/` — Controlled Hallucination, a single page. It grew out of
  the Prophantasia Trainer (a coloured flash, then a blank field, on a loop),
  but prophantasia is one skill on the way rather than the goal: the page is
  about inducing visual hallucinations and steering them top-down. It opens
  with a primer — seeing as the brain's best guess, top-down prediction held
  in check by the bottom-up signal — and orders nine exercises by how much
  the screen still supplies: Afterimage (keep it, steer it, or the fire-kasina way with eyes closed), Fading (Troxler),
  Gaps (a faint object at the edge of vision that comes and goes — slow soft
  fades under once a second, or held steady while the user blinks fast — to
  be kept through every gap), Two readings (a Necker cube and a turning ball of dots), Noise (a seed
  faded out of static, or a word only), Flash (the original's Access and
  Projection, and Compose), Real or imagined (Perky's 1910 experiment run as
  a measure: imagine on a grey field while a faint real image sometimes
  comes and goes, then say which it was), Ganzfeld (an even field with pink noise and a
  journal) and Generate (an image from words alone). Each carries notes on
  what it induces, why, what you control and what to notice, and field
  notes from where the practice comes from — kasina meditation, Perky,
  tulpamancy imposition guides, Galton — with sources. Trial exercises
  are self-rated and keep a quiet difficulty whose ambiguity tiers (Loose,
  Defined, Exact) tighten slowly; Two readings measures control objectively,
  as dominance durations held on purpose against those watched passively.
  Flicker induction is left out on purpose: 8–12 Hz is the classic
  photosensitive seizure trigger. Kept under `hallucination.` in localStorage,
  carrying over anything saved under its old name.

GOATED n-Back, Adaptive Posner, Speed Memory × Schulte and Relational
Integration used to sit beside it and are retired. None had an adapter, so no
record anywhere reads their storage and nothing is lost from the archive.

## Research

`research/` holds notes that are not code. `emotional-control.md` is the
groundwork for a companion to Controlled Hallucination: emotion treated as
the same kind of controlled hallucination, of the body; what top-down
control of feeling can and cannot do; the practices that went furthest
(tummo, open presence and the startle reflex, method acting's sense memory,
directed facial action, metta's ordering); and an eight-rung exercise ladder
that mirrors the visual one, with its measures and the safety it needs.

`relation-algebra.md` is research towards Relation Algebra, with Syllogimous's
hardest modes as the floor: their weights, ceilings and unlock rows, the five
properties that make them hard, and twelve proposals that clear it, each
measured against a named mode. Among them: the fewest false premises (the
frustration index), rigidity from distances alone (Laman, Jackson–Jordán), a
dictionary that is an outer automorphism, relations as values in poses, routes
on a cube's surface (holonomy), either/or ranges with holes, global parity
(the Mermin–Peres square), and a group law derived from three of its products.
New materials (chords under PLR, kinship sections as D₄, ratios and the commas)
appear only as substrates, and what fell below the floor is listed with why.
`relation-algebra-checks.js` checks by brute force the claims the note works
out rather than quotes: `node research/relation-algebra-checks.js`.

`training-dose.md` asks what Syllogimous and Relational N-Back assume about how
practice works, starting from one question: would fewer premises and more volume
train relational integration better? It measures what Syllogimous really serves,
works out what an answer tells you about the step that went wrong, and ranks
changes by how likely each is to help, with the odds given so they can be argued
with. `node research/training-dose-checks.js` runs the calculations; add
Syllogimous's CSV export to see your own pace.

## Third-party art

One thing here was not written here: the animal silhouettes in
`apps/rrt/animals.js`, from [game-icons.net](https://game-icons.net) by
Delapouite, Lorc, Skoll and Caro Asercion, used under
[CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). The credit is carried
in that file, in [apps/rrt/README.md](apps/rrt/README.md), and beside the
setting that turns them on. Everything else is the repository's own.
