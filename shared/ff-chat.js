/* Robot chat frogs for the chat terminals. Runs entirely in the page: nothing typed is sent or saved. */
{
const $ = (s) => document.querySelector(s), log = $('#log'), msg = $('#msg');
const decks = {}, draw = (k, list) => { if (!decks[k] || !decks[k].length) decks[k] = [...list].sort(() => Math.random() - .5); return decks[k].pop(); };
const jokes = ['What is a frog’s favourite drink? Croak-a-cola.', 'Why are frogs so happy? They eat whatever bugs them.', 'What do you call a frog who parks badly? Toad.', 'What is a frog’s favourite game? Leapfrog. Obviously.', 'What shoes do frogs wear in summer? Open toad sandals.', 'Why did the frog take the bus? His car got toad.'];
const facts = ['Frogs drink through their skin.', 'A group of frogs is called an army.', 'Frogs use their eyes to help push food down when they swallow.', 'Some frogs can jump more than 20 times their own body length.', 'The goliath frog is the biggest frog in the world. It can weigh about as much as a small cat.', 'Wood frogs can survive being partly frozen in winter.', 'The word origami comes from the Japanese words for fold and paper.'];
const riddles = [['What has a neck but no head?', 'bottle'], ['What gets wetter the more it dries?', 'towel'], ['What has hands but cannot clap?', 'clock'], ['What has lots of teeth but cannot bite?', 'comb'], ['What can you catch but not throw?', 'cold'], ['What has keys but cannot open a door?', 'piano']];
const kind = ['You are doing better than you think.', 'That was a very good message. Ten out of ten.', 'You would make an excellent frog.', 'Somebody is lucky to be your friend.', 'You are braver than a tadpole on its first day.', 'I like how you said that.'];
const rather = ['Would you rather have frog legs or frog eyes?', 'Would you rather live in a pond or up a tree?', 'Would you rather eat one fly or a hundred raisins?', 'Would you rather jump as high as a house or swim like a fish?', 'Would you rather ribbit every time you laugh or hop everywhere?'];
const magic = ['Ribbit. That means yes.', 'The pond says no.', 'Ask again after a fly.', 'Yes, but only on a Tuesday.', 'Very likely.', 'I would not bet a lily pad on it.', 'Definitely. Frog’s honour.'];
const story = [(w) => `Once there was a frog called ${w}. What did they carry everywhere?`, (w) => `Of course, ${w}! One day it fell in the pond. Who found it?`, (w) => `${w} would only give it back for a prize. What prize?`, (w) => `So they swapped it for ${w}, and everyone jumped home happy. The end! Give me a name for the next frog.`];
let st = {};
const bots = {
  joke: { hi: 'Ribbit! Say anything and I will tell you a joke.', re: () => draw('joke', jokes) },
  fact: { hi: 'Hello. Say anything and I will tell you something true.', re: () => draw('fact', facts) },
  riddle: { hi: () => { st.r = draw('riddle', riddles); return `Answer me this. ${st.r[0]} Say "give up" if you are stuck.`; }, re: (t) => { const [, a] = st.r, ok = t.toLowerCase().includes(a), out = /give up/i.test(t); if (!ok && !out) return 'Nope! Try again, or say "give up".'; st.r = draw('riddle', riddles); return `${ok ? 'Correct!' : `It was "${a}".`} Next one. ${st.r[0]}`; } },
  kind: { hi: 'Hi friend. Tell me about your day.', re: () => draw('kind', kind) },
  ribbit: { hi: 'Type something and I will say it in Frog.', re: (t) => t.replace(/[\p{L}\p{N}']+/gu, (w) => { const r = w.length < 4 ? 'rib' : w.length < 7 ? 'ribbit' : 'ribbit-croak'; return w[0] !== w[0].toLowerCase() ? r[0].toUpperCase() + r.slice(1) : r; }) },
  rather: { hi: () => draw('rather', rather), re: () => `${draw('ok', ['Good choice.', 'Really? Brave.', 'The frogs agree with you.', 'I would pick the other one.'])} ${draw('rather', rather)}` },
  magic: { hi: 'I am the magic frog. Ask me a yes or no question.', re: () => draw('magic', magic) },
  number: { hi: () => { st.n = 1 + Math.random() * 100 | 0; st.c = 0; return 'I am thinking of a number from 1 to 100. Guess!'; }, re: (t) => { const g = parseInt(t, 10); if (Number.isNaN(g)) return 'That is not a number. Try one from 1 to 100.'; st.c++; if (g < st.n) return 'Higher!'; if (g > st.n) return 'Lower!'; const c = st.c; return `Yes! You got it in ${c} ${c === 1 ? 'guess' : 'guesses'}. New game: ${bots.number.hi()}`; } },
  story: { hi: () => { st.s = 0; return 'Let’s write a story. Give me a name for a frog.'; }, re: (t) => { const o = story[st.s](t); st.s = (st.s + 1) % story.length; return o; } },
};
let bot, timer;
const add = (t, me) => { const p = document.createElement('p'); p.textContent = t; if (me) p.className = 'me'; log.append(p); while (log.children.length > 80) log.firstChild.remove(); log.scrollTop = log.scrollHeight; };
const rooms = [...document.querySelectorAll('[data-room]')];
const open = (b) => { clearTimeout(timer); rooms.forEach((r) => r.setAttribute('aria-pressed', r === b)); bot = bots[b.dataset.bot]; st = {}; log.replaceChildren(); add(typeof bot.hi === 'function' ? bot.hi() : bot.hi); };
rooms.forEach((b) => { b.onclick = () => { open(b); history.replaceState(null, '', `#${b.dataset.room}`); msg.focus({ preventScroll: true }); }; });
$('#say').onsubmit = (e) => { e.preventDefault(); const t = msg.value.trim(); if (!t) return; add(t, true); msg.value = ''; const b = bot; clearTimeout(timer); timer = setTimeout(() => { if (b === bot) add(b.re(t)); }, 450); };
const byHash = () => rooms.find((r) => `#${r.dataset.room}` === location.hash);
open(byHash() || rooms[0]);
addEventListener('hashchange', () => { const r = byHash(); if (r) open(r); });
}
