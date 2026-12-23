# Crown: the design

**Adé Braiding House**, a one-chair braiding studio in Atlanta. The business is invented.

## The idea

Braiding is architecture, so the site looks at it the way you look at a building: from behind and from above, where the parts are. And because the first thing a client asks is "how long will I be sitting there?", time is drawn to scale. Every style is a band of wall whose height is its length in the chair, one mark to the hour, and a braid grows down the side of the page as the hours pass.

## Colors

| Token | Value | Role |
|---|---|---|
| `--ochre` | `#E8A317` | Walls, the braid on dark, the booking summary |
| `--espresso` | `#23130B` | Text, header, the seven-hour wall, after care |
| `--cream` | `#FFF6E3` | Page, text on dark and on brick |
| `--accent` (brick) | `#B23A1E` | Book, one wall, the booking section. The owner can change it |
| `--soft` / `--muted` | `#4A3225` / `#765846` | Reading text and small text on cream |

These are plaster colors, always used as whole walls edge to edge. The photographs were made against the same walls, so a picture runs into its band without a frame.

## Type

- **Rozha One** for headlines, numerals, prices and buttons: fat strokes and hairlines, like a thick braid beside a clean part. One weight, never bold, never in capitals, never under 1.1rem.
- **Outfit** for everything that is read: 400 and 500, 17 px and up for sentences, 13 px and up for labels.
- The numerals are the loudest thing after the first screen. Fractions are real ones (5½).

## Composition

1. **First screen.** Three full-height portraits with no gap, one word across all three. The word is one dark color from wall to wall and stands *behind* the heads: `public/masks/*.webp` holds each silhouette. On phones, one wall fills the screen and the other two are a swipe away; the word stays still while they pass.
2. **Styles.** Bands ordered from the longest to the shortest. `--m` (minutes) × `--hour` gives the height. The picture side, the wall and the crop change with every band; short styles are low, wide strips.
3. **Length.** One figure, four marks. Choosing a mark cuts the braids in the photograph to that line and hands the length to the booking form as a note.
4. **The day.** Preparing is a list set beside its headline; the house rules are printed on the bare plaster of the studio photograph.
5. **After care**, espresso, with the scarf being tied. **Questions** are set as an interview, question and answer in one run of text.
6. **Book**, brick, with the next day that has enough free hours for the longest style. **Visit** and the week's hours, ochre.

## Signature

The braid on the rail (`src/styles/plait.svg`, used as a mask) plaits itself down the hours as the bands scroll by: loose strands below, a finished braid above, a cuff where the hands are. The same braid runs across the head of the booking window and grows with each step. It is drawn from a repeating tile, so any length of page or number of services works.

## Motion

The braid follows the scroll through `animation-timeline`; it is never timed. Where that is not supported, or with reduced motion, the braid is simply finished. Everything else is a short change of ink or of underline. Nothing waits for scrolling to become visible, nothing lifts, zooms or fades in.

## What not to do

- No frames, rounded corners, shadows, gradients behind text or small labels over headings.
- No fifth wall color, and no two neighbours in the same one.
- Never fake the scale: a band is as tall as its service is long. If a text does not fit a short band, shorten the text.
- Never crop a head so that the parts are lost. Never use a face without the hair, or a picture whose style is not the one named beside it.
- A new first-screen portrait needs its own silhouette in `public/masks/` (and a line in `Hero.tsx`), or the word simply stands in front.
- No kente borders, zigzags or map shapes. The hair is the pattern.
- Another display face needs its letter widths measured again in `src/lib/fit.ts`.

## Review rounds

**Before round 1, first screen only.** The headline sat too low over the foreheads, the vertical captions wrapped, and at 768 px the three walls were too narrow for them. Base line moved, captions shortened, tablets get a two-row bar.

**Round 1.** Weakest: the loc band had no picture (its name matched "twist"); on phones the bands were not to scale; cream seams across the day section from a class name shared with the booking window; the questions were an ordinary accordion; underlines had come loose from their words. All five fixed; the questions became the interview.

**Round 2.** Weakest: the booking window was plain beside the page; reading text too small on large screens; house rules crossed the floorboards at tablet widths; the numeral 5 touched its text at 1100 px; the booking button vanished on brick when online booking was off. The window got the growing braid and services as colored walls; the rest fixed and measured.

**Round 3.** Weakest: the phone portrait was soft; the length section on phones asked for a tap before saying anything; tablets from 900 px still had the phone layout; the 7 pushed its band out of scale; a long headline ran under the header and a short one touched it. Sharper picture, sentence and button under the figure, desktop bands from 896 px, and headlines of one, two or three rows now make their own room.

Score after round 3: 9/10. Weakest point: the day and after-care sections are the most conventional compositions on the page.
