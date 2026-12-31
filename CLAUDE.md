# Frog Federation — notes for Claude

Static GitHub Pages site (served from `main`). No build step: every page is plain HTML/CSS/JS.

- Site pages: one folder per page (`frog-court/`, `users/`, ...) sharing `style.css` and `shared/ff-site.js`
  (scenery + lily pad menu). The home page also uses `home.css` and `home.js`. New pages go in `sitemap.xml`.
- Games: `games/index.html` lists them; each game has its own folder
  (`one-piece-frog-style/`, `tank-dynamics/`, `hop-ontario/`, `war-of-the-warts/`, `frog-knight/`). Shared game code lives in `shared/`
  (`ff-profile.js` player profile, `ff-audio.js` synth + music engine). Tank Dynamics and One Piece Frog Style also draw with
  War of the Warts' 3D engine (`war-of-the-warts/js/`): after changing that, test all three games.
- **Making or changing a game? Read `docs/GAME_DEV_GUIDE.md` first**, or hand the idea to the
  `game-dev` agent (`.claude/agents/game-dev.md`), which follows that guide end to end.

Tests (run the ones for what you touched):
```
node tests/site.js                          # site pages (links, forms, shop, phone width)
node --experimental-strip-types tests/shop.js   # card payments (plays the part of Stripe)
node one-piece-frog-style/tests/run.js      # engine
node one-piece-frog-style/tests/browser.js  # Playwright; or 1/3 to 3/3: one part
node one-piece-frog-style/tools/playtest.js --check
node tank-dynamics/tests/run.js
node tank-dynamics/tests/browser.js         # or 1/3 to 3/3: one part
node tank-dynamics/tools/playtest.js --check
node tank-dynamics/tools/campaign.js --check
node hop-ontario/tests/run.js
node hop-ontario/tests/browser.js
node hop-ontario/tools/playtest.js --check
node war-of-the-warts/tests/run.js
node war-of-the-warts/tests/browser.js      # or 1/4 to 4/4: one part
node war-of-the-warts/tools/playtest.js --check
node frog-knight/tests/run.js
node frog-knight/tests/browser.js           # or 1/4 to 4/4: one part
node frog-knight/tools/playtest.js --check
```
Local preview: `npx http-server -p 8123 -s -c-1 .` then open `http://localhost:8123/<folder>/`.
