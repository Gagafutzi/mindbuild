# Training dose: fewer premises, more volume?

Notes on what the two relational trainers, Syllogimous (`apps/syllogimous`)
and Relational N-Back (`apps/rnb`), assume about how practice works, what
they actually serve, and what would probably serve better. Nothing in either
trainer was changed for these notes.

Statements here are of three kinds, and each says which it is:

- **measured** on items the real generators build (`apps/syllogimous/progression/dose.ts`);
- **calculated** from the trainers' own constants (the script below);
- **bets**: judgements, given as probabilities so they can be argued with.

```bash
node research/training-dose-checks.js                # the calculations, under a second
node research/training-dose-checks.js history.csv    # the same, then your own pace
```

## In short

- **Shorter items do not give more volume by themselves.** Reading and
  answering cost time per item, so on Syllogimous's own time model a
  two-premise item gives 2.2 joins a minute and a five-premise item 4.3. (A
  join is one premise linked to something you already hold.) Shorter items in
  the same format are a coin toss against today's version: 0.53.
- **What short items do give is knowing which step went wrong.** When all you
  are told is right or wrong, a one-join item says 3.6 times as much about
  that per minute as a four-join one. That is the best case for fewer
  premises. Marking the steps of the longer item closes the gap and keeps
  twice the joins.
- **The clearest fault is in the explanations.** When you miss a question in a
  set, the explanation opens only if the *last* question was wrong, and then
  usually works through the *first*. At most 39–52% of such misses are
  followed by an explanation that deals with them. Opening it on any miss is
  one condition, and would make that 78–100%.
- **One target for every length confuses two things.** A flat 80% asks for
  60% success on the single step of a one-join item and 92% on each step of a
  six-join item. Length and step difficulty move together, so the app cannot
  tell which of them helps.
- **The low-premise, high-volume trainer already exists: it is Relational
  N-Back.** What it lacks is change in the relation, because its ladder raises
  the pace first.
- **Best bet: five Syllogimous changes together, 0.73.** The five cannot be
  told apart one by one (0.59–0.60 each), so start with the cheapest, which is
  the explanation.
- All of this is about getting better at *new relational problems*. Raising
  general ability is a different claim, and 10–20% likely for any design.

## What the trainers assume, and what they serve

Both aim at about 80% right, on the view that practice is worth most at the
edge of what you can do. Both therefore model how *hard* an item is, and
neither has any notion of how much it *teaches*. Syllogimous's own notes leave
the question open (`progression/advancement.md`, "What `targetP` should be"
and "Session shape").

Measured, without a clock, which is Syllogimous's default:

| Level | Modes | Premises | Right | Joins a minute | True/false | Several questions | Right answers that were lucky | Misses in a set explained, at most (if any miss opened it) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 4 | 9 | 2.3 | 80% | 2.4 | 44% | 36% | 9% | 52% (100%) |
| 6 | 18 | 3.1 | 81% | 2.8 | 46% | 33% | 11% | 42% (89%) |
| 8 | 31 | 3.8 | 82% | 2.7 | 52% | 40% | 14% | 39% (82%) |
| 10 | 33 | 4.6 | 84% | 2.6 | 50% | 41% | 13% | 43% (81%) |
| 12 | 39 | 4.9 | 86% | 2.4 | 44% | 33% | 9% | 39% (78%) |

Joins a minute use the app's time model, which is generous: it allows 61
seconds at level 8, and a real account recorded in `utils/ability.utils.ts`
had a median of 37 seconds over 215 untimed answers, at levels not recorded
there. So read that column for its shape. Three things stand out:

- **Items are already short.** Difficulty comes from modifiers more than from
  length.
- **Climbing adds no joining per minute.** Items get longer and slower at the
  same rate.
- **High up, items get easy.** At level 12, 18 of 39 modes are served above
  90% right.

Relational N-Back asks one judgement every 5 seconds, quickening to 3, on up
to three axes, and marks every axis every time. Its ladder raises the pace
first, then rotation, then N, and brings in relations between streams last.
Syllogimous treats the clock as a last resort. The two trainers hold opposite
theories of time pressure; the bets below favour Syllogimous's.

## The example, tested: fewer premises, more volume

**Does it give more volume?** Calculated, for a plain chain:

| Premises | 2 | 3 | 4 | 5 | 6 | 8 | 10 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Seconds an item | 27 | 37 | 46 | 56 | 65 | 84 | 103 |
| Joins a minute | 2.2 | 3.3 | 3.9 | 4.3 | 4.6 | 5.0 | 5.2 |

Short items win on volume only if solving time grows much faster than length:
three premises match six once it grows as about n^1.6. Nobody has checked that
on real answers, and it can be checked today: **Progress → Export CSV** in
Syllogimous, then the second command above. It compares the shortest and
longest length you have played in each mode.

**What does a short item give, then?** Information about the step. Bits a
minute about which steps went wrong, everything served at 80% right:

| Feedback | 1 join | 4 joins |
| --- | --- | --- |
| True/false, right or wrong only | 0.72 | 0.20 |
| Constructed answer, right or wrong only | 1.50 | 0.53 |
| True/false, explanation read closely after a miss | 0.72 | 0.96 |
| True/false, every step marked | 2.16 | 2.29 |

On a verdict alone, short items tell you about three times as much: 3.6 times
for true/false, 2.8 for constructed answers. Mark the steps and the two are
level, while the longer item still gives twice the joins. So the advantage of
short items is an advantage of feedback, and feedback can be had without
giving up length. (Time spent reading an explanation or marking steps is not
counted, which flatters the last two rows.)

**What do the studies say?** They point both ways.

For low load:

- The nearest thing to transfer in relational integration came from training
  that *lowered* load. A law-school admission course that taught students to
  break problems into pieces and write down the steps improved accuracy on an
  unfamiliar integration task (group × time, p = .008). It was not randomised:
  25 students on the course, 24 matched students who were not preparing
  (Mackey et al. 2015).
- Reasoning ability goes with handling one relation about as closely as
  handling several (Chuderski 2019, 2022). In Li & Birney 2026 the
  correlations run .27, .32, .31 on one measure and .35, .28, .27 on the other
  as complexity rises, though they cite earlier studies that found complexity
  did matter. Either way this says where people *differ*, not what practice
  *changes*. The same leap was made for n-back, and mostly failed.

Against:

- Where ways of setting difficulty were compared directly, the choice did not
  matter and nothing carried over: 130 adults (von Bastian & Eschen 2016) and
  201 children (Lau et al. 2025).
- Simple associations learnt under a higher memory load were learnt more
  slowly but *kept* better (Collins 2018; Rac-Lubashevsky et al. 2023).
- Adaptive training beat fixed difficulty on one untrained memory task
  (Flegal et al. 2019).

**Verdict:** 0.53 for shorter items alone, and 0.56 with constructed answers,
which is the idea at its best. It is a good idea for a different reason than
volume, and it pays most when that reason is built in directly (0.73, below).

## What limits carry-over: six candidates

*Carry-over* here means getting better at relational problems in structures
and wordings never practised. That practice in these trainers produces any at
all: about 0.35. The credences below divide up that case, since in the other
one no design matters.

| What is scarce | Credence | For | Against |
| --- | --- | --- | --- |
| **Knowing which step failed** | 0.25 | feedback works better the more it says: d = 0.24 for bare reward or punishment, 0.46 for corrections, 0.99 for the most informative kind (435 studies, Wisniewski et al. 2020) | those are school outcomes, not transfer; people also learn hard discriminations with no feedback if easy trials are mixed in (Liu et al. 2012) |
| **Spare capacity to notice the structure** | 0.25 | the course above lowered load, and carried over | not randomised; difficulty made no difference in the two trials above |
| **Variety, so the skill comes loose from its wording** | 0.20 | varied content helped task switching carry over (Sabah et al. 2021); variability helps generalisation broadly (Raviv et al. 2022) | too early it hurts: people combined two learnt rules better after blocked than interleaved practice, 47 of 58 against 36 of 60 (Dekker et al. 2022) |
| **The number of joins made** | 0.12 | ordinary practice effects | n-back gives thousands of updates, with at best a small average effect on reasoning (Au et al. 2015) |
| **Spacing and effort, so it lasts** | 0.10 | the same training over 20 days beat 2, 5 and 10 days (Wang et al. 2014); the two memory-load studies above | the 20-day result is one-tailed, p = .038 |
| **Demand that stretches capacity** | 0.08 | Flegal et al. 2019 | the two trials above |

A sceptical frame fits most of these results: training teaches *routines*,
which carry over only to tasks that can use the same routine (Gathercole et
al. 2019). On that view the aim is not to stretch capacity but to teach
routines that many relational problems share, such as breaking a problem down,
integrating as you read, and checking the weakest link.

## What to change

Each cause above gives a chance that a change helps if that cause is the real
limit. Weighting by the credences gives the chance that it beats today's
version minute for minute. The range comes from redrawing the credences
around these values.

| Change | Chance | Range | Cost |
| --- | --- | --- | --- |
| **Syllogimous** | | | |
| 1. Explain the question that was missed | 0.59 | 0.54–0.66 | small |
| 2. Several questions per item, at different lengths | 0.59 | 0.54–0.65 | medium |
| 3. Aim per step, and spread the difficulty | 0.59 | 0.55–0.63 | medium |
| 4. Ask which step failed | 0.59 | 0.53–0.66 | medium |
| 5. Few structures a session, in short runs | 0.60 | 0.56–0.64 | medium |
| **1 to 5 together** | **0.73** | 0.65–0.79 | |
| Shorter items, same format | 0.53 | 0.42–0.64 | small |
| Shorter items, constructed answers | 0.56 | 0.44–0.67 | small |
| Harder items all round | 0.40 | 0.31–0.50 | small |
| **Relational N-Back** | | | |
| 6. Vary the relation before raising the pace | 0.56 | 0.52–0.62 | medium |
| 7. Use it to drill the relation Syllogimous is about to use | 0.54 | 0.52–0.57 | small |
| Raise the pace first (today) | 0.46 | 0.40–0.52 | none |

These are judgements put through arithmetic. The range shows how much the
answer leans on the credences; it does not make them right. They are in
section 6 of the script, to be edited and run again.

### Syllogimous

1. **Explain the question that was missed.** In `services/game.service.ts` the
   explanation opens on the last question's verdict. Miss the first and get
   the last right, and none opens. Miss the last, and in most modes what opens
   is the item's one derivation, headed "This explains the first conclusion of
   the item". Two halves to the repair:
   - open it when *any* question was missed, which alone about doubles the
     share of misses explained;
   - give each question its own explanation in the five modes where later
     questions mostly go unexplained: both 3D Direction modes, Deictic
     Relations, Anchor Space and Nested Spaces. `missedReview` in
     `utils/review.utils.ts` then shows exactly the ones missed.
2. **Several questions per item, at different lengths.** Put a one-join
   question beside the long one. Missing the short one means a premise was
   misread; missing only the long one means the chain broke. That locates the
   error without a word of explanation. Prefer constructed answers: at four
   joins one says 2.7 times what a true/false verdict does, and *generating*
   answers to distant analogies prompted relational thinking on an unrelated
   task where judging them did not (Vendetti et al. 2014).
3. **Aim per step, and spread the difficulty.** For steps that are each 85%
   right, a true/false item should come out at 93% with one join, then 86, 81,
   76 and, with six, 69%. Then draw around that at random, say half easier, a
   third on it and the rest harder, instead of always serving the one nearest
   the aim. Randomised difficulty trained as well as adaptive in von Bastian &
   Eschen, it breaks the loop in `progression/pending.md` where a player is
   served items that are too easy and stays there, and it turns everyone's log
   into an experiment.
4. **Ask which step failed.** After a miss and before the explanation, ask for
   the first join again. The worst case is that it costs time and the number
   of joins turns out to be what matters.
5. **Few structures a session, in short runs.** At level 8 the draw is over 22
   tickets, so in twenty minutes a day a player meets each structure 6 to 10
   times a week, scattered. Pick four to six a session, run each three to six
   times with the wording changing, then mix them. End mixed, because mixing
   is what teaches telling similar kinds apart (g = 0.42 overall, Brunmair &
   Richter 2019).

### Relational N-Back

6. **Vary the relation before raising the pace.** Up is always up, so the
   judgement itself should become automatic with practice and leave memory
   updating as the load, which has little to show for carrying over. Moving
   rotation and the cross-stream relations ahead of the interval keeps the
   relation as the thing being worked on.
7. **Use it as the short-item trainer it already is.** It returns 13 to 22
   bits a minute about which judgement went wrong, against 0.3 to 1.2 in
   Syllogimous (calculated, at Syllogimous's most generous). Five minutes on a
   relation, then Syllogimous on structures built from it, is the example that
   prompted these notes, using what is already here. It only fits the spatial
   modes, which is why the bet is small.

Checked and already right: wrong answers that catch a real mistake. The lures
in Relational N-Back answer a miscounted lag, and in the Syllogimous modes
looked at (the linear ones, Direction, Distinction) false claims are
reversals, near misses and swapped axes.

## What would settle it

| Prediction | Chance |
| --- | --- |
| Your own export shows longer items giving more joins a minute in most modes | 0.80 |
| After change 1, the next item on a structure just missed is right more often than now | 0.65 |
| After change 6, N-Back scores drop at first and Syllogimous's spatial modes improve more than its others | 0.55 |
| Any design here raises a general reasoning test over a good control group | 0.10–0.20 |

If harder items win on held-out problems, the main argument here is wrong:
demand was the limit after all.

**The experiment.** Assign *structures*, not weeks, to two regimes, in matched
pairs, with equal minutes for each. Measure every structure before and after
on twenty fixed items with constructed answers that practice never serves.
Calculated, for an 80% chance of seeing a real difference:

| 12 pairs of structures, 20 items each time | Smallest difference that would show |
| --- | --- |
| One person, true/false | 1.8 levels |
| One person, constructed answers | 1.3 levels |
| Ten people, constructed answers | 0.4 levels |

One person can therefore rule out a large difference and no more. "I saw
nothing" from a single player means "not huge". The difference between the
regimes above is probably smaller than that, so it takes about ten players
willing to share their exports.

## Two leads from outside these trainers

- **DorsalFlow's rotation stays at threshold.** Its staircases settle at 75%
  right, and in rotation each block starts from your last threshold, without
  the easy run-in of a standard block. Long training at threshold makes visual
  learning *more* specific to the place trained (Hung & Seitz 2014), and easy
  conditions generalise where hard ones do not (Ahissar & Hochstein 1997).
  Mixing in easy trials would be a cheap hedge.
- **The transfer probe has no page.** `apps/probe/forms.js` holds fixed forms
  for measuring untrained problems, and nothing shows them to anyone. It is
  the only before-and-after measure of carry-over here. Until it runs, none
  of the bets above can be scored.

## How far to trust this

- **Measured** numbers come from 40 items per mode per level, for a player
  whose level is known to within about 0.8. An explanation counts as dealing
  with a question if it names everything the question asks about, which is
  generous, so the true share is lower than the one given. Modes whose
  premises are drawn, or name nothing, are left out of the joins.
- **Calculated** numbers inherit the app's time model, and treat an item as a
  chain of equally hard steps.
- **Bets** are one reader's judgement. No study found compares fewer premises
  with more volume directly in relational integration, which is the question
  that started this.
- Most trials of this kind of training find nothing. The closest one to these
  trainers, six weeks of relational training against n-back in 107 children,
  found no difference on any outcome (Cummins et al. 2026, a preprint).

## Sources

Full text, the passages used here:

- Chuderski 2022, [Fluid intelligence emerges from representing relations](https://doi.org/10.3390/jintelligence10030051)
- Dekker, Otto & Summerfield 2022, [Curriculum learning for human compositional generalization](https://doi.org/10.1073/pnas.2205582119)
- Gathercole, Dunning, Holmes & Norris 2019, [Working memory training involves learning new skills](https://doi.org/10.1016/j.jml.2018.10.003)
- Lau et al. 2025, [Does working memory training in children need to be adaptive?](https://doi.org/10.1111/cdev.14180)
- Li & Birney 2026, [Relational integration and attentional control are crucial to fluid intelligence together but not alone](https://doi.org/10.3390/jintelligence14010008)
- Mackey, Miller Singley, Wendelken & Bunge 2015, [Behavioral and brain changes associated with practicing reasoning skills](https://doi.org/10.1371/journal.pone.0137627)
- Sabah, Dolk, Meiran & Dreisbach 2021, [Enhancing task-demands disrupts learning but enhances transfer gains](https://doi.org/10.1007/s00426-020-01335-y)
- Wang, Zhou & Shah 2014, [Spaced cognitive training promotes training transfer](https://doi.org/10.3389/fnhum.2014.00217)
- Wisniewski, Zierer & Hattie 2020, [The power of feedback revisited](https://doi.org/10.3389/fpsyg.2019.03087)

Abstract only:

- Ahissar & Hochstein 1997, [Task difficulty and the specificity of perceptual learning](https://doi.org/10.1038/387401a0)
- Au et al. 2015, [Improving fluid intelligence with training on working memory](https://doi.org/10.3758/s13423-014-0699-x)
- Brunmair & Richter 2019, [Similarity matters](https://doi.org/10.1037/bul0000209)
- Chuderski 2019, [Even a single trivial binding of information is critical for fluid intelligence](https://ideas.repec.org/a/eee/intell/v77y2019ics0160289619301783.html)
- Collins 2018, [The tortoise and the hare](https://doi.org/10.1162/jocn_a_01238)
- Cummins, Meijer, Cassidy & De Houwer 2026, [A failure to find effects of relational operant training](https://doi.org/10.31234/osf.io/cauvz_v1)
- Flegal, Ragland & Ranganath 2019, [Adaptive task difficulty influences neural plasticity and transfer of training](https://doi.org/10.1016/j.neuroimage.2018.12.003)
- Hung & Seitz 2014, [Prolonged training at threshold promotes robust retinotopic specificity](https://doi.org/10.1523/jneurosci.0745-14.2014)
- Liu, Lu & Dosher 2012, [Mixed training at high and low accuracy levels](https://doi.org/10.1016/j.visres.2011.12.002)
- Rac-Lubashevsky et al. 2023, [Neural index of reinforcement learning predicts improved retention under high working memory load](https://doi.org/10.1523/jneurosci.1274-22.2023)
- Raviv, Lupyan & Green 2022, [How variability shapes learning and generalization](https://doi.org/10.1016/j.tics.2022.03.007)
- Vendetti, Wu & Holyoak 2014, [Far-out thinking](https://doi.org/10.1177/0956797613518079)
- von Bastian & Eschen 2016, [Does working memory training have to be adaptive?](https://doi.org/10.1007/s00426-015-0655-z)
