# Frog Knight

A story role-playing game. Frogland is folded out of one sheet of paper, and the Scissor Empire is cutting it to pieces.
Serve the repo root and open `/frog-knight/`. The whole story is there: a prologue, eight chapters and an ending, about 30 hours
for somebody who stops to talk to people, and about 20 for somebody who does not.

## Design note
- **Pitch:** the party, turns and big feelings of a classic console RPG, with the open zones, quest boards, coloured loot, trades and
  talents of an online world. Built from code, in our own words, pictures and music.
- **Loop:** explore, talk, fight, make better gear, go further.
- **Fights:** turn by turn. Rock, paper, scissors decides what is strong. Tap as the ring closes to hit harder or to block. Break every fold of
  a foe's guard and it crumples. Good timing fills Courage, which pays for a grand move.
- **Foes:** the Empire's scissors, and everything they have tied with the Emperor's red thread: animals, old monsters, paper dragons. You
  never kill them. The thread snaps and they run home.
- **Growing:** 40 levels, a talent every third level, weapons, armour and charms in five colours. Crafting is three taps in time, never luck.
- **No grinding:** foes are worth less when you outgrow them, friends who rest learn too, and losing costs nothing.
- **Left out:** random fights, buying things with real money, other players.

The whole story, all eight chapters and the ending (spoilers!): [`DESIGN.md`](DESIGN.md).

## Controls
| | Mouse | Keyboard | Controller | Phone |
|---|---|---|---|---|
| Walk | click where to go | arrows or WASD | stick or cross | slide a thumb, or tap where to go |
| Talk, open, tap the ring | click | Enter, Space or E | A | tap, or the round button |
| Back | the x | Esc or X | B | the x |
| Menu | the three lines | M, Tab or Esc | Start | the three lines |

Three stories can be saved. The game saves by itself, in the browser.

## Files
| File | What it does |
|---|---|
| `js/core.js` | dice, settings, saved games |
| `js/heroes.js`, `js/kit.js`, `js/foes.js` | heroes, skills and talents; items and crafting; what a foe is |
| `js/battle.js` | the battle rules, without any drawing |
| `js/map.js`, `js/tale.js`, `js/game.js` | places from short instructions; the story language and quests; everything together |
| `js/ch1.js` to `js/ch8.js` | a chapter each: items, foes, maps, quests |
| `js/ch1-tale.js` to `js/ch8-tale.js` | all the words of a chapter |
| `js/ch2-look.js` to `js/ch8-look.js` | what a chapter adds to the pictures and the music: people, creatures, things, skies, songs |
| `js/pix.js`, `js/art-*.js` | paints every sprite from soft shapes and folded sheets. Each dot knows which way it faces |
| `js/gl.js`, `js/scene.js`, `js/stage.js` | the renderer (WebGL 2), the world, and fights |
| `js/sound.js` | songs and sounds for the shared engine `../shared/ff-audio.js` |
| `js/ui.js`, `js/panels.js`, `js/main.js` | what is on the screen, menus, keys, touch, the clock |

`?fx=0` to `?fx=3` fixes how much detail is drawn.

## Tests
```
node frog-knight/tests/run.js            # rules, words, and that every place can be reached
node frog-knight/tests/browser.js        # the real page: screens, drawing, sound, phone, the whole story (or 1/4 to 4/4)
node frog-knight/tools/playtest.js --check   # 21 stand-in players, from beginner to expert: hours and difficulty
```

Fonts: Pixelify Sans, Jersey 10 and Alegreya (SIL Open Font License), in `art/`. Everything else is made by the code in this folder.
