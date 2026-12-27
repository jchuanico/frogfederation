# One Piece Frog Style

An unofficial, **non-commercial fan-made** 2-vs-2 tag fighting game in the spirit of
X-Men vs Street Fighter, starring the Straw Hat crew. It's hosted in the Frog Federation repo.

> ONE PIECE and all related characters, names and techniques belong to Eiichiro Oda /
> Shueisha and Toei Animation. This project is not affiliated with or endorsed by them,
> and nobody makes money from it. All art is drawn in code, music and sound effects are
> original synthesized tributes, and voices are generated with an open TTS model.
> No official assets or voice recordings are included.

Play it at `https://frogfederation.ca/one-piece-frog-style/`, or serve
the repo root locally (for example `npx http-server .`) and open `/one-piece-frog-style/`.
Opening `index.html` straight from disk also works, because it uses plain scripts with no build step.

## Roster
| Character | Style | Specials (SP + direction) | Hyper |
|---|---|---|---|
| Luffy | Rubber limbs: stretched hitboxes *and* hurtboxes, bouncy knockdowns | Pistol · Gatling · Rocket · Whip | Gear Third: Gigant Pistol (spikes the target into the deck; it bounces up for a juggle) |
| Zoro | Three-sword style, heavy (85 kg). Light = one-sword rising cut, heavy = two-sword overhead chop | 36 Pound Ho · Oni Giri · Tatsumaki · Toro Nagashi (parry) | Sanzen Sekai |
| Sanji | Kicks only (hands in pockets), double jump | Premier Hache · Mouton Shot · Sky Walk · Party Table | Hell Memories: one huge kick that throws fire outward; burns for 5 s |
| Nami | Clima-Tact zoning, light (50 kg) | Thunderbolt · Cyclone · Thunder Lance · Mirage (teleport) | Zeus Breeze Tempo |
| Usopp | Punches up close, Kabuto (staff slingshot) whacks and shots | Lead Star · Exploding Star · Sky Shot · Tabasco Star (low) | Firebird Star (heat-seeking) |
| Chopper | Tiny Brain Point; Rumble Ball forms | Heavy Point (grow, +5%) / Heavy Gong · Kokutei Roseo · Horn Point · Guard Point (armour) | Monster Point (giant, +25%, super armour). Two hits taken shrink him back |

## Voices
Call-outs, quotes, attack shouts, pain cries and the announcer are pre-recorded clips in
`voices/`. They were generated with the open-source **Kokoro-82M** neural TTS model (Apache-2.0),
using blended voice styles to give each character a distinct voice, then trimmed, driven and
loudness-matched. To change a line, edit it in `js/characters.js` (or the shouts in
`tools/make_voices.py`) and regenerate: `python tools/make_voices.py --model <dir>`. Setup steps
are in the script header.

## Controls
| | Keyboard P1 | Keyboard P2 | Gamepad |
|---|---|---|---|
| Move | WASD | Arrows | D-pad / stick |
| Light / Heavy / Special | J / K / L | Num1-3 or , . / | A / X / B |
| Hyper (or L+H) | O | Num6 or ' | Y |
| Tag / Assist | I / U | Num5 / Num4 | RB / LB |
| Pause | Enter / Esc | Num Enter | Start |

**Throws:** up close, press forward + H to throw. Each character has a signature throw (Gomu Gomu
no Bell, Anti-Manner Kick Course, Usopp Hammer…) that does solid damage and knocks the opponent
away to make space. If you're grabbed, press H within 0.2 s to counter: the thrower is knocked
back and takes a little damage instead.

**Easy combos:** tap **L** again and again: light, light, heavy, special. ↓ + H throws them up; hold ↑ to leap after them.

**Guard:** hold away. A guard put up just before the blow lands is a *perfect guard*: no damage and a quicker answer. Guarding
too long breaks the guard (the bar under your health). Caught in a combo with a full bar? **Hyper** breaks free. Falling? Any
button lands you on your feet.

On phones and tablets, on-screen controls appear automatically: a stick on the left that follows the thumb (push it all the
way to run) and big buttons on the right that a thumb can slide across. Landscape works best. Press **H** to show hitboxes.

## How it works
- **Physics** runs on real units: metres, kilograms, and g = 9.81 m/s². Jumps use v = √(2gh),
  knockback is an impulse (Δv = J/m, so heavier fighters fly less), and bodies experience
  quadratic air drag, deck friction, and ground/wall bounces based on restitution
  (Luffy is rubber, so he bounces most). Fighters build up speed, slide to a stop and carry it into jumps and blows.
  Bodies that are knocked into the air turn around where they were hit, land flat, and get up again. Heads, arms and hips hang
  on springs (`js/body.js`), so every blow rocks them. All of it runs at a fixed 60 steps a second from one seed: the same
  seed and buttons play the same match.
- **Fights** (`js/match.js`, `js/fighter.js`): blows that meet clash, a hit on somebody who is swinging counts more, hard
  blows near the edge slam into the wall, and long combos get weaker and end by themselves.
- **Places** (`js/places.js`, `js/world.js`): seven places in 3D, drawn with War of the Warts' engine under the flat fighters,
  with moving seas, weather and light that also falls on the fighters. Without 3D graphics (or with SCENERY: FLAT in the
  options) the game uses its flat ship deck.
- **Voyage and lessons** (`js/voyage.js`, `js/journey.js`): twelve battles, some with rules of their own (ice, thin air, hot
  sand), three stars each, and a helping hand after a lost try. Seven lessons teach the moves; each step is counted by the
  real game. Progress stays in the browser.
- **Hitboxes** are capsules built from the live skeleton every frame, so a
  stretched arm is both the attack and a target. You can see them in Training or with **H**.
- **Tag team**: tag in, call an assist, recover red health while benched, and use Crew Combos
  (press Tag during a Hyper to chain your partner's Hyper).
- **Cut-ins**: specials and hypers zoom the camera into the fighter's face with a matching
  expression. Hypers also freeze time and show speed lines.
- **Audio** is synthesized with Web Audio (original music, anime-style SFX). Move names are spoken
  through the browser's speech engine, which you can switch off in Options.

## Regression tests
`node one-piece-frog-style/tests/run.js` runs the real engine headlessly, with no browser and no
dependencies. It checks move data and poses, capsule hitbox maths, every attack's reach and
whiff range, blocking rules, jump-ins, cross-ups and anti-airs, each character mechanic, and
the body physics, the fight system, every lesson (played by a script), the voyage, and
full CPU matches for every character, drawn into a mock canvas. The matches also check for
crashes, NaN values, and the camera losing a fighter. Use `--quick` for a faster run.

`node one-piece-frog-style/tests/browser.js` runs the real page in headless Chromium (needs
`npm i --no-save playwright && npx playwright install chromium`). It checks that the music moves
to its pre-rendered loop, that audio nodes aren't piling up during a fight (the cause of the old
stutter), that voice clips play, that the page has no errors, and, on an emulated phone, that the
touch controls, the stick, sliding between buttons and the corner pause button work and rapid taps never zoom the page. It also
plays the voyage from the title to a won battle, draws all seven places, and starts the game without 3D graphics.
`browser.js 1/3` runs one of three parts.

`node one-piece-frog-style/tools/playtest.js` plays every voyage battle with stand-in players (beginner, regular, expert) and
prints how often they win and how long it takes; `--check` fails when a battle is out of line.

GitHub Actions runs all of it on every push (`.github/workflows/game-tests.yml`).

## Adding a character
Add an entry to `js/characters.js` (stats, palette, stance, moves with frame data and pose
keyframes). Then add a `STYLE` entry (body/clothes) and hair/face details in `js/draw.js`.
