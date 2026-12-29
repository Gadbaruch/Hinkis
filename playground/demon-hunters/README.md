# Crystal Demon Hunters

A side-scrolling brawler in the belt-scroller tradition — walk right, demons
come at you from both sides, the camera locks until the street is clear.
Inspired by the Huntrix trio: three hunters, three weapons, demons with
glowing patterns crawling over their hides and a crystal core buried in the
chest that cracks as you beat on it.

Plain JavaScript and one canvas. No libraries, no build step, no image files —
every sprite, building and lantern is drawn from code at runtime.

## Two art styles, one game

A button at the top of the screen (or the **G** key) flips between:

- **PIXEL** — the game renders into a 384×216 buffer and is blown up with hard
  edges. Ordered-dither skies, Bresenham limbs, a hand-rolled 4×6 bitmap font.
- **SMOOTH** — the buffer is thrown away and the same drawing code runs
  straight at display resolution, with every primitive swapped for its round,
  anti-aliased twin: rounded rects, real ellipses, radial-gradient glow, and a
  proper typeface.

It is the same geometry both ways. Only the primitives change. The choice is
remembered in `localStorage`.

## The hunters

| | Weapon | Feel |
|---|---|---|
| **Rumi** | Singing Sword | Balanced. Long clean arcs. |
| **Mira** | Crimson Glaive | Slow, heavy, the longest reach in the city. |
| **Zoe** | Twin Shinkal | Fast and close. Hits least hard, hits most often. |

## Controls

| | |
|---|---|
| Arrows / WASD | Move (left–right, and up–down into the depth of the street) |
| J or Z | Slash — three hits chain into a combo |
| K or X | Heavy — slow, knocks demons flat, breaks a brute's chest plate |
| L or C | Soul — screen-clearing special, needs a full meter |
| Space | Jump (jump + slash is a dive attack) |
| Shift | Dash (dash + slash is a lunge) |
| G | Switch art style |
| P / Esc | Pause · **M** mute · **R** retry on the game-over screen |

Touch controls appear automatically on phones and tablets.

## How a fight works

Demons wear their damage: the pattern on the hide burns brighter as health
drops, and the crystal in the chest grows cracks. **Brutes** carry a chest
plate that hides the core — heavy attacks break it off, and after that they
take full damage. **Spitters** hang back and throw shards. Only one or two
demons commit to an attack at a time, so a crowd surrounds you rather than
mobbing you all at once; they telegraph with a red flash before they swing.

Hitting demons fills the soul meter. Shattered demons sometimes drop a pink
crystal (health) or a blue one (soul).

Three stages — Neon Market, Rain Rooftops, The Demon Gate — ending with the
Crowned Demon, who gets considerably angrier at half health.

## Layout

- `index.html` — page shell, style button, touch pad
- `game.js` — everything else
