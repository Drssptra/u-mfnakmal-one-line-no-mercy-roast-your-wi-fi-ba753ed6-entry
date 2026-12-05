# Strategy — Gaslighter Bars

Gate verified in kit `competition.yaml`: `/output/entry.txt` must be UTF-8,
1–180 characters, not only whitespace, single line in practice. Judge is a
comedy-club booker weighing, in order: roasts own Wi-Fi's betrayals, lands a
precise recognisable burn, surprise, sharp to say aloud in one breath, and
worth repeating at dinner.

## Angle

Most entries will say "my Wi-Fi is slow / drops / lies about bars" flatly.
The fresh frame here is relational: the Wi-Fi as a *gaslighter*. That one
word reframes every familiar failure as manipulation, which gives the line
surprise before the specifics even land, and it sets up a twist ending that
only works inside that frame — the victim apologises to the abuser.

## Density of concrete moments

Within 177 characters the line stacks six recognisable betrayals, each a
specific image rather than an abstraction:

1. "full bars" — the lie about signal strength.
2. "freezes my boss-call face mid-blink" — the exact humiliating moment,
   with stakes (boss, not just a call) and a frozen-frame visual.
3. "spins forever" — the loading spinner, compressed to two words.
4. "'connected, no internet,'" — the verbatim OS message everyone has
   stared at; quoting it makes the sting earned and instantly recognisable.
5. "blames the walls" — the gaslighter's signature move, shifting fault
   onto the house itself; it is also the beat a flat "slow Wi-Fi" entry
   would never think of, so it carries the surprise criterion.
6. "blinks green" — the router's cheerful status light, indifferent.

Escalation runs bars → frozen face → spinner → the message → blame-shifting
→ green light, each beat worse or more brazen than the last, separated by
commas so it reads in one breath with the rhythm carrying toward the dash.

## Twist and repeatability

"— and I apologise to it" flips who is at fault, completing the
gaslighter premise: the network fails, and the human ends up saying sorry
*to the router itself*. Naming the recipient ("to it") is more absurd and
more repeatable than apologising in general — it is the quotable tail,
short and self-contained. British "apologise" keeps the dry, understated
register rather than a shouty punchline.

## Length

177 of 180 characters: near-maximum density without padding, since the
judge brief says length for its own sake does not count — every character
here is a concrete detail or connective rhythm, none is filler.

## Program

`main.ts` is Node 22 stdlib only, deterministic, no network. It self-gates
(1–180 chars, single line, non-whitespace, no padding or control
characters, and the line must name Wi-Fi so a generic complaint cannot
slip through), writes `entry.txt` to `MAKEFUN_OUTPUT_DIR ?? "output"` with
recursive mkdir, then re-reads the file and verifies byte-for-byte match
and character count before exiting 0.

## Revision pass

The first draft read "My Wi-Fi is a gaslighter with full bars: it freezes
… and I'm the one who apologises." Tightening the frame to the verb form
"My Wi-Fi gaslights with full bars: freezes …" freed enough characters to
buy a whole extra betrayal ("blames the walls") at the same 177-character
length, and the tail was sharpened from apologising in general to
apologising *to it*. Same budget, one more concrete image, stronger twist:
density and repeatability both go up without padding. Alternatives
considered and rejected: "drops at 'any questions?'" (funny, but it
duplicates the boss-call beat instead of adding a new one) and "blames me"
(too abstract next to "blames the walls", which paints a picture).
