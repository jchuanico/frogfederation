# frog federation

The Frog Federation website, served by GitHub Pages at https://frogfederation.ca/.
It began as a copy of a Google Site; the old page addresses (typos included) still work.

- `index.html`, `home.css`, `home.js`: the home page, a sideways slider through a day at the pond.
- Every other page is a folder with an `index.html`, using `style.css` and `shared/ff-site.js`
  (scenery, lily pad menu, frog drawing). `data-k` on `<body>` picks the section, 0 (Home) to 5 (More).
- `shared/ff-slip.js`: sends any form with `data-slip` and `data-form` to the forms receiver and shows a slip code.
- `forms-backend/`: the receiver, a separate Netlify project called `frogfederation-forms`. Answers are listed
  under Forms at https://app.netlify.com/projects/frogfederation-forms/forms. Pushing here does not deploy it:
  after changing this folder, deploy it to that project. A new form needs its name in both `public/index.html`
  and `netlify/functions/`.
- `buy-frogs/shop.js`: the basket. Mail orders are paid by card on Stripe's page, which `forms-backend/netlify/functions/checkout.mts`
  opens. It needs `STRIPE_KEY` in the Netlify project (a restricted key that may only write Checkout Sessions) and says
  "not open yet" without one. Names, addresses and cards are only ever typed on Stripe's page. Seller orders stay a slip.
- `shared/ff-chat.js`: the robot frogs in the chat terminals. No server, no real people.
- New page? Link to it from the site and add it to `sitemap.xml`.
- `indexnow.yml` tells Bing about changes on each push to `main`.

Test the pages with `node tests/site.js`.

## Games
The **games** link in the site menu opens [`games/`](games/), a menu of Frog Federation games.
New games go in their own folder and get a card on that page.

### One Piece Frog Style
A fan-made (non-commercial) One Piece tag fighting game: a voyage of twelve battles through seven places,
short lessons, quick battles and two players on one keyboard:
[`one-piece-frog-style/`](one-piece-frog-style/), https://frogfederation.ca/one-piece-frog-style/ (keyboard, gamepad or phone).
ONE PIECE © Eiichiro Oda / Shueisha, Toei Animation.

### Tank Dynamics
A turn-based artillery game (like GunBound) in 3D with six cartoon tanks, landscapes you can blast to pieces, wind
and real ballistics. A campaign with five giant machines, battles against the computer, and local parties:
[`tank-dynamics/`](tank-dynamics/), https://frogfederation.ca/tank-dynamics/

### Hop Ontario
Hop a frog past 20 landmarks in Peterborough, Whitby, Toronto and Ottawa, in 3D folded paper:
[`hop-ontario/`](hop-ontario/), https://frogfederation.ca/hop-ontario/

### War of the Warts
A ride-along arcade shooter: monster frogs invade Ontario, five missions and five giant bosses, for one
or two players: [`war-of-the-warts/`](war-of-the-warts/), https://frogfederation.ca/war-of-the-warts/

### Frog Knight
A story role-playing game: a folded paper land, the Scissor Empire, levels, talents and crafting. The whole story, all eight chapters:
[`frog-knight/`](frog-knight/), https://frogfederation.ca/frog-knight/

### Making more games
[`docs/GAME_DEV_GUIDE.md`](docs/GAME_DEV_GUIDE.md) is the playbook for new Frog Federation games,
and the `game-dev` Claude Code agent ([`.claude/agents/game-dev.md`](.claude/agents/game-dev.md))
builds a whole game from a short idea by following it. Shared player-profile and audio code lives
in [`shared/`](shared/).
