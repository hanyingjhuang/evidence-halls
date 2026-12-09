# How a quest is built

One door, one quest. A quest is data: the room it dresses, the people in it, the things that can be
examined, and the board where the investigator states a verdict. The engine reads it; nothing about a
quest is coded by hand.

## The shape

```js
export default {
  id, hall, door, title, subtitle,
  client: {name, age, is, asks},        // who asked, and the question in their own words
  room: {shell, light, dress},          // which room template and how it is dressed
  cast: [{id, name, role, at, body, says}],
  items: [{id, name, at, is, look, gives, needs, again}],
  clues: {id: {name, line, worth}},     // what a player can hold
  turns: [{id, who, needs, ask, options}],
  board: {ask, options, support, traps},
  paper: {authors, title, journal, year, pmid}   // shown only after the board is answered
}
```

## The rules the gate enforces

1. **Two ways in.** At least two different orders of examining items reach every clue the board
   needs. A quest with one path is a corridor, not an investigation.
2. **No guessing.** The board's correct option alone does not pass. The investigator must also
   select the clues that support it, and those clues must be in hand.
3. **Every clue is reachable** from the quest's start, and **every trap is recoverable** — a wrong
   answer costs a turn and a correction, never the quest.
4. **No orphan text.** Every clue is given by some item or turn; every `needs` names a clue or flag
   that something else gives.
5. **A wrong verdict never passes**, including the one a careless reader would pick.

## Hints behind clues, clues behind hints

An item's `look` is what anyone sees. Its `again` is what the same item says once the investigator
holds a particular clue — the second look is where the hint lives. So a clue opens a hint, and that
hint points at the item whose first look was meaningless. The gate checks that every `again` has a
`needs` that something else can give, and that no `again` is the only source of a board clue: a
player who misses it can still get there another way.

## Length

Fifteen to thirty minutes is a consequence of the content, not a setting: roughly 14 to 20 examines
and turns, each with 40 to 90 characters of Chinese to read, plus one board that is re-answered once
on average. The gate reports the count and the reading time per quest so the figure can be checked
rather than asserted.

## Credit

Each quest rests on one published study. The credit is shown when the board is answered, never
before — knowing which paper it is would give away the answer. The science in the quest is the
paper's; the people, the village, the dates and every number attached to a named character are
written for teaching and are not the paper's data.
