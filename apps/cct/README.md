# CCT
CCT Cognitive Control Training A stream of numbers is spoken aloud. Apply the selected arithmetic operation to consecutive numbers and enter your answer before the next one arrives. Speed adapts to your performance.
[link](https://scottshadow56.github.io/CCT/)

## Prospective memory (added in mindbuild)

An optional second task, in the "Second task" card: short instructions to
press a letter later ("Press K at 08:19", "Press K in 40 s", "The next 7 you
hear: press K") appear at unpredictable moments and disappear, with nothing to
remind you when they are due. Settings for the kind of instruction, how many
are held at once, the longest wait, keys per instruction, the response window
(symmetric or not) and how long each stays on screen; the countdown can be
hidden and looked at with Tab.

Letters typed during a session go to the instructions, never into the answer
box. Every letter out of place is scored, and the results add instructions
carried out, the timing of the hits, keys out of place, and accuracy with an
instruction held against with none. The session's history entry carries the
summary (`pm`), the settings (`pmSettings`) and, on the latest five, the log
(`pmLog`).

The engine is `../shared/prospective.js`, shared with aPOSNER. The countdown
now reads a play clock that leaves pauses out to the millisecond, which the
"at 08:19" instructions need; it used to lose the part-second a pause cut off.
