/* Frog Knight, chapter 2: the words. How to read this: see tale.js. */
'use strict';
globalThis.FK.addScenes(String.raw`
=== c2.first
@chapter 2
@title The Whispering Folds
@if n:whisper
@quest whisper
@end
* The trees of Mossgrove do not stand in rows. They stand in groups, with their heads together, and when you walk up they stop.
pip: Well. This is not creepy at all.
* Not creepy at all, says a tree on the left, in Pip's voice.
pip(alarm): ...
* Pip? says a tree on the right, in Pip's mother's voice. Pip, have you got a clean handkerchief?
brindle: Mossgrove. Whatever is said under these trees, they keep, and they say it again when they feel like it. Some of it is a thousand years old. Mind your manners.
pip: It has got my MOTHER in it.
brindle: She came through to sell buttons, I expect. Everybody has come through once.
? Say something for the wood to keep?
- Good morning.
  * Good morning, say the trees, one after another, further and further in, until somewhere very deep a tree that has not heard it for a long time says it back wrong, and laughs.
- My name is {me}, and I am a squire.
  * Squire, say the trees. Squire, squire, a squire. Then one of them, an old one, in an old frog's voice: Stand up straight, squire.
  * It is not him. He was not the only knight who ever said it. You stand up straight anyway.
- Say nothing. Listen.
  * Leaves. A drip. Two people having a quarrel about a boat, a hundred years ago. And then, from the right, where there should be more trees talking, nothing at all.
brindle: Granny Sedge was right. It should be much louder than this.
pip: LOUDER?
brindle: The road goes to the Great Oak. The city of Canopy is on top of it. Somebody up there will know who is making it quiet.

=== c2.whisperspot
* You stand still, and the wood says a few things.
@if d:hedger
* Is that rain? Is that rain? Mum, is that RAIN?
* That was this week. You were here. You are going to be in this wood for a thousand years, standing under a tree with your mouth open.
@else
* Hold my shoe. Hold my shoe, I am going up.
* A pound of nails, a pound of butter, and do NOT put them in the same bag.
* I will come back. You will see. I will come back before the acorns drop.
* Nobody says whether they did.
@end

=== c2.silent1
* A tree, once. Somebody has trimmed it into a ball. It is a very good ball.
* You put your ear to it. There is a small sound, like someone about to speak, who has forgotten what they came in for.
pip: Say something, tree. Go on. Say something about my mother.
* Nothing.
pip: I take back what I said about creepy. THIS is creepy.

=== c2.oak1
oakguard: Stop! Feet where I can see them. Are you scissors?
? Are you scissors?
- No. I am a frog.
  oakguard: That is what a scissor would say.
  pip: Is it, though?
  oakguard: No. No, you are right, they mostly just say snip.
- Do I look like scissors?
  oakguard: You have got a sword. A sword is half of one.
- I have fought some.
  oakguard: Have you? What are they like close up? No, do not tell me. I am on until midnight.
oakguard: Sorry. It is a month now. First they closed the garden road. Then the trees out east went quiet, all in one night. And now somebody is taking things, up in Canopy, in the dark.
brindle: We have come from Reedwick. We would like to speak to whoever listens to the wood.
oakguard: Linden. Top of the tree, the big hall, straight on. She will know you are coming. She can hear you breathing from there, she says. We try to breathe politely.
* The guard knocks on the oak three times. A door opens where there was only bark.
@set oakopen
oakguard: Hold on to the rope. If you feel sick, look at the rope.

=== c2.oak2
oakguard: Knock three times, hold on to the rope. If you feel sick, look at the rope. If the rope feels sick, tell somebody.

=== c2.oakrain
oakguard: Look at that. Wet to the skin. Captain Thistle says I can have an umbrella, and I said no thank you, Captain, I would like to stand here and be rained on.

=== c2.guard2
oakguard: Way down is behind me. It is quicker than it used to be. We had a railing.

=== c2.oakshut
* A door in the biggest tree you have ever seen. It is shut, and a guard beside it is looking at you as if you might be scissors.

=== c2.settshut
* A hole under a bank. It smells of badger, and of something else. Honey?

=== c2.libshut
* A dead oak as wide as a church. There are lit windows in it, and behind them shelves, going up and up. The door has a brass plate: THE HOLLOW LIBRARY. MEMBERS ONLY. HUSH.
@if q:whisper
brindle: Later. Linden first.
@end

=== c2.gardenshut
* A hedge, cut so straight that it hurts a little to look at. There is a gate in it with no handle. A small sign says THANK YOU FOR NOT.
pip: Not what?
* The sign does not say.

=== c2.heartshut
* The road goes on north under very old trees. Something has been dragged up it lately. Something with wheels, and a ladder.
brindle: Not yet. We do not know what we would be walking into.

=== c2.eastshut
@if d:hedger
* The road to Lilyhold. Two days, says the sign, and somebody has added: one, if you are late for a ball. It goes on in Chapter 3.
@else
* The road is closed for tidying. Somebody has raked it, all of it, in one direction, as far as you can see. The wood behind you is not done with you yet.
@end

=== c2.canopy
* The rope goes up, and the dark goes up, and then there is light, green on one side and gold on the other, and you are standing on top of the forest.
* There are streets here, made of planks. There are washing lines and lanterns and a smell of toast. Under the planks there is a great deal of nothing, and then ferns.
pip(happy): Oh, look at it. Somebody BUILT this. With pegs! There is not one nail in it! {me}, there is not one NAIL.
brindle(alarm): I am going to walk in the middle. I am going to walk exactly in the middle, and nobody is to talk to me about nails.
rowan: You are new! New people! Hold the rail, new people!
* The rail wobbles.
rowan: Not that one.

=== c2.down
@if d:hedger
* You look down. Rain is falling past you, which is a strange thing to see from above. Every tree has its mouth open.
@else
* You look down. Treetops, and mist, and further down the ferns, like a green sea.
* To the east there is a place where the green is all one height. It looks like a carpet. It looks like somebody would tell you to take your boots off.
@end
brindle: I am not looking. Tell me what it is like, and then do not.

=== c2.linden1
* The Listening Hall is the inside of a trunk. Old brass horns come out of the walls like flowers. In the middle sits a very old tree frog with her eyes shut.
linden: Three. One in armour that has been mended at the elbow. One with forty-one pockets, and something in the ninth that ticks. And one who walks like a sister of the Lily and is holding on to the wall.
brindle: It is a perfectly good wall.
linden: And a letter. It creaks. You have been sleeping on it. Sit down, Squire of Reedwick. Your friend talks very loudly, and the wood passed it on. I am sorry about your knight.
? What do you say?
- Thank you. Did you know him?
  linden: I knew his feet. He came through three times. The first time he was running, and the last time he was walking so that somebody small could keep up.
  * That was you. You were six. You remember the trees.
- The wood is going quiet. Why?
  linden: Straight to it. Good. I will tell you what I have, and it is not much.
- Can you really hear a letter?
  linden: I can hear what is in it, nearly. Paper wants to tell you. It is all it has ever wanted.
linden: I am the Listener. I sit here, and the wood tells me things, and I tell the people which of them matter. It is mostly weather and who said what about whom. For ninety years I have never once sat in silence.
linden: Now there is a hole in it. In the east. Every night it is bigger. When a tree is cut into a shape, it stops speaking. It is not dead. It is only... quiet. Like a child at a dinner party.
pip: So ask the wood who is doing it!
linden: I have. It will not say. It is frightened, and I think it is ashamed of being frightened. And my own people have stopped listening. They are looking for a thief instead.
sorrel: Things go missing every night, Linden! Spoons! A whole CURTAIN!
linden: You see. A thief is a small worry with a door on it, and you can stand guard at a door. Captain Thistle will not lend me one guard for the wood until the thief is found.
linden: So find me the thief, squire. Quietly, if you can. I have a feeling about those footsteps, and nobody has asked me what it is.
@done whisper
@quest thief

=== c2.lindenwait1
linden: Thistle is by the notice board. She stands with her weight on her left foot. An old fall, and she will not talk about it.
linden: Those little footsteps, squire. They only ever go where there is a light left on. I would think about that.

=== c2.lindenwait2
linden: North-west of the Great Oak. The dead tree with the lit windows. Mr. Tawny used to let me in after hours. He has not hooted for a month, and he was a dreadful hooter.

=== c2.lindenwait3
linden: East, along the sand road. It is so quiet out there that I can hear the edge of it.

=== c2.lindenwait4
linden: North. The Heart Tree. The first tree that ever said a word. If it goes quiet, I do not think that any of them will remember how it is done.

=== c2.lindenlast
linden: Listen to it! They are all talking at once. Six hundred years of gossip, and a recipe for soup, and somebody is counting. I have not been able to hear myself think since Tuesday. It is wonderful.
linden: There is a voice in there that asks after you, by the way. It says: is the squire eating enough? I have told it yes. Please do not make a liar of me.

=== c2.thistle0
thistle: Visitors go to the Listening Hall first. Straight up the middle. Do not touch the ropes, do not feed the owls, do not lean.

=== c2.thistle1
thistle: Captain Thistle, Branch Guard. Linden sent you. Fine. I have nine guards and eleven bridges, so I am not going to be proud about it.
thistle: Twelve nights, twelve thefts. A spoon, a curtain, a tin crown from the school play, half a cake. No door broken. No lock forced. And this, every time.
* She shows you a drawing. Two round holes, side by side, no bigger than peas.
pip: Those are finger holes.
thistle: Those are scissors. Little ones. There are scissors in my city, up in the branches, in the dark, next to every rope that is holding us up. I have not slept much.
? What do you think?
- Has a rope been cut?
  thistle: No.
  ? And?
  - Twelve nights, and not one rope?
    thistle: ...No. Not one. I had noticed that. I decided that it was a plan.
  - Never mind.
    thistle: I do mind. That is my job.
- We will find them.
  thistle: Find them, and do not talk to them. They are clever, some of them. They say please.
thistle: Three places were hit last night. The forge, Fig's kettle, and old Umber's. Go and look before somebody sweeps.
@next thief

=== c2.thistlechat
thistle: So I have a pair of scissors loose in Canopy, on a squire's word. I check the ropes every hour. They are always fine.
thistle: Last night there was a knot in the fourth one that I did not tie. It is a better knot than mine. I do not know what to do about that.

=== c2.thistlerain
thistle: I have been a guard for thirty years, and I know nine ways to take hold of someone who is trying to get away. Nobody ever taught me what to do when someone catches YOU.
thistle: I said thank you. It took me four goes. They said "for what?" and stole my whistle. I have decided to let it go. It is only a whistle.

=== c2.clue1
* Outside the forge, two small round prints, side by side. Then two more. Whoever it was stood here for a while, on tiptoe, looking in at the fire.
* On the window sill there is a line of soot, and a clean patch in it, shaped like two elbows.
pip: They did not come to steal. They came to get warm.
brindle: And then they stole a spoon.
pip: Well, they were there ANYWAY.
@set clue.1
@count clues

=== c2.clue2
* Two round prints by Auntie Fig's back step, and crumbs. The plate from the half a cake is here too. It has been washed.
* Under the plate is a button, a red one. It is not a bad price for half a cake.
brindle: A thief who washes up.
pip: I have been robbed by worse.
@set clue.2
@count clues

=== c2.clue3
* Two round prints under Old Umber's window, and beside them two more prints, bare ones, very small. A child's. They stood here together.
* Something is scratched in the bark, low down. It says FORT, and an arrow, and PASWORD ONLEY.
pip: That is a child who is learning to spell.
brindle: And a grown-up who is learning to be a detective. Who is small, lives up here, and stays up too late?
@set clue.3
@count clues

=== c2.dot0
dot: I am not allowed to talk to people who are not from here, and I have not seen anything, and I do not have a fort.

=== c2.dot1
dot: I do not have a fort.
? What do you say to that?
- I like your crown.
  * She puts both hands on it. It is made of tin, and it is from the school play.
  dot: It was a present.
- We did not say anything about a fort.
  dot: ...Oh.
- What is the password?
  dot: Marmalade! No! It is not marmalade! It was marmalade YESTERDAY!
dot: You are going to tell Captain Thistle. And she is going to put them in a jar.
pip: Who, sweetheart?
dot: NOBODY. They came in the rain, before the rain stopped. They were all wet, and scissors go bad when they are wet. So I dried them. That is not a crime. I looked it up.
dot: And they said what would you like best in the whole world, and I said a fort. And the next day there was a curtain. And then a crown. I SAID you have to ask people first. They did not know that. Nobody ever told them.
brindle: What are they called, Dot?
dot: Snips. They have never cut anything. Not one thing. They are not allowed, because their ends are round. They cried about it, a bit. Do not say I said.
dot: They sleep down by Echo Pool, in the bush with the bell on. Please do not run at them. When people run at them, they run.
@next thief

=== c2.dotchat
@if d:hedger
dot: Snips cut a RIBBON for me. A whole one! It curled up like a pig's tail! It is on the flag now, and there is a rule about it, and the rule is that nobody touches it but us.
@else
dot: Snips came to supper. Mum counted the spoons before, and after, and there was one MORE.
@end

=== c2.mum1
dotmum: Dot is a good girl. She has a great imagination. She tells me that she has a friend who is two feet tall and made of metal, and I say that is nice, dear.

=== c2.mum2
dotmum: So the friend is two feet tall and made of metal. I have had to take back a number of things I said.
dotmum: They darn, you know. They sat there and held the wool for me, all evening. I have never had wool held so well.

=== c2.underbed
* Under the bed is the first plan of the fort, drawn in crayon. There is a moat in it, and a dragon, and a box marked SNIPS LIVES HERE (WHEN IT IS COLD).

=== c2.den
* A round bush by Echo Pool, with a small bell on it. Inside: a curtain, folded very neatly. Eleven spoons, polished. A paper star, bent, not cut.
* The bell rings. You did not touch it.
@bring snips 92 84 s snips
@face me snips
snips: Oh no. Oh no no no. Is it about the spoons?
pip: It is a little bit about the spoons.
snips: I was going to put them BACK. I was going to put them back shinier! Are you guards? You have a sword. That is a guard thing. I am going to go now, thank you, goodbye!
@sound cut
@send snips 96 76 n
pip: They are running. She SAID they would run.
brindle: Then I suppose that we are running. My knees thank you, whoever is up there.
@race den1 14 96 76

=== race.den1
@bring snips 92 71 w snips
@if race.den1.win
snips: You are fast! For someone wearing a saucepan!
? Quick!
- We only want to talk!
  snips: That is what they say, and then it is a JAR!
- It is not a saucepan!
  snips: It is a LITTLE bit a saucepan!
@send snips 84 66 w
@race den2 12 84 66
@else
* When you come round the pool, they are sitting on a stone, waiting for you.
snips: You went the wrong way round. Everybody does. Do you want to start again from here? I do not mind.
? Well?
- Yes, please.
  snips: You said please! All right. Ready? GO.
- I only want to talk.
  snips: Nobody ever only wants to talk. Catch me first! GO.
@send snips 84 66 w
@race den2 18 84 66
@end

=== race.den2
@bring snips 79 64 w snips
@if race.den2.win
snips: How are you still THERE? Nobody is ever still there!
@send snips 70 65 w
@race den3 11 70 65
@else
snips: I went round twice, so that you would not feel bad.
pip: That is... quite kind, actually.
snips: Is it? I was not sure. One more! To the big tree!
@send snips 70 65 w
@race den3 20 70 65
@end

=== race.den3
@bring dot 68 63 e dot
@bring snips 71 65 w snips
* At the foot of the Great Oak stands Dot, in her nightdress and her crown, with her arms out like a gate.
dot: STOP. Password.
* The scissors stop so hard that they fold.
snips: Marmalade.
dot: That was yesterday.
snips(sad): ...Is it us?
dot: It is ALWAYS us. You have to go and tell Linden. I will come. I told Mum I was in bed.
? The scissors look at you. They are shaking, and it makes a tiny ringing noise.
- Nobody is going to put you in a jar.
  snips: You cannot know that. But it was nice to hear. Say it again on the way up?
- I ran after you because you ran. I am sorry.
  snips: Oh. OH. Is that how it works? I thought it was the other way round. I have been doing this wrong for weeks.
- You took things that were not yours.
  snips: I know. I know that NOW. There was a whole part where nobody had said.
snips: I am Snips. I am a safe pair. That is what is on the box.
@set caught

=== c2.oldden
* The bush with the bell on it. The curtain has gone back to its window. In its place is a card in round letters: OUT. BACK NEVER, OR FOR LUNCH.

=== c2.linden2
@bring snips 9 8 n snips
@bring thistle 12 7 w thistle
@bring dot 6 7 e dot
thistle: There they are. Do not let go of them. Sorrel, move the rope basket.
linden: Captain. In this hall we listen first. Go on, small one.
snips: I do not know where to start. Nobody has asked before.
snips: There is a box, at Shearhold. It is for the ones that came out round. We hold the ribbon while the others cut it. You are not allowed to cut. It says so inside the lid. If you ask why, they say: you are a SAFE pair, as if it was a nice thing.
snips: One day they needed the ribbon held very still, because the Emperor was coming to look. And he looked at us. All of us in the box. He looked for such a long time. And he said: at least they have each other. And he shut the lid.
* It is so quiet that you can hear the brass horns.
snips: So I ran away. I ran until there was a wood, and it was raining, and somebody said, are you cold? And that was Dot.
thistle(angry): They are scissors, Linden. Up HERE. We are hanging from ropes. My brother fell when I was nine, because a rope was cut. Do not ask me to be sorry for the knife.
linden: I know, my dear. I heard it. I hear it still. The wood kept it.
* Thistle looks at the floor.
linden: Squire. You ran after them, so you will have seen more than their back. What do you say?
? Everybody looks at you.
- They could have cut a rope any night. They tied a curtain back instead.
  linden: Twelve nights and not one rope. I had been hoping that somebody would count.
  @set vouch.count
- I will answer for them.
  linden: With what?
  ? With what?
  - With my word.
    linden: It is a young one, but I can hear nothing rattling in it.
  - With my shield. I will stand next to it when they are near a rope.
    linden: Hm. There was a knight who talked like that.
  @set vouch.word
- Ask Dot.
  dot: They are my best friend, and they give things BACK now, and if they go in a jar, I am going in the jar.
  @set vouch.dot
linden: Then here is what I hear. A pair that has never cut. A captain who has not slept. And a wood that has stopped talking, and only one road to the reason. I will not waste any of them.
linden: Snips goes with the squire. They know how the Empire's gardeners think. If one thread in this city is cut, Captain, you may come and tell me that you told me so.
thistle: I will bring it in writing.
snips: I am allowed to COME? Out? With people? What do I do? Do I need a hat?
@sound quest
@join snips 7
@toast Snips has joined you!
pip: Rule one: we ask before we take things.
snips: Can I take this apple?
pip: See, that is... yes. Yes, you can.
* Three can fight side by side. The others rest and learn just as much. Choose who comes along under Party, whenever you like.
? Who walks with you now?
- Snips, and Pip has a rest.
  @swap pip snips
  pip: Fine by me. I have got a spring to look at.
- Snips, and Brindle has a rest.
  @swap brindle snips
  brindle: Thank the Folder. I shall sit in the middle of something.
- Everything stays as it is.
  snips: I will be right behind you. I am very good at right behind you.
linden: Now, the wood. It will not answer me. But the oldest stories say that there is a word for asking it, one that it cannot help answering. I never learned it. It is written down in one place.
linden: The Hollow Library, north-west of here, past the brook. The keeper is an owl, Mr. Tawny. He is fussy, and he is a friend, and I have not heard him turn a page in a month.
@set libopen
@done thief
@quest asking

=== c2.linden3
linden: You have it. I can hear you carrying it. You are walking like someone with a full cup.
? The word that the wood cannot help answering.
- Please.
  * You say it, and nothing happens. Then, a long way down, a leaf turns over.
- It is a very small word.
  linden: They are, the good ones. Say it, squire. I am too old to say it first.
  * Please, you say.
linden: Please. Oh, my dears. Ninety years I have sat here and said: SPEAK.
* Please, says the trunk of the hall, in no voice at all. It is not repeating anybody. It is trying the word on.
linden(happy): Please. Who is hurting you?
* The brass horns fill up like jugs.
wood: He has a long coat. He has a straw hat. He says that we are pretty. He says: hold still. He says: a little off the side.
wood: He takes what falls. He puts it in a book. We cannot find our words. He has put them in a book.
wood: It is always a nice day there. It is always the same nice day.
snips(alarm): That is the Hedger. He does the Emperor's roses. He is not even cross with things. He just thinks that they would look better if they stopped.
linden: East, then. There is a gate in the hedge, with no handle, because it was never meant to be opened. I think that if you ask it nicely, it will be very embarrassed.
@set gardenopen
@done asking
@quest garden

=== c2.linden4
linden: You have brought me something flat, and it is laughing.
* You put the book in her hands. She opens it, and somebody laughs, the same laugh, again and again. She shuts it.
linden: That is Hollis the ferryman, at his own wedding. He laughed like that once. Once! It was the best thing I heard that year. And they have made it do that.
snips: There are shelves of them. He sends them to Shearhold. The Emperor listens to them at night, when he thinks that nobody is up.
brindle: What does he want with voices?
snips: I do not know. He never talks back to them. He just sits there with his lamp.
* For a moment nobody says anything, and you wish that you had not been told that.
pip: Tell her about the ladder.
? You tell her about the order: the Heart Tree, and the dotted line.
- It is tomorrow. It is in the plan for tomorrow.
  linden: In that garden it is never tomorrow. That is the only luck we have had. Go now, while it is still today.
- We are going to stop him.
  linden: I know. I heard you decide, on the stairs. Your boots changed.
thistle: I heard the end of that. I have nine guards. I am bringing eight. Somebody has to watch the... no. I am bringing nine.
@set heartopen
@done garden
@quest hedger

=== c2.linden5
@bring snips 9 8 n snips
@bring thistle 12 7 w thistle
* Every horn in the hall is talking. Water runs down the outside of the trunk and in at one of the windows, and nobody has shut it.
linden: Come in! Come in, you are dripping, I can hear you dripping. Say something. No, do not, I will not be able to hear it!
sorrel(happy): There is a man in number six selling a horse! There is somebody singing in number two! It is ALL back, it all came down with the rain, it went straight into the ground, and up!
linden: Squire. The book that you carried. Have you got it still?
* You look for it. It has gone soft in the rain, and the pages have come open, and there is nothing pressed in them any more. Only wet leaves, and one of them has begun to root.
@take voicebook 1
? His cough was in there. That was adequate.
- I would have liked to keep it.
  linden: I know. So did the Hedger. That is the whole of what was wrong with him, you know. It was not that he did not love them.
- It is better where it is.
  linden: Is it? You are allowed to say so and not feel it yet.
linden: Put your ear to that one. The horn by the door. I kept it free.
* You put your ear to the horn. Leaves. A drip. And then a young frog, out of breath, a hundred steps away and forty years ago:
* I am going to be a knight. I am going to stand between. I have decided. What do you think, tree?
* And the tree, which only ever said back what it was told, had said: What do you think?
* And the young frog laughed, and said: I think I am going to need a bigger hat.
@wait 0.6
* It is not a page. It does not say it again. If you want to hear it, you will have to come back, and wait, and be lucky.
brindle: He never told me he had been afraid of the hat.
snips: Is {me} all right? Is this the kind where you hug, or the kind where you look at the wall?
pip: Both. Come here.
thistle: There is post. An owl came in with a crown on her bag. She would not give it to anybody but the squire, and she would not say please.
@give royalletter
* To the squire who has been breaking the Emperor's things. Come to Lilyhold. Bring the letter you have been carrying since Lily Day. (I know about the letter.) There is to be a ball. I am sorry about that. Wear something that you can run in. L.
pip: L. L! That is the QUEEN! The Queen has got OUR handwriting! I mean we have got hers!
brindle: "Something that you can run in." I like her already.
linden: Two days east, and the road is open. Go in the morning. Tonight there is honey, and dancing, and a very bad poem. And squire: leave a word with the wood before you go. It likes to have something to look forward to.
@done hedger
@set ch2done
* They left at first light, in the rain, and nobody minded. Four of them now. One was singing, one was telling her not to, and one was walking twice as far as the others, because of running ahead and coming back.
* The wood said goodbye. It had never said that before, not first.
@end ch2

=== c2.sorrel1
sorrel: Oh good, a hero. I am Sorrel, I am learning to be the next Listener, and the first rule is not to talk so much, and I am not very good at it yet.
sorrel: There are five very old trees out there. The oldest voices in the wood are in them, older than Canopy, older than anybody. And he is trimming more every day, and nobody has ever written them down!
sorrel: Would you go and listen? Put your ear to the bark, and wait. And remember it exactly. I would go myself, but I am not allowed past the third branch, because of the time with the goose.
@quest oldvoices

=== c2.sorrelwait
sorrel: Five old trees, the ones with a hollow like an ear. South of the oak, west over the brook, north, far north-west by the library, and out by Echo Pool. Exactly, mind! Every word!

=== c2.sorrel2
sorrel: Tell me! No, wait, I need my good pencil. Now tell me!
* You tell her all of it. The baker. The soldier. The two at the brook. The one who only said "oh". She writes with her tongue out.
sorrel: And the fifth? The one by Echo Pool?
? What do you tell her about the fifth?
- Exactly what it said. "Wrap it well, and tell them it is a hill."
  sorrel: Wrap WHAT well? That does not mean anything. Unless... no. It is only a very old voice, talking in its sleep.
  brindle: Yes. Write that down. Talking in its sleep.
  @set toldsorrel
- It was hard to hear.
  sorrel: Oh. Well, four is more than anybody ever had.
  * Brindle looks at you for a while. She does not say thank you. It is the loudest thing she has not said all day.
  @set keptsecret
sorrel: I am going to be the first Listener who writes things DOWN. Linden says that is cheating. She says it with her eyes shut, but she says it smiling.
@done oldvoices

=== c2.sorrelchat
@if d:hedger
sorrel: I have filled four books since the rain, and I have only done the left side!
@else
sorrel: Shh! I am listening. ...I heard you come in, so that is one.
@end

=== c2.ear1
* An old tree with a hollow in it like an ear. You put yours against it.
* Four dozen, says a tired voice, and it is only Tuesday. If one more person asks me whether they are fresh, I am going to become a soldier.
@if !ear.1
* A baker, before there was a Reedwick. You wonder whether they did.
@set ear.1
@count voices
@end

=== c2.ear2
* The bark is warm. Somebody is whispering.
* I am not going to run. I am not going to run. I am not going to run. I am going to run.
* Then feet. Then, after a long time, the same feet, coming back.
@if !ear.2
pip: They came back. Did you hear? They came BACK.
@set ear.2
@count voices
@end

=== c2.ear3
* Two voices, very young, and water behind them.
* If we never say it, then it will not be true. Then nobody will have to go home. All right. All right.
* And then nobody says anything, for as long as you care to listen.
@if !ear.3
brindle: I expect that they said it in the end. People do. It is a relief, mostly.
* She does not seem to be talking about the two at the brook.
@set ear.3
@count voices
@end

=== c2.ear4
* This one is so old that the hollow has nearly closed. You have to put your whole head in.
* Oh, says somebody.
* That is all. You have never heard anybody say it like that. It is what you would say if you came round a corner, and there was the world.
@if !ear.4
@set ear.4
@count voices
@end

=== c2.ear5
* The oldest of the five. It has roots in Echo Pool, and it talks slowly, in a clear, cold, tidy voice.
oldvoice: Wrap it well. Nine times nine. And tell them it is a hill.
youngvoice: And if it wakes, my lady?
oldvoice: Then we had better have been right.
@if !ear.5
* You look round. Brindle has gone the colour of paper.
? What do you say?
- Brindle? Who was that?
  brindle: Nobody. The wood is old. It mishears.
  pip: It does not mishear. That is the whole THING about it.
  brindle: Then it is the first time. Shall we go? My feet are wet.
- Say nothing.
  * She sees that you saw. After a moment she nods, once, the way that you would nod to somebody holding a door.
  brindle: Ask me at the Hill. I promised you that. Ask me at the Hill, and not before.
@set ear.5
@count voices
@end

=== c2.count1
@if d:hideseek
* The tree is quiet, and it is not the bad kind. It is the quiet of somebody who has gone in for his supper.
@else
* A young voice, muffled, as if it had its face against the bark.
* Ninety-six. Ninety-seven. Ninety-eight. Ninety-nine. One hundred! Coming, ready or not!
* Quick feet. Leaves. Then: Umber? Umber, I cannot find you. Umber, you win. You can come out now.
* And then, after a while: One. Two. Three.
@if !countfound
pip: He is still counting. How long has he been counting?
snips: Is somebody going to tell him?
@set countfound
@end
@end

=== c2.umber1
umber: Eh? Sit, sit. Mind the step, it is not there.
umber: Can you hear counting? No? I thought I did, when the wind was in the north. I get it most years about now, and this year it was fainter.
umber: I had a brother, you see. Russet. We played hide and seek, the whole summer that I was seven. He counted, and I hid. I was a very good hider. I once hid for a day and a half.
umber: And then one afternoon he was counting, and I had the best place that I ever had, and they came to fetch us in, because of the fever. And they carried him home first. And I never came out, do you see. I mean I came out. But I never came out so that he could FIND me.
? What do you say?
- I will listen for him.
  umber: Would you? North of the big oak, it would have been. He always counted on the same tree.
- That was a long time ago.
  umber: Eighty years. It is a long time to be hiding. My legs have gone quite stiff.
@quest hideseek

=== c2.umberwait
umber: North of the oak. A tree with a dip in it, about so high. No. He was only small. About so high.

=== c2.umber2
? He looks up. He can see it in your face.
- He is still there. He is still counting.
  umber: Is he? Up to a hundred? He never could do the seventies.
- He asked for you.
  umber: Did he sound cross?
  ? Did he?
  - No. He sounded as if it was a good game.
    umber: It was. It was the best one.
  - He sounded a bit worried.
    umber: He would. He was the elder. He was ever so good at being the elder.
* He gets up. It takes some time. He looks for his stick, and it is in his hand.
umber: Seventy-nine steps down, isn't it? I have not been down since... Well. You go on ahead. I should like to come at my own speed, and be a surprise.
@next hideseek

=== c2.umber3
* Old Umber is standing with his hand on the tree. He has put on a clean collar.
* Ninety-eight. Ninety-nine. One hundred! Coming, ready or not!
* He does not move. He looks at you, like a boy who has forgotten his line.
? Help him?
- Say: "It is your turn."
  * He nods.
- Do nothing. Take his hand.
  * It weighs about as much as a leaf.
umber: Here I am, Russet.
* The quick feet stop.
umber: I was behind the water butt. I was there the whole time. You walked right past me. I nearly laughed.
@wait 1
* Nothing in the wood says anything. And then, quite close, as if someone had come round the tree with their hands out:
* FOUND you!
@wait 0.8
* And you hear them laugh, the two of them. One of them is standing next to you, and he is seven.
umber: Well. There we are. My word, though, that was a good place.
umber: This was in the grass there. It has been there every year, and I never liked to pick it. I think that he would say it was yours.
@done hideseek

=== c2.umberchat
umber: We have started again. It is my turn to count. I do it from bed. I have told him: no further than the brook.

=== c2.burl0
* The biggest frog you have ever seen is hitting the smallest hammer you have ever seen, very gently.
burl: Oh. Hello. I am Burl. I make the, the. Things. Out of the other things.
pip: Pegs! You made the PEGS! Sir, I would like to shake your hand. I would like to shake both of them.
burl: Nobody ever says about the pegs.
* He turns away for a moment and does something to the fire.
burl: This is a root forge. You do not burn the wood, you ask it to be warm. It will do, if you are nice. I can show you ironbark. It is the, the. Hard one.
@recipe barkblade
@recipe acornsling
@recipe whisperstaff
@set metburl

=== c2.burl1
burl: I only use what falls. Branches, and that. But nothing is falling. The trees are holding on to everything. They are scared, and when you are scared, you hold on.
burl: If you find some ironbark, and amber. Lying about. Do not pull. Then I could show you how to make the, the. Shirt. The hard shirt.
@quest rootfire

=== c2.burlwait
burl: Six of the ironbark, four of the amber. Only what is lying down. If it is still holding on, let it.

=== c2.burl2
* You put it on the bench. Burl picks up one piece of amber and looks through it at the fire for so long that Pip coughs.
burl: There is a bee in this one. She is going home. Look. She has been going home for ten thousand years, and she is still pleased about it.
@take ironbark 6
@take amber 4
burl: I will put her in the window. Here. This is how the hard shirt goes. And the, the. Pip's one. With the amber.
@done rootfire

=== c2.burlchat
@if d:hedger
burl: Things are falling again. Three branches this morning. One of them nearly got me. It was lovely.
@else
burl: I made you a peg. It does not go to anything. I just thought.
@end

=== c2.burlwall
* The tools hang on the wall in order of size. Under every one Burl has painted its name, so as not to have to remember it. Under the last hook it says THE, THE.

=== c2.fig0
fig: Sit, sit, sit! You are thin, you are thin, and you, sister, you are a coat on a stick! I am Fig, everybody is my niece, soup is on. Do you eat acorns?
pip: I eat everything.
fig(happy): Marry me. Now, that is the kettle, that is the folding table, help yourselves. I will show you honey tea, two spoons of comb, one of leaf, and thornballs, which are not for eating. I had to put up a sign.
@recipe honeytea
@recipe whisperink
@recipe thornball
@recipe sapbomb
@recipe fernrobe
@recipe acorncap
@set metfig

=== c2.fig1
fig: Look at this shelf. Look at it! Forty jars, I had. Forty! I count them every night, it is how I get to sleep, and last night I got to six and was wide awake!
snips: It was not me.
fig: I know that, poppet, you leave buttons. This one leaves FUR.
fig: It goes down the trunk, and off to the west, in drips. Somebody is dragging a jar with a crack in it. Go and see, will you? But go gently. Nobody steals thirty-four jars of honey because they are happy.
@quest honey

=== c2.figwait
fig: West, along the bottom road, look for the drips. And take a sandwich. No, take two. No, take the loaf.

=== c2.fig2
? Auntie Fig has the ladle ready. What do you tell her?
- It was a mother, with two little ones. She had a thread round her neck.
  fig: Oh, the poor lamb.
- It was a bear.
  fig: A bear? In my larder? How did she get up the... never mind. What sort of a bear?
  ? What sort?
  - The sort with two hungry cubs.
    fig: Oh, the poor lamb.
  - A very large one.
    fig: Then she will have been very largely hungry.
fig: And that thread would not let her go out and find her own. So she came all the way up here at night, on tiptoe, a BEAR, for the babies. And there was I with my ladle.
fig: Right. One jar on the bottom step every Friday, that is what we will do. No, two. And this is for you, and this is how to make it, and if you skip the salt I will know.
@done honey

=== c2.fig3
? You tell Auntie Fig about Mr. Tines.
- He is a rake. He is very gentle.
  fig: Is he tidy?
  ? Is he tidy?
  - He is the tidiest person I ever met.
    fig: I have forty tables, and people eat OUTSIDE, under TREES. Do you know what falls into the soup? Send him up!
  - He is trying to stop.
    fig: Then he can stop here, where there is something to do.
- He needs a job where nothing gets cut down.
  fig: Leaves in the soup, that is what I have. Every day, leaves in the soup. Send him up! And tell him that he gets the soup.
fig: Used to be with THEM, did he? So was my second husband. He came round.
@set tineswork
@done deserter

=== c2.figchat
@if d:hedger
fig: It rained in the soup! It rained in the soup, and nobody would let me take it off the table! It was the best soup I ever made!
@else
fig: Six jars. One, two, three, four, five, six. It does not take any time at all. I lie there.
@end

=== c2.figjar
* Honey. The label says SUMMER, THE GOOD ONE. It has been put right at the back, where a person would have to really look.

=== c2.madder
madder: Mind your heads. Everything hangs, nothing stands. It is a rule of mine, ever since the shelf.
@if d:hedger
madder: Do you know what rain does to a dye shop? The whole street is purple. I have never been so happy.
@else
madder: I had a green this spring that I was proud of. Then I looked at that garden of his from up here. It is my green, and he has got it on EVERYTHING.
@end
@shop madder

=== c2.rowan1
rowan: Do you know what the worst thing is about living up a tree? Dropping your ball.
rowan: Also there is a thief. I hope that they are a GOOD thief, with a cape.

=== c2.rowan2
rowan: They did not have a cape. But they got my ball back! They went down for it at night, and they climbed up the OUTSIDE.

=== c2.rowan3
rowan: I dropped my ball on purpose to see how big the splash was.

=== c2.nut1
hazelnut: It is hard to sleep now. You never think about a noise until it stops. My gran's voice was in the tree by our window. She used to say goodnight.

=== c2.nut2
hazelnut: She said it last night. Goodnight, Hazelnut. Put your socks in the basket. I put them in the basket.

=== c2.looser1
thistle: You free them. The animals. I have watched you, from the fourth bridge. You break the thread, and they shake themselves and go home, and they do not bite you.
thistle: I used to know them all. There is a stag that let me ride him when I was small. He ran at my patrol on Monday, and he did not know me.
thistle: I am no good at asking. Consider yourself asked. Every collar you can get off. Start with a dozen.
@quest looser

=== c2.looserwait
thistle: Stags, owls, bears, badgers, hedgehogs. A dozen. I keep a list. I say their names when you bring one in. Not out loud.

=== c2.looser2
thistle: Twelve. I saw. Old Bracken came to the foot of the oak last night. The stag. He stood there until I came down.
? What happened?
- Did he know you?
  thistle: He put his nose in my pocket, where the apples used to be. There has not been an apple in that pocket for twenty-six years.
- Were you afraid?
  thistle: Of course. I went down anyway. Is that not how it goes, with your lot? Stand between?
thistle: Here. This was made for a guard who was braver than me and rather wider. You will grow into one of those.
@done looser

=== c2.fort1
dot: You did not put them in a jar. So you can know about the fort. It is up behind our house, and there is a rule.
dot: The rule is no grown-ups. You are not a grown-up. The sister is, but she looks as if she would like to sit down.
dot: It needs a flag. I have got a stick. I have not got the flag part. Snips says you can make things. Can you practise first? The last person who helped me did not practise, and now it is a hammock.
@quest fort

=== c2.fortwait
dot: First you practise. Any table, any kettle. Then you find the fluffy stuff that flies, thistledown, because a flag has to want to fly. Five. Then you come to me, and say the password.

=== c2.fort2
dot: Halt! Who goes there? Password!
? What is the password?
- Marmalade.
  dot: That was LAST week.
  ? Think.
  - It is always us.
    dot(happy): YES. How did you know? That is the REAL one!
  - Please.
    dot: That is not it, but it is so polite that it opens the gate. That is also a rule. I just made it.
- It is always us.
  dot(happy): YES. Nobody ever gets it! Snips cried when I told them it!
@take thistledown 5
* It takes the whole afternoon. The flag goes up on the stick, and the wind takes hold of it, and for a moment all of Canopy looks as if it was sailing somewhere.
snips: I have never been IN one. A fort. I have only ever been in a box.
dot: It is the same, but you can get out.
dot: I made a small flag as well, for you. You have to wear it when you are being brave. It says who is on your side.
@done fort

=== c2.wick1
* An old frog is standing under a lamp with a very long match. He is lighting the air next to it.
wick: Is that you, Moth? No. Heavier. Somebody with a saucepan.
? Good evening?
- A little to the left.
  wick: Left! There she is. Thank you. I can see that they are ON. I cannot see what they are on AT, these days.
- It is a helmet.
  wick: Of course it is. My mistake. It rings like a good one, too.
wick: Old Wick, lamps. Fifty-one years. There are six on the round that I cannot manage any more. It is the edges. I am not afraid of the dark, but I have started to be rather careful about the edges.
wick: Take the long match. Six lamps, and there is a window by each one. Look in as you go, would you? It is not nosy if you are the lamplighter. It is half the job.
@quest lampround

=== c2.wickwait
wick: Rain barrels, the ropewalk, Fig's back step, old Umber's, the little house with the fort, and the front of the Hall. Always in that order. It does not matter, really. But always in that order.

=== c2.lamp1
* You reach up with the long match. The lamp by the rain barrels goes gold.
* In the window two branch guards are playing cards. One of them has won, and you can see it from here. He looks at the other one, who has had a letter from the east today and has not opened it.
* He puts his good cards back in the pack, face down, and says: "Well, that is me beaten. Again."
@set lamp.1
@count lamps

=== c2.lamp2
* The lamp on the ropewalk was only sulking. You turn the wick up, and it comes round.
* A weaver sits behind the glass with a basket of odd socks, one of everybody's. She holds up a red one and a blue one, and thinks, and sews them together at the toe.
* She has made a scarf out of them. It is eleven feet long. It is not for sale. It is for the oak, she tells the cat, for the winter.
@set lamp.2
@count lamps

=== c2.lamp3
* The lamp on the back step has a moth in it. You wait until it has finished what it was doing.
* Auntie Fig is laying the table. Four bowls, for four people. Then she looks at the door, and puts out one more, and fills it, and puts a plate on top to keep it hot.
* By the scrape marks on the step, somebody small and made of metal comes for it when nobody is looking. She has put a cushion there.
@set lamp.3
@count lamps

=== c2.lamp4
* This lamp has a dent in it, from a ball. It lights at once. It has been looking forward to it.
* Old Umber is asleep in his chair with his mouth open. There are two cups on the table, and both of them are his. One says ME on it, in a child's writing, and the other one says HIM.
@if d:hideseek
* The one that says HIM is not dusty any more.
@else
* The one that says HIM has a little dust on it. Only on the outside. Somebody washes the inside every day.
@end
@set lamp.4
@count lamps

=== c2.lamp5
* You light the lamp by the little house with one hand, because there is a sign on it: QUIET PLEASE THE FORT IS ASLEEP.
* Dot's mother is reading a story out loud. Dot has been asleep for quite a while. You can tell, because her crown has slid down over one eye.
* Her mother looks at her, and looks at the book, and goes on reading, a bit more quietly. She wants to know how it ends.
@set lamp.5
@count lamps

=== c2.lamp6
* The last lamp hangs in front of the Listening Hall. The match is nearly down to your fingers. It catches.
* Inside, Linden has shut every one of the brass horns. She has taken off her shoes. She sits there with her eyes closed, hearing nothing at all, with a face like somebody in a warm bath.
* Without opening her eyes she lifts one finger to her lips.
@set lamp.6
@count lamps

=== c2.wick2
wick: All six. I heard them go up. A lamp says "oh", when it lights. Very quietly. Well? What was in the windows?
? What do you tell Old Wick first?
- The guard who lost on purpose.
  wick: Nettle's boy. He is the worst card player in Canopy. He has worked very hard at it.
- The fifth bowl at Auntie Fig's.
  wick: There was always one bowl too many at Fig's. When I was courting, it was mine.
- The mother who read on.
  wick: Ha! Mine did that. I used to lie there with my eyes shut, so that she would go on to the end.
* You tell him the rest. He listens with his face turned to the lamps, as if they were a fire.
wick: My Maudie was poorly, the last two winters. She could not get up. But our bed was by the window. So I turned the round about, to finish at our door, and she lay there and watched me come home, one lamp at a time.
wick: She used to say: "I saw you at Fig's. I put the kettle on." She could not put the kettle on. But she said it.
? You look along the lamps.
- Which door was yours?
  wick: The one by the Hall. It is a broom cupboard now. It is still the last one on the round.
- I will do the edges, whenever I am here.
  wick: That is a promise, is it? I had heard you were careless with those. Good.
- Stand next to him for a while.
  * You stand there. A little wind goes along the bridges, and the six lamps nod, one after another, in the right order.
wick: Go on with you. I know what I cannot see from here. It is still there. That is a thing worth having found out.
@done lampround

=== c2.wickchat
@if d:hedger
wick: Rain! They hiss, in the rain. All of them together. It is like applause.
@else
wick: Is that my saucepan? All six are on. I counted the "oh"s.
@end

=== c2.give1
* Somebody has left a crate by the fort. There is a note on it, in round letters: THINGS THAT WERE NOT OURS. WE DID NOT KNOW. NOW WE DO. SORRY. S.
* Behind the crate, two blades stick up, trying to look like part of the crate.
pip: Snips?
snips: There is nobody here. It is a crate.
? What do you do?
- Good evening, crate.
  snips: ...Good evening. The crate would like to be left here and found by somebody nice.
- Come out. We will do it together.
  snips: TOGETHER together? You would stand next to it?
snips: It is four things. Dot helped me with the list. We thought that if I left them here and ran, then everybody would have them back, and nobody would have to look at me.
brindle: That is how you give back a thing. It is not how you give back a sorry. That one has to be handed over. It is dreadful. It takes about a minute.
snips: A whole MINUTE?
snips: All right. A lunch tin, for the guard down by the barrels. A gold ring that goes with an ear, for the lady with the colours. One slipper, for Mr. Umber. And this.
* It is a climbing hook, very old, and worn as bright as a coin. There is a letter B on it.
snips: It was in the guard house, in a box, at the back of a drawer, inside a sock. I thought: that is where you put something that nobody wants.
* Nobody says anything for a moment.
pip: ...No, Snips. That is not what that means.
@quest giveback

=== c2.givewait
snips: A tin, a ring, a slipper and a hook. I have been practising. "Hello. It was me." Is that too long?

=== c2.givetin
snips: Hello it was me here is your tin. I washed it.
guard2: My LUNCH tin! I said it was squirrels. I wrote a report about the squirrels.
snips: There was a sandwich in it. There is not a sandwich in it now. I am sorry about the sandwich.
guard2: What kind was it?
snips: ...Cheese?
guard2: Oh. No, that is all right then. My mother makes those. Between you and me, I had been giving them to the squirrels.
@set gave.1
@count given

=== c2.givering
snips: Hello. It was me. This is yours, and I am sorry. It was so SHINY. I thought that it wanted to come.
madder: My good hoop! And you have polished it! Turn round, let me look at you. Hm. You are steel, are you not? With the light behind you, you are nearly blue.
snips: Is that bad?
madder: Darling, there are people who have asked me for that blue for eleven years.
snips: ...Do you want to put me in a jar?
madder: I want to put you in a WINDOW. But I can see that you are busy.
@set gave.2
@count given

=== c2.giveslipper
snips: Hello, Mr. Umber. It was me. I have got your slipper.
umber: Have you? Ha! And I have been walking about in one, going round to the left. I thought it was my age.
snips: I am sorry. There were two of them. I thought one was spare.
? Snips looks at you. What now?
- Nod. It is going well.
  snips: And I will not do it again. That is the end of the sorry. That is all of it.
- Ask why they wanted a slipper.
  snips: I do not have any feet that a slipper goes on. I wanted to know what it was like, having something to put by a bed.
umber: Well now. Do you know, my left foot has got used to the fresh air. You keep that one. Put it by your bed. Then we both have one, and if I ever want it back, I know where you live.
* Snips holds the slipper with both hands and cannot say anything at all.
@set gave.3
@count given

=== c2.givehook
* Snips walks up to Captain Thistle. It is about nine steps. They do it in thirty.
snips: Hello. It was me. I took this out of your drawer. I did not know what it was. I still do not know. But I know that I should not have.
* She sees the hook. She goes so still that the guards on the next bridge stop walking.
thistle: That was Burdock's.
* You know that name. The wood has it, somewhere. My brother fell when I was nine.
thistle: It did not fail, this hook. It held. It was the rope that was cut. They brought me the hook, and they said, look, it is as good as new. As if that was the good news.
snips(sad): I thought nobody wanted it. It was right at the back.
thistle: It was at the back because I wanted it too much.
? Snips is shaking. The whole pair rings.
- Say nothing. It is their minute.
  * You stand there. It is a long minute. It is the longest one that you have ever stood next to.
- Put a hand on Snips.
  * The ringing stops, or nearly.
snips: You can put me in the jar now. If you want. I would understand. I would like the lid to have holes.
* Captain Thistle looks at them for some time. Then she clips the old hook on to her belt, on the left, where there has been an empty ring for twenty-six years.
thistle: There. That is where it goes. It was never meant to live in a sock.
thistle: I had forgotten how bright it was. I thought it had gone dull. I never looked.
thistle: I am not saying that it was all right. It was not. I am saying that I am glad I have it out. Those are two things. You may have both.
snips: Both?
thistle: Do not make me say it again, scissors. Off you go. And put your slipper on, it is a cold night.
@set gave.4
@count given

=== c2.give2
snips: All of them! That is all of them! There is nothing in the crate now but crate.
? How was it?
- You did that.
  snips: I did! It was HORRIBLE! Can we never do it again? By never doing any of the first part again?
- Was it a minute?
  snips: It was four minutes. I was counting. I am going to tell everyone at the box. You can just SAY it. It is not even against the rules. I looked inside the lid.
brindle: I know people of seventy who have not managed one of those.
* She says it lightly. She is looking at the crate, not at you.
snips: We put a thing in it for you. Dot folded it. It is not stolen! She has got a RECEIPT!
@done giveback

=== c2.sallow1
* A thin frog is lying under a tree with a notebook on his face.
sallow: Do not look at me. I am a ruined frog. I have written four thousand poems about the moon, and do you know what the wood said to me this morning?
* Oh moon, you are round, say the trees all about, wearily. Oh moon, you are round, like a coin, that is round.
sallow: It did VOICES.
sallow: One good one. That is all I ask. One poem that it would be glad to say again. You have an honest face. Help me. I have the first three words, and they are: "In the wood".
? Help him write it? How does it go on?
- In the wood, before the rain,
  @set pm.a1
  sallow: Rain! We have not had any for a month. I had forgotten that there WAS rain. Oh, that is good. It aches.
- In the wood there is a frog,
  @set pm.a2
  sallow: There is, isn't there? I never thought to put him in.
- In the wood it's very dark,
  @set pm.a3
  sallow: Dark. Yes. And nobody has compared it to a coin. Go on!
? The second line.
- somebody forgot a word,
  @set pm.b1
  sallow: Forgot it. Yes. It is always on the tip of a leaf.
- sitting on a mossy log,
  @set pm.b2
  sallow: Is it a comfortable log? No, do not tell me. Leave them wondering.
- and the dark is full of ears,
  @set pm.b3
  sallow: Ears! I have gone cold!
? And the last line. It has to be true, or the wood will know.
- and I said it, and it heard.
  @set pm.c1
- and I am not lost at all.
  @set pm.c2
- and I miss you. That is all.
  @set pm.c3
* He writes it down. He reads it. He takes off his hat.
sallow: There is no moon in it.
sallow: There is no moon in it at ALL. I must go up. I must read it to everybody, before I add one!
@quest poet
@set poemdone

=== c2.sallow2
sallow: In the wood. In the wood. In the wood...

=== c2.sallow3
* A crowd has come. It is a polite crowd. Some of them have brought cotton for their ears.
sallow: It is a short one.
* Several people clap.
@if pm.a1
sallow: In the wood, before the rain,
@end
@if pm.a2
sallow: In the wood there is a frog,
@end
@if pm.a3
sallow: In the wood it's very dark,
@end
@if pm.b1
sallow: somebody forgot a word,
@end
@if pm.b2
sallow: sitting on a mossy log,
@end
@if pm.b3
sallow: and the dark is full of ears,
@end
@if pm.c1
sallow: and I said it, and it heard.
@end
@if pm.c2
sallow: and I am not lost at all.
@end
@if pm.c3
sallow: and I miss you. That is all.
@end
* Nobody moves. Auntie Fig is holding her ladle against her chest.
* Then, far down in the ferns, a tree says it back, slowly, and it does not do a voice.
sallow: Ah. So that is what that is like.
@done poet

=== c2.sallowchat
sallow: I have not written anything since. I am so happy. I keep looking at the moon, and it is just THERE.

=== c2.tines1
* A tall rake in an apron is standing in the grass with his back to you, trying to put a leaf back on a tree.
tines: Oh! Oh dear. You have caught me. I am Mr. Tines, I am a raker, second class. I was told to rake the forest. It was quite a long job.
tines: I like leaves, you see. I like them when they are down, and I thought: what a nice lot of raking. And then I got to the end of it and looked round, and there was not any forest. There was only tidy.
? What do you say?
- Why do you not stop?
  tines: I did, on Thursday. I have been standing here since. I do not know what one does next.
- That leaf is not going to stay on.
  tines: No. I have tried spit. It is good of it to let me.
tines: They burn them, the ones that whisper. At six o'clock, by the wall. I cannot stand and hear it. If somebody were to gather up a few before then, seven, say, I could bury them. Properly. With an acorn. I have read about it.
@quest deserter

=== c2.tineswait
tines: Seven whispering ones. They will be asking for the salt, or for somebody called Margaret.

=== c2.tines2
@take whisperleaf 7
* You hold the light, and Mr. Tines rakes a small hole with one tooth. He puts them in one by one, and he says "there you go" to every leaf. The last thing you hear is a very small voice saying: Margaret?
tines: An acorn on top. Then you wait for eighty years. That is what it says.
tines: I should like to see that. I should like to be somewhere that has things falling on it, and to pick them up, and for there to be more tomorrow. Do you think there is any place like that?
? Is there?
- I know somebody with forty tables under trees.
  tines: FORTY.
- I will ask in Canopy.
  tines: Would you? I have a reference. It says: slow.
@next deserter

=== c2.tines3
tines: I will wait here. I am good at leaning.

=== c2.tineschat
tines: Eleven leaves in the soup today, and an acorn. I got every one of them out, and tomorrow there will be MORE. Oh, squire.

=== c2.tock1
tock: Good. Morning. I said. I would see you.
pip: How did you get here before US? You are a SNAIL!
tock: I did not. Stop. For lunch.
tock: I have post. From a sergeant. He gave it. To a bird. The bird. Gave up. I do not. Give up.
@give postcard
* It has a picture of a grey tower on it. On the back, in very straight letters: I asked the question. I have been put in a cage, as expected. It is a tidy cage. I have not had an answer, which I believe is one. The road you will want goes through Mossgrove. Mind the hats. N.
? What do you think?
- He went back, and he asked.
  brindle: It is a brave thing, to go home and ask why. I know people who have put it off for years.
- We should get him out.
  pip: Out of SHEARHOLD? That is where all of them live! ...Put it on the list.
- It really is a very tidy postcard.
  pip: There is a ruler line under his name. He ruled a line under his own NAME.
@set gotcard

=== c2.tock2
tock: There is. An owl. She has offered me. A job.
? What as?
- A postman?
  tock: A paperweight.
- Congratulations?
  tock: As a. Paperweight.
tock: Nobody. Is faster. Than an owl. She says. It is on. Her bag.
tock: You are. Quick. If the letter. To the badgers. Got there first. By frog. It would be. A great day. For feet.
@quest owlpost
@goto c2.tock3

=== c2.tock3
tock: The box. Is in the west. By the sett. She flies. When I say. Now.
? Race the owl post?
- Now!
  @bring owlflier 58 88 w owl*
  @send owlflier 22 80 w
  @race post 21 21 80
- In a minute.
  tock: I have. A great many. Minutes.

=== race.post
@if race.post.win
* You put the letter in the box, and lean on it, and breathe. A shadow goes over. It goes over again, slower.
post: Hoo. Was there a wind?
pip: There was a FROG.
post: ...Hoo. I will have to change the bag.
@else
* The owl is sitting on the box with her eyes half shut, as if she had been there since breakfast.
post: Hoo. Do try again. It passes the time. The snail says when.
@end

=== c2.tock4
tock: I saw. The end of it. I set off. When you did.
tock: She has painted out. The word. Nobody. On her bag. It says now. HARDLY ANYBODY. Is faster. Than an owl.
tock: I am. The hardly.
@done owlpost

=== c2.tockchat
@if d:hedger
tock: Lilyhold. Is two days. I will leave. Tonight. And be early.
@else
tock: Somebody. Has to be. The last to arrive. Or how. Would the others know. That they had finished.
@end

=== c2.postbox
* A letter box on a post, painted with paw prints. LAST COLLECTION: WHEN SOMEBODY REMEMBERS.

=== c2.postowl
post: Hoo. Express, or ordinary? Ordinary is also express. I only have the one speed.

=== c2.tracks
* Sticky drips, in the grass, and a tuft of brown fur. They go off along the road to the west, and there is a paw print beside them as big as your shield.
pip: It walked in its own honey. Look. It stopped here and licked the ground.
* Further on, a jar with a crack in it has been put down very carefully by a hole in a bank.
snips: That is not a thief's hole. I know about thief's holes. That is somebody's HOUSE.
@set settopen

=== c2.sett1
* It is warm down here, and it smells of earth and fur and summer. Somebody has swept.
brindle: Voices down, all of you. There are little ones in here. You can always tell. It is the quiet of someone holding their breath and theirs.

=== c2.settroot
@sound open
* You pull. Somewhere up ahead a root lifts, and lets go of a door.

=== c2.cub1
* Two round eyes. A honey jar. A very small growl, for practice.

=== c2.bruin1
@if z.bruinsaid
@battle bruin
@else
@set z.bruinsaid
@cam bruin
* She has pushed all the moss in the den into one corner. There are two cubs in it, up to their ears in honey. She is standing in front of them, and she fills the room.
* The thread goes three times round her neck, and off into the dark. It pulls. She digs her claws in, and does not move an inch.
bruin: It says... go out. It says bite the frogs. I will NOT go out. I will not leave them. It says STAY and it says GO, and I will not, I will NOT.
? She is between you and them. She does not know who you are.
- Lower your sword a little. "We came about the thread."
  bruin: Then come and GET it.
- "We only want to help."
  bruin: That is what the hat said.
brindle: She cannot stop, {me}. Somebody has to win this, and it had better be us. Be quick, and be kind.
@cam me
@battle bruin
@end

=== c2.bruin2
@sound snap
@bring bruina 15 5 s bruin*
* The thread snaps like a dry twig, all three turns of it. She sits down, and the floor jumps.
bruin: Oh. Oh, that is quiet. Is that my own head? I had forgotten that it had so much room in it.
* The cubs come out and climb on her. One of them has a jar on its foot.
bruin: I went up a tree and stole. I want you to know that I have never. My mother would have... I counted the jars. Thirty-four. I will pay it back. I am good at fish.
? What do you say?
- There is somebody who counts them too. I think she will understand.
  bruin: Then I should like to meet her. On the ground, if she does not mind. That ladder was not built for me.
- You stood in front of them the whole time.
  bruin: Well, of course I did. Where else would one stand?
  * You have heard that before, somewhere. It sounded just as cross.
bruin: Take this. It is off the bottom of the last jar. It is the best part, and I am not to have any more, I have been told by somebody who is two.

=== c2.bruinchat
bruin: Good day for it, knight. We are doing fish. He has got one! He has let it go! He has explained to it that it is free now. I do not know where he gets it from.

=== c2.cubchat
cub: Grr.
? Well?
- Grr.
  cub(happy): GRRR!
- Put your hands up.
  * The cub falls over with joy.

=== c2.lib1
* Inside the dead oak there are more books than there were trees. They go round the walls in rings, up and up into the dark, and every one of them is breathing very slightly.
pip(happy): Oh, I want to live here.
* Hush, says a shelf.
brindle: Every book in the kingdom is copied here once, on a leaf the wood let go. I spent a winter in this room when I was a novice. I was sick on that carpet.
snips: There is something hooting. Not a good hoot.
* At the far end the shelves have been pulled across the way. A brass plate says: FINISH THE SENTENCE, AND THE SHELF WILL STEP ASIDE. NO GUESSING. NO GUMMING OF PAGES.

=== c2.libdesk
* The librarian's desk. A stamp, a cold cup of cocoa, and a list of books that are late back. At the top: L. SEDGE, "A GIRL'S BOOK OF KNIGHTS AND WHAT TO DO ABOUT THEM", fifty-one years.

=== c2.lect1
@if lib.a
* And the first thing that was ever folded was a lily.
@else
* A big book, open. The writing stops in the middle of a line. "In the morning of the first day the Folder took up the empty sheet, and did not know what to make. And the first thing that was ever folded was a..."
? Finish the sentence.
- Lily.
  @sound page
  * The ink runs on by itself. A LILY, FOR NO REASON, BECAUSE IT WAS PRETTY. Somewhere a shelf clears its throat and steps aside.
  @set lib.a
  @sound open
- Frog.
  * FLATTERER, writes the book, and waits.
- Mistake.
  * The book thinks about this for a long time. NOT THAT ONE, it writes. THAT WAS TUESDAY.
@end

=== c2.lect2
@if lect.2
* And that is the Old Rule, and nobody in it is the best.
@else
* A thin book with a cover of slate. "Stone turns the edge of scissors. Scissors part paper. Paper covers stone. And that is the Old Rule, and..."
? Finish the sentence.
- and nobody in it is the best.
  @sound page
  * THANK YOU, writes the book. YOU WOULD NOT BELIEVE WHAT PEOPLE PUT.
  @set lect.2
- and scissors are the best.
  * That is written there already, a great many times, in very straight letters, and crossed out by an owl.
  snips: Not ALL of us think that.
- and paper always wins.
  * The slate cover gets a little colder. NOT ON A TUESDAY, it writes.
@if lect.2 lect.3
* Up in the reading room, something heavy rolls out of the way.
@set lib.b
@sound open
@end
@end

=== c2.lect3
@if lect.3
* Nine times nine, and nobody was told why. The page after that has been torn out. The tear is very old, and very neat.
@else
* A tall book with a gold edge. "In the reign of Queen Ninefold the frogs folded the greatest sheet that ever was. It took nine years. It was used for..."
? Finish the sentence.
- A flag.
  * NO, writes the book. Then, smaller: THAT IS WHAT WE WERE TOLD AS WELL.
- Nobody was told.
  @sound page
  * The book lies still for a moment. Then it writes, very small: NOBODY WAS TOLD.
  brindle: You need not have picked that one up. There are others.
  pip: Brindle, do you know what...
  brindle: I know that it is late, and that there is an owl.
  @set lect.3
- A tablecloth.
  * The book laughs so hard that it loses its place.
@if lect.2 lect.3
* Up in the reading room, something heavy rolls out of the way.
@set lib.b
@sound open
@end
@end

=== c2.tawny1
@if z.tawnysaid
@battle tawny
@else
@set z.tawnysaid
@cam tawny
* On the top floor an owl the size of a cart is sitting on a heap of books with his wings round it. His spectacles are on upside down. The red thread goes round him and round the books, like a parcel.
tawny: Closed. We are closed. No lending. Nothing goes out. Nothing goes OUT. If it goes out, it might not come back.
brindle: Mr. Tawny. It is Brindle. You taught me to put a book down open side up.
tawny: They come back with jam on. They come back with corners folded. Better if nobody reads them. Then they are safe. Then they STAY.
? He pulls the books closer. A page tears, and he does not hear it.
- A book that nobody reads is only a box.
  tawny: A SAFE box.
  snips(sad): I was in one of those.
- We only want one word.
  tawny: They all say that! And then it is a sentence!
tawny: SHHHHH!
@cam me
@battle tawny
@end

=== c2.tawny2
@sound snap
@bring tawnya 13 5 s tawny*
* The thread goes. A thousand books breathe out. He takes his spectacles off, looks at them, and puts them on the other way up.
tawny: Oh dear. Oh dear, oh dear. Did I shush a sister of the Lily?
brindle: You hit me with an encyclopaedia.
tawny: Which volume?
brindle: M to P.
tawny: Oh, that is a GOOD one.
tawny: It kept saying: keep them, keep them, they will only be lost. And I do worry about that, you see. It did not have to make anything up. It only had to turn me up louder.
? What do you say?
- Linden sent us. We need the word for asking.
  tawny: Then you want the first book. It is behind me. I have been sitting on it. It is rather warm.
- She misses your hooting.
  tawny: Does she? She always told me that it was dreadful! I shall do some tonight.
tawny: Read it out loud. It is that kind of book. And squire: take it home, if you like. Get some jam on it.

=== c2.tawnychat
@if d:hedger
tawny: The roof leaks on the poetry. I have put a bucket under it. The poetry has never been better.
@else
tawny: Four books out since you were here! One of them has gone to a hedgehog. I am trying not to think about the prickles. It is doing me good.
@end

=== c2.firstbook
* It is a very plain book. There are only a few pages, and the letters are large, as if for a child, or by one.
* On the third day the Folder made the trees. They were very fine, and they did nothing at all. So the Folder sat down in front of the first one, and thought, and said:
? Turn the page?
- Turn it.
  * "Please."
- Say it before you look.
  * Please, you say. You turn the page. It says: "Please."
@if q:asking=2
pip: That is IT? That is the magic word? My mother has been telling me the magic word since I was TWO?
brindle: It would seem that your mother is very well read.
* "And the tree had never been asked for anything. And so it answered. It has been trying to get the words right ever since."
snips: Nobody at home says it. The Emperor says "at once". I did not know that it was a word for getting in. I thought that it was for getting out of things.
@next asking
@else
* "And the tree had never been asked for anything. And so it answered. It has been trying to get the words right ever since."
@end

=== c2.garden1
* You say please to the gate. It opens at once, and looks as if it hopes nobody saw.
* Inside it is a beautiful day. There is one cloud. There is a small warm wind, and a bird sings four notes, and stops.
pip: Oh. That is nice. That is really nice, actually.
* There is one cloud. There is a small warm wind, and a bird sings four notes, and stops.
pip(alarm): ...It just did that.
snips: It is the same one. It is the same day, over and over. He found one that he liked, and he kept it.
brindle: Look at the sundials. There is one in each garden, and they all say noon. If it is always noon, then nothing here can ever open, or shut, or go home.
snips: So we turn them! We turn them on to what comes next!

=== c2.samecloud
@if d:hedger
* There are a great many clouds. No two of them agree about anything.
@else
* One cloud. It is a very well made one. It crosses the sky from left to right in exactly the time that it takes you to notice, and then it is on the left again.
* If you squint, there is a crease in the blue, running all the way across.
@end

=== c2.dial1
@if dial.1
* The shadow is moving. It is a bit late, and it is hurrying.
@else
* A sundial. The shadow has been pegged at noon with a small steel pin. Round the edge it says: I OPEN WHEN THE DAISIES CLOSE.
? Pull the pin and turn it to...
- Morning.
  * The daisies open, which they already were. The hedge does not move.
- Evening.
  @sound turn
  * The light goes long and gold. All over the lawn the daisies shut, like people who have been waiting for someone else to go first. In the north, a hedge says "at last", and leans aside.
  @set dial.1
  @count dials
- Noon.
  * It is noon. It has been noon for a month.
@end

=== c2.dial2
@if dial.2
* The shadow is moving. A rose next to it has dropped a petal, and looks astonished.
@else
* The second sundial. The pin has a tag on it: DO NOT. Round the edge: I OPEN WHEN THE BAT GOES OUT AND THE BEE COMES IN.
? Pull the pin and turn it to...
- Noon.
  * The bees go on as they were. You do not see a bat.
- Dusk.
  @sound turn
  * It turns blue, and cool. A bee goes past you with her bags full, in a hurry. Something small and dark says excuse me. Far off in the south, a hedge yawns and lets go of its neighbour.
  @set dial.2
  @count dials
- Midnight.
  * Everything is asleep, the hedge too. It snores a little. You turn it back.
@end

=== c2.dial3
@if dial.3
* The shadow is moving. You could swear it is humming.
@else
* The third sundial. The pin has been hammered in. Round the edge somebody has scratched, with a thorn, in a thin green hand: I WOULD GIVE ANYTHING FOR A...
? Pull the pin and turn it to...
- Tomorrow.
  snips: It does not GO up to tomorrow. ...Try it anyway?
  @sound turn
  * It goes round once, all the way, past midnight, past the place where it always stopped. For one moment there are stars. Then a morning, a new one, with a different cloud.
  * In the middle of the garden, a hedge falls to its knees.
  @set dial.3
  @count dials
- Yesterday.
  * It is noon, and there is one cloud. That is what yesterday was like as well.
- Tea time.
  * Pip looks hopeful. The hedge does not.
@end

=== c2.frogbush
* A hedge, cut into a frog. It is standing very straight, with a sword, and its hand on its heart. It is much better looking than you are.
pip: They have given you a chin!
snips: That is what he does. He looks at a thing, and he sees the nice one that it could have been. And then he starts.

=== c2.hawthorn1
@if z.hawsaid
@battle hawthorn
@else
@set z.hawsaid
@cam hawthorn
* By the fountain a lady is dancing, all in white blossom, with nobody. Three steps, a turn, a curtsy. Three steps, a turn, a curtsy. The grass is worn through to the clay where her feet go.
hawthorn: How do you do. What a nice day. Do try the roses. How do you do. What a nice day.
brindle: That is Lady Hawthorn. She is the oldest dryad in the wood. She once threw a duke in the brook for picking a primrose.
* Three steps. A turn. As she comes round, you see her eyes, and they are not dancing at all.
? Say something to her?
- What day is it, my lady?
  hawthorn: It is... it is a nice... It is the... What DAY is it?
- May I have this dance?
  hawthorn: Yes. Oh, yes. PLEASE. Tread on my feet. Get it wrong!
* The thread pulls, and she stands up very straight.
hawthorn: Do keep off the grass.
@cam me
@battle hawthorn
@end

=== c2.hawthorn2
@sound snap
@bring hawa 35 19 s hawthorn*
* The thread snaps, and all her blossom comes down at once, like snow off a roof. She stands there, thorny and brown and a bit crooked, and takes the deepest breath you ever heard.
hawthorn: Thirty-one days. The same one! I have eaten the same breakfast thirty-one times. I have admired those ROSES.
hawthorn: He asked me to dance, you know. That was how he did it. He had lovely manners. He said: my lady, you will never be prettier than you are this minute. And I thought that was a compliment.
? What do you say?
- You look better now.
  hawthorn: I look like a bush in November. I know. Is it not marvellous? I may have BERRIES.
- Where is he?
  hawthorn: In the glass house, at the end, behind the last hedge. He is not there now. He took his ladder. But you should see what is on the shelves, and you should see it before you have eaten.
@set ladyfree
@sound open
snips: There are thirty-one roses in that bed, and he has numbered them.
hawthorn: Then I believe I shall start with number one.

=== c2.hawchat
hawthorn: Four. Five. Oh, you are a stubborn one. Go on, squire, the glass house. I am quite all right here. SIX.

=== c2.hawchat2
hawthorn: He has gone north, to the Heart Tree. I would come, but I have only just got my roots back in, and I do not intend to take them out again this century. Give him a scratch from me.

=== c2.hawrain
hawthorn: Rain! In my hair! There is a snail in my hair! And that rose there has got greenfly! Oh, squire. It is going to be such a dreadful, dreadful summer.

=== c2.press1
* It is warm in the glass house, and it smells like a cupboard. There are iron presses with big wheels. There are shelves up to the roof, and the shelves are full of large flat books, and all of the books are murmuring.
pip: I do not like this. I do not like it, and I love a machine.
snips: "Pretty Things." That is what he calls them. He sticks a label on.

=== c2.voice1
* Volume Nineteen. You lift the cover a crack.
* Goodnight, Hazelnut. Goodnight, Hazelnut. Goodnight, Hazelnut.
* You close it. There is a girl up in Canopy who cannot sleep.

=== c2.voice2
* Volume Forty. A crowd, singing, at some harvest or other. It is lovely. It gets to the end of the second line, and starts again at the beginning, and it never once gets to the part where they all come in.

=== c2.voice3
@if gotbook
* There is a gap on the shelf where the book was.
@else
* Volume One. The label says: OLD KNIGHT, WITH COUGH.
* You do not want to open it. You open it.
* Ahem. That was adequate.
* Ahem. That was adequate.
@wait 0.6
brindle: Oh, {me}.
pip: That is him. That is his cough. That is HIM.
? Ahem. That was adequate. Ahem. That was adequate.
- Listen to it again.
  * You listen to it again. It is exactly the same. He is exactly as proud of you as he was a second ago. He is never going to be any prouder, and he is never going to go outside and blow his nose.
- Close it.
  * You close it. It goes on, very small, inside the cover.
brindle: Bring it with you. We will not leave him on a shelf.
@give voicebook
@set gotbook
@end

=== c2.presswork
* Leaves go in at the top with everything that anybody ever said to them. The wheel comes round. They come out flat, and dry, and they never change their minds again.

=== c2.plan
* A desk by the window. A pot of green ink. A drawing of a tree, a huge one, and through it a dotted line.
* TO THE HEDGER. The next piece is under the Heart Tree. Remove the tree. Cut along the line, one piece, do not crease. And send more voices. He plays them at night. By order, E. S.
@give order2
pip: It is another shape. Five long curves, side by side, and a fat one. Hold it up. It is... It is a mitten?
brindle: The one from the marsh was a curve, like a shoulder.
pip: A shoulder, and a mitten. {me}, it is a COAT. He is cutting up the entire world to make himself a COAT!
snips: He has got a coat.
* Nobody can think of anything to say to that.
@if !gotbook
brindle: There is something else that you should see, on that shelf. Volume One. I am sorry. I read the label.
@end
? In the corner of the drawing somebody has written in green ink: "Tomorrow, if it stays fine."
- It has always been fine here. So it was never tomorrow.
  snips: And we turned the dials. So now it is. OH.
- We have to go. Now.
  snips: He is slow with ladders. He likes to look at things first.
brindle: Linden has to hear this. And that book ought to be somewhere where people whisper.
@if !gotbook
@give voicebook
@set gotbook
@end
@set readplan

=== c2.heart1
* It is very quiet at the top of the wood. The grass has been cut in stripes. It is a beautiful day. There is one cloud.
* In front of you stands the first tree that ever said a word. It is not even very big. Somebody has cut one side of it into a perfect half of a ball.
* Behind it there is nothing at all. They have started from the other side.
snips: He is there. He has his good hat on.

=== c2.hedger1
@if z.hedsaid
@battle hedger
@else
@set z.hedsaid
@bring thistle 13 22 n thistle
@cam hedger
* A tall figure stands with his back to you, in a long green coat and a straw hat. He holds up one thumb and looks at the tree past it.
hedger: Do you see it? No, stand here. From HERE. That branch. It spoils the whole line.
hedger: Good afternoon. You have got mud on your boots. It is a pity, you have rather nice boots.
? What do you say?
- Step away from the tree.
  hedger: In a moment. I am nearly done. It is the "nearly" that hurts, don't you find?
- Why are you doing this?
  hedger: Why? Have you looked at it? It is about to go OFF. All of it. Every leaf here is going to be brown by October, and then it will be mud.
hedger: Everything goes off, you know. Roses. Summers. Voices. I am the only one who does anything about it. I catch them while they are still nice. You have one of mine in your bag. I can hear it. An old knight. Isn't he perfect?
? Ahem, says the book, very small. That was adequate.
- He was not perfect. He was alive.
  hedger: Yes. And look where that got him.
  * Pip makes a sound that you have never heard Pip make.
- He never said the same thing twice in his life.
  hedger: Then I improved him.
- Say nothing. Draw your sword.
  hedger: Oh, that is a good line. The arm, and then the blade. Hold that. Hold still. HOLD STILL.
snips: Mr. Hedger, sir? It is me. From the ribbon box. I wanted to say that they are nicer when they move.
hedger(sad): Round tips. They sent me ROUND TIPS. Oh, everything about you is a mistake. Come here. I will put it right.
thistle: Branch Guard! Round the tree! Nobody touches the tree!
@cam me
@battle hedger
@end

=== c2.hedger2
@bring hed 17 17 s hedger
@bring thistle 20 16 w thistle
@bring snips 16 20 n snips
@cam 18 17 1.1
* His hat has come off. He looks for it, and he cannot bear to look at anything else.
hedger: You have trodden on the edging. You have trodden on ALL of the edging.
thistle: Hands where I can see them. Handles. Whatever you have. It is over.
hedger: Is it? Look up.
* You look up. It is a beautiful day. There is one cloud, and right across the blue, from one side to the other, runs a crease.
hedger: Did you think that it just STAYED like this? I had her put up at the corners. It took four days. It is the best thing I ever did. I will not have anybody rain on it.
* He reaches up, and takes hold of a red thread that you had thought was nothing, and pulls.
@sound ring
@shake 2
@fx dust 20 16
@send thistle 24 13 n
* It whips round. It takes Thistle by the ankle, and up she goes, past the branches, past the ladder, up towards the crease in the sky. And out, over the white.
thistle(alarm): Do not cut it! If you cut it, I fall! If you do NOT cut it... Oh, I hate this. I HATE this!
? You have a sword as long as your arm. She is swinging. If you miss, you will hit her.
- Snips. It has to be you.
  snips(alarm): Me? I am not allowed! It says so in the LID!
- Can you do it, Snips?
  snips(alarm): I do not know! Nobody ever let me find OUT!
? They are shaking. It makes a tiny ringing noise.
- You are a safe pair. That is why.
  snips: A safe... Oh. Oh! Because I cannot HURT her! Even if I miss! It was never a... it is a GOOD thing!
- You are allowed. I am allowing you.
  snips: ...Say it again?
  * You say it again.
@pose snips ready
* They run up the ladder. They run up the branch. They run off the end of the branch.
@wait 0.7
@sound cut
@fade white
* Snip.
@fade in
@bring thistle 15 19 e thistle
@bring snips 16 19 e snips
@pose snips none
* It is a very small sound. It is the neatest cut that you ever saw. And Thistle comes down in a heap of moss with a pair of scissors holding on to her collar.
thistle: ...You caught me.
snips: I CUT something! Did you see? Did everybody see? I cut it, and it was the RIGHT ONE!
hedger(alarm): No. No, no, no. That was the corner. That was the one that held the CORNER!
@away hed
@shake 3
@picture folio
* One corner of the sky comes loose. It flaps. Behind it is another sky, the real one, a month deep in cloud. And the blue that you have been walking about under all day opens an eye.
* She had been pegged out flat over the whole garden. The second dragon of the first week. There are still three threads in her.
@picture none
brindle: Folio. The day that the sky was made. {me}, he was using her as WEATHER!
@set foliohere
@heal
@save
@cam folio
folio: NICE, says the dragon, with thunder in it. NICE DAY. NICE DAY. NICE. DAY.
@cam me
@battle folio

=== c2.folioagain
@cam folio
folio: NICE DAY, says the sky, and shows its teeth. NICE. DAY.
@cam me
@battle folio

=== c2.folio2
@sound snap
@bring folioa 20 16 s folio*
@bring thistle 13 20 e thistle
@bring snips 15 20 e snips
@cam folioa
* The last thread goes with a crack that you feel in your teeth. She lies on the grass, all blue, and breathes.
folio: Is it... Am I allowed to... I have had it in for a MONTH.
brindle: Oh yes. Oh, my dear. You go right ahead.
@sound heal
@set beatfolio
@picture rain
* And it rains.
* It does not start gently. It comes down like a whole month that has been kept waiting outside a door. It comes down on the stripes, and the ball, and the ladder. It comes down on every leaf that has forgotten how, and it runs off them, and into the ground.
* And one after another, all the way down to the marsh, the trees begin to talk.
@picture none
folio(happy): OH, that is better. Oh, I do beg your pardon. I do go on, once I start. I am Folio. I am the second day. I am mostly weather, I am afraid. I cry at anything. I am crying now, look, it is hailing.
? What do you say to a sky?
- Are you hurt?
  folio: I am creased. It will fall out. I have never been held to ONE thing before. I did not know that you could be sad and sunny both. It is horrid. I do not know how people do it.
- Quire sends her love.
  folio: Quire! Is she well? Is she still so SERIOUS? The first day, you know. She has never got over it.
- Could you see much, from up there?
  folio: That is the thing. I could see all of it.
folio: They had me up there for a month, looking down. I saw where the pieces are gone from. One in the marsh, like a shoulder. One in the mountains. One off the coast. They are not just holes, little frogs. They go together.
folio: Whatever it is, it is as big as a country. And it is lying on its back.
* The rain does not seem quite so warm for a moment.
pip: So... not a coat.
folio: I have to go and have a proper storm somewhere. It has been lovely. Here. When it is my turn to carry you, let go of this, and it will find me. It goes up. They always do.
@give skyfold
@away folioa
@cam me
* Under the tree the Hedger sits in the rain. His coat has gone dark, and there is a drip on the end of him. He is looking at a dandelion. It has come up right in the middle of a stripe.
? What do you do with him?
- Leave him his hat.
  * You put it on his head. He does not seem to notice. He is still looking at the dandelion.
- Ask him what he sees.
  hedger: It is not even straight, he says. It is not even... It was not here this morning.
hedger: It is going to go off.
snips: Yes. That is when they do the fluffy part. You blow on it. I can show you.
* When you look round from the edge of the wood, they are both sitting there. He has not cut it. After a while he puts out one long careful blade, and holds it over the thing, like an umbrella.
thistle: Snips.
snips: Yes? I did not take it. What is it?
thistle: Nothing. Walk on the inside. The edge is slippery.

=== c2.heartlook
* You put your ear to the first tree that ever said a word. You ask it, please, what it is thinking.
* It thinks about that. Rain drips off its one round side.
wood: Growing, it says.

=== c2.foliochat
folio: I was only passing! I had a bit of drizzle left over. Is that my tree? It IS coming on. Oh no, I am going to cry again. Have you got a hat?

=== c2.snore
* A round green hill, with trees on it. It was not on Linden's map. It goes up a little. It goes down a little.
pip: Hills do not do that.
* A thread goes right round it, as thick as a rope, and off to the south. You have a feeling that you should ask somebody first.

=== c2.hummock
@sound snap
* The thread round the hill goes off like a bowstring, and three trees fall over in surprise.
hummock: HMM? OH. HAVE I BEEN UP?
* It is the slowest voice you have ever heard. It has gravel in it, and a nest.
hummock: SOMEBODY SAID ROLL OVER AND FLATTEN THEM. I SAID WHO. THEY DID NOT SAY WHO. I DO NOT LIKE TO BE WOKEN. BUT YOU DID IT VERY WELL.
? What do you say to a hill?
- Good night.
  hummock: GOOD NIGHT. WAKE ME WHEN IT IS THE END OF SOMETHING.
- Sorry about the noise.
  hummock: IT WAS ONLY A CENTURY OR SO. TAKE SOME MOSS.

=== c2.hummockchat
* The hill is asleep. If you put your hand on it, it is warm. A bird has begun a nest in his ear.

=== c2.rare
* The wood saw that. By supper time it will have told everybody, and by Thursday you will have been twice as tall.

=== c2.horns
* A brass horn, green with age. You put your ear to it.
@if d:hedger
* Everybody. At once. Somebody is telling a joke about a duck, and four hundred years of people are laughing at it.
@else
* A long way off, a door. A long way off, a dog. And behind it that hush, like snow, from the east.
@end

=== c2.halllook
* The Listener's book. It has only one page, and one line on it, in a very old hand: HEAR EVERYBODY. THEN HAVE YOUR SUPPER.
`);
