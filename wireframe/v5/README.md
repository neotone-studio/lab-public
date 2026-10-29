# Neotone Wireframe v5

Built from v4. One structural change, a third section, and one new block on the instrument page.

**The nav is Instruments · Tonefield · Resources.** Resources is a curated library: undated, tagged, and holding Neotone's own material beside the community's. The manual moves into it. N-TV, a channel of short clips, opens the instrument page after the orientation.

```
                   NEOTONE
      Instruments    Tonefield    Resources
```

Until the content structure document in the workspace `docs/` is rewritten, the editorial rules for the new section are recorded below. This file is what changed in the build. [site-structure.md](site-structure.md) is the component reference.

---

## What changed from v4

| v4 | v5 |
|---|---|
| Instruments · Tonefield | Instruments · Tonefield · Resources, in the bar and in the footer |
| The manual belongs to Instruments | the manual belongs to Resources, and is one item in it |
| No library | `resources.html`: a library filtered by tag |
| Instrument page: opening, orientation, specs | opening, orientation, **N-TV**, specs |
| Artist cards found by scrolling | a caption can take you to an artist's card, opening Show all and clearing the region filter on the way |

The footer was already pure utility in v4 (Brief, Updates, Contact, Legal), and stays so.

---

## Resources

**A library, not a feed.** Undated, read by looking things up. Every item is one row: a picture, what kind of thing it is, the title, who made it, a line in the maker's own words, and its tags.

**Four kinds of tag**: what the instrument does (Ability), the scale, the playing technique, and the person. One tag filters at a time, from the rows above the list or from an item's own tags.

**Neotone's material and the community's sit side by side**, and each item keeps its maker's voice. Courses hosted elsewhere link out, with a free code for Neotone owners where the teacher offers one. There is no Neotone method.

**The test for getting in: still true and useful a year from now.** Neotone produces something itself only when it alone can make it, or when nobody has made it yet. Otherwise it curates.

The items are placeholders taken from the brief: the manual and its two walkthroughs, Marci's video on very low tunings and effects, Amy Naylor's introduction to the Scale Wizard, an artist explaining a scale, an artist interview, and an outside course. Bracketed text marks what is not known yet. No item describes a real person in words they did not write.

---

## N-TV

**For encountering, not for using.** Watched once, for a feel of what is possible. Resources is what you return to in order to do something.

**Skippable and curated for range, not reach.** Each clip adds a style, scale, setup or register the others do not cover, so a handpan player and an electronic producer can each skip to what speaks to them. Two kinds: performances, and introduce-then-play (thirty seconds on a scale, then the scale played).

**The running order is editorial**, as Tonefield's is: open with something a stranger can hold.

**Each caption names the artist and what the clip shows, and links to the artist's card**, where ambassadors can be contacted and can give the five percent code. A clip names a real artist only once that artist's card carries their own words; until then the caption is bracketed and the link opens the directory.

---

## Dividing lines

- **N-TV is for encountering. Resources is for using.**
- **One shoot can feed both**: the short clip goes to N-TV, the full explanation to Resources, tagged to the scale. The placeholder scale item links to its short version on N-TV.
- **A full performance lives on N-TV.** It can also be embedded in a Tonefield piece as evidence, tagged in Resources to the scale it uses, and cut into clips for social.
- **Tonefield keeps its test**: remove Neotone from a piece; is anything left?

**How much Neotone steps in**, from the fast end to the slow: social shares, Resources selects, Tonefield edits (open to outside contributors, shaped to the house standard), the instrument and the manual are authored. Neotone owns the frame and the standard at each step; the material can come from anyone.

---

## Growth

| When | Nav |
|---|---|
| Now | Instruments (One) · Tonefield · Resources |
| Anima ships | Instruments (One, Anima) · Tonefield · Resources |
| neOS ships standalone | Instruments · Software · Tonefield · Resources |

---

## Open

- **Resources opens with its name alone.** Tonefield has a subtitle; this one does not have its line yet.
- **The content structure document** says there is no third place. It needs rewriting: the third place now exists, defined by curation rather than production.
- **The design context** (`design-context.js`, from `writing/design-context.md`) still describes a two-word nav. The writing sync script writes to `current/` only, so v5's copy is edited by hand or waits for v5 to become current.
- **N-TV has no real clips.** Its running order, and which artists appear, are editorial decisions still to make.
- **Mobile.** The three names fit one row at 375px. With nothing left at the right of that row for Selection on a phone, Selection starts at the right of the instrument row and rises into the bar as it collapses. Whether that holds is a design question for the studio.
