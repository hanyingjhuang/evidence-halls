# What a quest file holds, and what the gate will not let through

A quest is one file under `src/quests/`. It is data, not code: the engine reads
it and builds the room. `tools/gate.js` reads the same file and refuses it if
the puzzle does not hold. Write the quest, run `node tools/gate.js`, fix what it
names, and only then look at the room.

## The shape

```js
export default {
  id, hall, door,              // where its door is
  title, subtitle,
  client: { name, is, asks },  // who is waiting, and the question in their words
  room: { shell, light, dress },
  cast:  [ { id, name, role, at:[x,z], body, says:{ open, mid, done, ...keys } } ],
  items: [ { id, name, at:[x,z], is, art, look, gives, needs,
             again: { has, text, gives } } ],
  clues: { id: { name, line } },
  turns: [ { id, who, needs, ask, options:[ { text, ok, gives, says, back } ] } ],
  board: [ { id, ask, reply, options:[ { id, text, ok, why, nudge } ],
             support, supportAsk, enough } ],
  paper: { authors, title, journal, year, vol, pages, pmid, note }
};
```

`is` picks the furniture that holds a thing: `poster` `chart` `paper` `screen`
`cloth` `card`. `art.kind` picks what is drawn on it: `big` `funnel` `rows`
`bracket` `forest` `curve` `scatter` `cyto` `quote` `badge`. The two are
independent, so a new quest combines them rather than writing canvas code.
`art.then` is the face the thing shows once its second reading has happened.

## Hints behind clues, clues behind hints

A thing's `look` is what anyone walking past would see. Its `again.text` is what
the same thing says once the investigator holds `again.has` — and that is
usually where the evidence is. The poster says 81%. Only after the investigator
knows that 92 people enrolled does the same poster say that 81% counted 75.

Three rules keep that from becoming a maze:

- A second reading needs the thing to have been **looked at once** and the key
  to be **in hand**. A thing cannot gate its first and second look on the same
  key; the gate fails that, because the second text would show first.
- A thing with a second reading left to give is marked `!` in the room, on the
  minimap, and in the line under the compass. Nobody has to re-check sixteen
  objects by hand.
- `needs` hides a thing's meaning, never the thing. A gated thing still shows
  its name and says, in character, that it means nothing yet.

## The board

Each question takes an answer **and** its evidence, handed over together and
graded once. Three rules:

- `enough` is strictly less than `support.length`. Several different sets pass,
  so an investigator who reasons correctly is not rejected for citing one card
  rather than another. The gate fails a board where only one set works.
- Every wrong option carries a `nudge`, which is what the client says when it is
  handed over — a question that points at the hole, never the answer. `why`, the
  reasoning, is withheld until the case is settled.
- `reply` is what the client says when that question is answered. It belongs to
  the question, not to the person, so the replies follow the argument.

A wrong answer costs nothing but a `tries` count, which trims the experience
awarded. The nudge is usually the clue.

## Every clue carries weight

The gate fails a clue that backs no answer and opens nothing. A clue exists to
support a verdict (`board[].support`) or to open a second reading or a
conversation (`needs`, `again.has`). Anything else is decoration, and decoration
in a puzzle reads as a lead.

## Length

Fifteen to thirty minutes is the target, and it is a consequence, not a setting.
T01 reaches it with 16 things, 6 of which have a second reading, 8 conversations
and 3 verdicts: about 41 deliberate actions and 4,500 characters of Chinese.
The gate reports those counts. It does not claim a number of minutes, because
only playing it says that.

## Scientific accuracy

Every number comes from the full text of the paper in `paper`, read before the
quest is written. The traps are real misreadings of that paper, not invented
errors. A quest whose paper has not been read in full is not written.
