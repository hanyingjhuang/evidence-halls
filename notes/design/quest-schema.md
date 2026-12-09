# How a quest works, and what the gate will not let through

A quest is one file under `src/quests/`. It is data, not code. The engine reads
it and builds a room; `tools/gate.js` reads the same file and refuses it if the
puzzle does not hold. Write the quest, run `node tools/gate.js`, fix what it
names, and only then look at the room.

## The idea

The student is not looking for answers that are hidden in the room. The room
holds no answers. It holds materials, methods, people, and a question. The
student decides what to run, and most of what they can run will not settle
anything — not because it fails, but because the design cannot separate the
possibilities on the table. Choosing a design that can is the whole exercise.

## The shape

```js
export default {
  id, hall, door, title, subtitle,
  client: { name, is, asks },
  room:   { shell, light, dress },
  budget: { credits, label, topup },

  hypotheses: { h_id: { family, text } },   // what the case could be
  families:   { fam_id: { truth, ask } },   // one true answer per question

  samples: [ { id, name, what, cost, note } ],
  assays:  [ { id, name, needs, cost, note, blank } ],
  arms:    [ { id, name, note } ],          // what you compare against

  runs: [ { sample, assay, arm, shows, rules, supports, why, where } ],

  items: [ { id, name, at, is, art, look, bench, opens } ],
  cast:  [ { id, name, role, at, body, says, asks } ],
  board: { title, intro, mentor, voice, slots, reply },
  paper: { authors, title, journal, year, vol, pages, pmid, note }
};
```

## The three columns

An experiment is a sample, a method, and a comparator. The third is the one
students leave blank, and leaving it blank is the commonest way to produce a
true result that decides nothing. The engine answers a design in one of three
ways:

- **A written result.** The combination is in `runs`. `shows` is the readout,
  in numbers; the reading is the student's job. `rules` lists the possibilities
  the result contradicts, `supports` the ones it backs.
- **A refusal.** The method cannot be run on that material, so the lab says so
  and charges only for the material.
- **An honest non-result.** Anything else. The engine says what the design
  cannot separate and gives no figure, because a figure nobody measured is a
  fabrication.

T01 has 378 combinations, 21 of them written, 8 of them necessary. Nine of the
written ones settle nothing. That ratio is deliberate and the gate enforces it:
a design where every experiment pays off teaches the opposite of research.

## Grading is elimination

A verdict is right when the cited runs **contradict every rival** and **support
the answer**. Picking the right sentence is not enough, and neither is ruling
everything out without evidence for what remains. The supervisor's replies are
specific: she names which rival is still standing, or which of the student's own
runs contradicts what they just wrote. A wrong attempt costs nothing but the
count, and the reasoning behind each wrong answer is withheld until the case is
settled.

## Hints behind clues

Nothing in a room gives evidence. A thing gives you somewhere to look: its
`opens` makes a sample or a method available, and that is all. People work the
same way, and asking costs credits, so a question is a choice like an experiment
is. The gate fails any item that tries to hand over a finding.

Nothing marks what to do next. No second-look pins, no waypoint, no count of
things unseen, no minimap state. Which thing to examine next is the question the
room is asking, and the game does not answer it. The guide, when asked, states
which explanations are still standing and asks what would distinguish them.

## One budget

Questions and experiments draw on the same credits. The cheapest honest route
through T01 costs 23 of 30, so a thoughtful student finishes with a little room
and a scattershot one does not. Running out never shuts anyone out: the
supervisor tops it up, and the closing record says how many credits were spent
and how many runs settled nothing.

## What the gate proves

Before a room is ever built, `node tools/gate.js` checks that

- every family has one true answer and at least two rivals;
- every rival is contradicted by some result the student can obtain;
- the true answer is positively supported by one;
- **each verdict has at least two independent routes**, so there is no single
  key sequence;
- the cheapest route fits the budget, and does not fit it too easily;
- the option space is at least twenty times the necessary runs, so the puzzle
  cannot be brute-forced;
- at least three in ten written results settle nothing, and each says why;
- no board option text contains a number, which would put the finding in the
  question;
- **every result carrying a number carries the sentence from the paper it came
  from**;
- every method can actually be run on the material its written result uses;
- the room has exactly one bench, and someone can top the budget up;
- every `shell`, `light`, `is` and `art.kind` the quest names is really implemented in
  the engine, because each of those lookups falls back to a default instead of throwing;
- the cheapest honest route leaves at least an eighth of the budget unspent, so one
  wrong turn does not force a trip to the supervisor;
- each family has two independent routes, unless it declares `sole` with the reason.

## Scientific accuracy

Every number comes from the full text of the paper named in `paper`, read before
the quest was written, and names the section it came from in `where`, which the
student sees under the result. The locator, not the sentence: the passages would
be thousands of words of someone else's copyrighted text bundled into the build,
and a section name sends a student who wants to check to the right place. The
rival explanations are real misreadings of that paper, not invented errors. A
quest whose paper has not been read in full does not get written.
