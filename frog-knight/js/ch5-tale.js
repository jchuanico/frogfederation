/* Frog Knight, chapter 5: every word of Ashfold. How a scene is written is explained in tale.js. */
'use strict';
globalThis.FK.addScenes(String.raw`
=== c5.ashfold
@chapter 5
@title Ashfold
@if n:hotsand
@quest hotsand
@end
* The beach stops being a beach. The sand goes on, and up, and over, and it is the colour of a brick, and there is nobody on it.
pip: My feet are cooking. I can smell them. They smell of dinner.
salla: I drew the outside of this. I wrote "hot" on it. I would like to say sorry to the people who bought that map.
snips: I am getting very warm in the handles. Is that bad? Somebody say if I start to glow.
* Brindle has picked something up. It is black, and it weighs nothing. She rubs it with her thumb, and smells it, and holds it out to you.
? You smell it.
- Apples?
  brindle: Apples. Yes. That is a piece of a branch. This is not sand, dear. Not all of it. A good deal of this was trees.
- It smells of a kitchen, a long time ago.
  brindle: Apple wood. It burns very sweet. My mother would only have it at midwinter. ...There is rather a lot of it.
* A line of small, straight footprints goes away from you over the red ground, as if somebody had been ruling it. She had no shoes on, and she did not hop once.

=== c5.barefoot
* Small feet, in a straight line. Here they stop, and turn round, and there is a dent in the sand, as if somebody had sat down to talk to a beetle. There are beetle tracks too. They look as if they had enjoyed it.
@if with:snips
snips: She went THIS way. I would know those feet anywhere. I have got the shoes.
@end

=== c5.town
@title Tinderwell
* White houses, with round corners, and striped cloth from roof to roof, so that the whole town lies in one big, cool, blue shadow. There is a queue. It goes twice round the square, and it is very quiet.
* Somebody small comes running at you with a bucket, stops dead, and looks you all up and down.
spark: Is anybody on fire?
? You look at each other.
- No?
  spark: Is anybody going to BE on fire?
  pip: Not on purpose.
  spark: That is what they all say.
- A little bit, in the feet.
  spark: WHERE? ...Oh. That is only a joke. We do not really have those here. I will tell people that you did one.
spark: You have got a staff that glows. And you have got pepper powder, I can smell it. And you are made of metal, and metal makes sparks. I am going to walk behind you for a bit, with this. It is nothing personal.
brindle: What do they call you, dear?
spark: Spark.
* Every head in the queue has turned round. An old toad says "SHH."
spark: ...I know. My mother picked it. I have never been able to ask her why.

=== c5.wa1
parch: Do not stand there. You are in front of my shade. I have been in that shade since Monday.
? What do you ask?
- Did a young frog come this way? With no shoes?
  parch: Her! She came up to the end of the queue. I said, it is one bucket each, miss, and she said, that is very fair, and she took the rope.
- Why is the queue so long?
  parch: It is a slow well. It has been slow for nine years. The other day was the only quick day we ever had. There was a girl on the rope.
parch: She filled every bucket. Sixty-two of us. She would not have any herself until the last one was full. And while she was pulling, she asked us how we were. ALL of us. She wanted to know about my knee.
parch: Nobody has asked about my knee since my knee was new. I told her for a quarter of an hour. I have felt it a good deal less, since.
@set wa.1
@count wellasks

=== c5.wa2
simmer: Sit. It is ready when it is ready. What are you looking for? People who walk that fast are always looking for something.
? What do you ask?
- A frog. Nineteen. Very polite.
  simmer: Feet like a biscuit, straight out of the sand, and not one word about it. Yes. She sat there. She drank it properly. Both hands.
- Who is in charge here?
  simmer: Here, Mother Cinder. Out THERE, the two in the glass tower. She asked me that too.
simmer: She wanted to see those two. I told her, they finish each other's sentences, and there is no use going, because they are always wrong. She went and sent in her name. They sent word back that they had got nothing free until Thursday.
simmer: And she smiled, like that, and she said: good. That gives me two days. I should like to read something.
@set wa.2
@count wellasks

=== c5.wa3
farthing: Good morning. You look hot. Being hot is free. Everything else has got a ticket on it.
? What do you ask?
- We are looking for the Queen.
  farthing: You will have to be more exact. I have never sold one.
- We are looking for somebody with no shoes.
  farthing: I offered her a pair. She said that she had got a pair, thank you, and that they were being looked after.
  @if with:snips
  snips: They ARE. They ARE being looked after.
  @end
farthing: She did not buy a thing. She asked me a question. I charge for those. She said: where do letters go, when nobody can deliver them?
farthing: So I said, there is an office for it, and it has been shut for nine years. And she paid me. With that.
* There is a very small drawing pinned to the tent pole. It is of a duck. There is a ticket on it. The ticket says: NOT FOR SALE.
@set wa.3
@count wellasks

=== c5.cinder0
* A very old toad is asleep in a chair, on the top of the steps, in the shade. Or she is not asleep. One eye is following your boots.
cinder: Ask the queue first, my loves. They have been waiting all day for somebody new. Then come to me.

=== c5.cinder1
@face cinder s
* She does not get up. She holds out both her hands, and when you take them she bends forward, until her forehead is nearly on yours. She does not talk. She breathes, with words in it.
cinder: You will have to come close, my loves. I do not talk loud. If you talk loud, you breathe out hard. And if you breathe out hard on something that is only sleeping...
pip: What? What happens?
cinder: It wakes up.
* She looks at the red hills, out over the roofs.
cinder: That was a garden. The biggest that there ever was. You could walk from here to the sea and be in blossom all the way. It had a name. We do not say it indoors.
? You wait.
- What happened to it?
  cinder: One night, it burnt. A thousand years ago. The Empire, people say. My mother said, people say a good many things.
- What was the name?
  * She looks behind her. She puts her mouth right against your ear. You feel it more than you hear it. "Applefold."
cinder: Nothing grew after. But one night a year it rained. One! And you see, the ones who sleep under the sand, they felt it. They came up. They danced, the whole night, in the wet. They got married. They had their babies. And in the morning they dug themselves in again, and we covered them up. Half of this town. More than half.
cinder: Then those two came, and built their tower. That is nine years ago. It has not rained since.
* Spark is at the bottom of the steps, watering a stone. They have very big ears for somebody who is not listening.
cinder: That one hatched on the last night. Their mother held them up, in the rain, and laughed, and named them. And then it was morning. They are nine. They have never seen her awake.
brindle: Oh, my dear.
cinder: They go out every week, and see that she is covered. ...You want the shoeless girl. She sat where you are. She held my hands. She said, I need to know him before I meet him. Where would I find his letters?
? Whose letters?
- Whose?
  cinder: She did not say. She did not need to. There is only one who ever wrote that many.
- Where did you send her?
  cinder: The Dead Letter Office. South-west, under the sand. It has been shut since the rain stopped. It has only got the one rule, you see. It opens to somebody who posts a letter that cannot arrive.
cinder: She wrote one herself, on my knee, there. It took her a minute. I did not look. It began: "Dear Father."
* Nobody says anything for a while.
cinder: You will want one of your own. Ask the postman. He is by the south gate. He has been arriving since breakfast.
@done hotsand
@quest deadletters

=== c5.cinder2
cinder: Close, my loves. Come close. I have only got the one volume.
? What do you say?
- How are you, Mother Cinder?
  cinder: Dry. Thank you. Everybody asks me that since she came. It has been going round, like a cough.
- Do you ever shout?
  cinder: Once, when I was four. It was a bee. They still talk about it.

=== c5.tock
tock: It is. A dry. Heat. I rather. Stick.
? What do you say?
- Can we help?
  tock: No. It comes. Off. By itself. I give it. A morning.
- Take care, Tock.
  tock: I take. Nothing else.

=== c5.tock1
* There is a long, silver line in the sand, all the way from the sea. At the near end of it is a snail, with a bag.
tock: Good. Morning. I came over. With the boat. Then I. Walked. You were. Quicker. You did not. See much.
? What do you say?
- Have you got a letter that cannot arrive?
  * He does not answer at once. He puts down the bag. He has never put down the bag before.
- We need to post something.
  tock: I know. What you need. I have been. Bringing it. Since before. You were. Eggs.
tock: My father. Carried this. Round. It was his. First. From there. When he got. To the office. The rain. Had stopped. And the door. Was shut. So he. Gave it. To me.
* He brings out an envelope. It is thick, and white, and the corners are so exact that you could cut yourself on them. On the front it says, in very neat writing: THE FOLDER, WHEREVER.
pip: The FOLDER? Somebody wrote to the FOLDER?
tock: Twice. A week. My father. And his. And his. For a thousand. Years. I do not. Read them. I only. Weigh them. They are. The heaviest ones. I have got.
snips: Who from?
tock: It does not. Say. He never. Put it on. So that. They could. Send it back.
? You take the letter.
- Is it late?
  tock: No. I am. Never late. It is. Only. Not there. Yet.
- It is only paper. Why is it so heavy?
  tock: Ah. That is. What I said. To my father. He said. Give it. A year.
@give lostletter
@quest deadletters 1

=== c5.postbox
@if q:deadletters=1
* A red box on a post, up to its chin in the sand. There is a slot, and under the slot there is a small brass plate: LETTERS THAT CANNOT ARRIVE. NEXT COLLECTION: and then nothing.
? Post the letter?
- Post it.
  * It does not want to go in. Then it does, all at once. You hear it fall. It falls for much longer than a box that size has got room for.
  @take lostletter
  @sound gate
  @shake 1
  * Under your feet, something that has been holding its breath for nine years lets it go. The sand runs. It runs down, and in, like water round a plug, and a roof comes up out of it, and a clock, and twelve steps, and a big black door.
  snips: It was UNDER US. We were standing on the ROOF.
  @set posted
  * The door opens. It is only a crack. Somebody inside has turned the sign round. The sign says OPEN, and it looks surprised.
- Not yet.
  * It is a very patient box.
@else
@if posted
* LETTERS THAT CANNOT ARRIVE. NEXT COLLECTION: "Soon." Somebody has written it on with a pencil.
@else
* A red box on a post, up to its chin in the sand. There is a slot in it. LETTERS THAT CANNOT ARRIVE, it says. You have not got one of those on you.
@end
@end

=== c5.doorshut
* There is no door here. There is a chimney, about as high as your knee, and a weathercock, and a great deal of sand.

=== c5.dlo1
@title The Dead Letter Office
* It is cool, and dim, and it smells of glue. There are pigeonholes from the floor to the dark, and every one of them has got something in it. Somewhere, very far in, a stamp goes down. Thump. And after a while, thump.
salla: Everything that anybody ever sent, and it did not get there.
* A letter comes off a shelf by itself, and opens, and flaps round your head, reading itself aloud in a tiny voice. "...and the cat is better, and we all miss you, and WHY do you never write..."
pip: They have gone WILD. The letters have gone wild. There is red thread round that one. Look out!
brindle: Of course they have, poor things. You would, too.
=== c5.counter
* A long counter with a brass rail. There is a bell, and three notices.
* PLEASE TAKE A NUMBER. The next number is 4,812. A small sign says: NOW SERVING 3.
* PARCELS THAT TICK: please say so. PARCELS THAT HAVE STOPPED TICKING: please stand well back.
* The third is very old. IF YOU ARE LOOKING FOR SOMEBODY, SO IS EVERYBODY ELSE.
=== c5.sortsign
* SORTING HALL. Two floor plates work the big door: LEFT BEHIND, and RIGHT AWAY. Kindly leave one trolley on each. If you have got a trolley into a corner, ring the bell, and we shall all pretend that it did not happen.

=== c5.sphinx1
@cam sphinx
* At the end of the carpet there is a desk, and behind it there is a very large somebody with paws, and wings, and half-moon glasses. There is a little plate that says ENQUIRIES. There is a red thread, too. It goes from her neck to the leg of the desk.
sphinx: Number?
? You look at your ticket.
- Four thousand, eight hundred and twelve.
  sphinx: Then you are early. I am still on three. Three has popped out. He has been popping out for four hundred years.
- We have not got one.
  sphinx: Nobody ever has. I say it to see their faces.
sphinx: It is stamped forms only beyond this point, or else three riddles. It is an old rule. I do not mind it. It used to be the nicest part of my day.
sphinx: The first one. It gets bigger, the more you cut out of it. What is it?
? What gets bigger, the more you cut out of it?
- A hole.
  @set ri.1
  sphinx: A hole. Yes. That used to be a joke. Then they started. ...I ought to get a new one.
- A bill from a tailor.
  sphinx: That is rather good. It is wrong, but I am going to write it down.
- The Empire.
  sphinx: Keep your voice down! ...It is a hole. But I see how you got there.
sphinx: The second one. Everybody gets out of bed for it. Nobody has invited it. It has not come for nine years, and we have left the washing out.
? What is it?
- The rain.
  @set ri.2
  sphinx: The rain. Yes. I do miss the noise that it made on the roof. We had a tin one, specially.
- The post.
  sphinx: We are IN the post, dear.
- A birthday.
  sphinx: Then somebody has forgotten nine of them in a row, and I am sorry I asked.
* She takes off her glasses, and rubs her nose. She does not look at the card for the third one. She knows it.
sphinx: It weighs nothing at all when you write it. Every year that nobody reads it, it gets heavier. There is somebody back there who has got a hundred thousand of them. What is it?
? What is it?
- A letter.
  @set ri.3
  sphinx: Yes. It is a letter. Everybody says "a secret". ...You have carried one, then. I can always tell. It does something to the shoulders.
- A secret.
  * Brindle looks at the floor.
  sphinx: Nearly. It comes to the same thing, if you wait. It is a letter.
- A sheep.
  sphinx: Nobody writes a SHEEP. Who writes a sheep?
@if ri.1 ri.2 ri.3
sphinx: Well! All three! Nobody has ever got all three. I did not think what I would do.
* She turns over a good many pages. Her ears go slowly down.
sphinx: Oh dear. It says that I have to eat you anyway. It is a different form. It is this THREAD, you see. It says "nobody goes by". I am so sorry. You were doing so well.
@else
sphinx: That was not three. That is all right. Most people cry, about now. It says here that I have to eat you. It would have said it anyway. It is this THREAD. It says "nobody goes by".
@end
snips: Can we fill in a form about THAT?
sphinx: Form nine hundred. You will need it signed by whoever I have eaten.
@battle sphinx

=== c5.sphinx2
@sound snap
@heal
* The thread goes. A great many forms come down like snow, very slowly, all over the carpet. She sits in the middle of it with her glasses hanging from one ear.
sphinxfree: Oh, that is better. That was so tight. I could not even turn my head to see the time. ...Is it lunch?
? What do you say?
- It is lunch.
  sphinxfree: Four hundred years! It has come round again! I knew that it would, if I did not look at it!
- You were not really going to eat us.
  sphinxfree: I had got the form out. I do not know, dear. I have never got past the soup.
sphinxfree: You are after the postmaster. Straight on, up the stair, and speak up, and do not be offended by what he takes you for. And there was a young lady. She got all three, and she had no shoes on, and when I told her about form nine hundred she was so sorry for me that I could not do it. I let her through. I got a warning.
* She turns over the sign on her desk. On the back it says: BACK SOON. She looks at it with great love.
=== c5.sphinxchat
sphinxfree: I have thought of a new one. What has got four legs in the morning, and a desk at noon, and is going on holiday in the evening?
? What is it?
- You?
  sphinxfree: Me! It is ME! I am going to see the sea! I am told that it goes in and out!
- A table?
  sphinxfree: No, but I shall take one with me. You never know.

=== c5.dlo2
@title The Long Room
* There are no pigeonholes here. There is no need for them. It is all one kind.
* Hills of envelopes, as high as houses. They are all white. They are all the same size, and every one of them has got corners so straight that it hurts. There is a path through the middle, just as wide as one tortoise.
pip: Who... how long would you have to...
@if with:snips
* Snips has picked one up. They put it down again exactly where it was. They have got very quiet.
@end
=== c5.allofthem
@set sawall
@picture longroom
* You stop in the middle, because you cannot see either end.
* THE FOLDER, WHEREVER. THE FOLDER, WHEREVER. THE FOLDER, WHEREVER. It goes up into the dark. The ones at the bottom have gone brown. The ones at the top are as white as milk. The writing is the same on every one. It never got any worse. It never got any quicker.
salla: Twice a week. I have done the sum. I wish that I had not.
brindle: Nobody writes that much to somebody they have stopped loving.
@picture none

=== c5.overdue1
* A tortoise is sitting in the lamplight with an envelope held right up to his nose. He is holding it upside down.
overdue: Aha! A parcel. Put it anywhere. No, not there, there. My word, it is a tall one.
? What do you say?
- I am not a parcel, sir.
  overdue: That is what it said on the last one. It was full of bees.
- I am a knight of Lilyhold.
  overdue: Second-class or first-class? ...I beg your pardon. My eyes are not what they were. They were not much then, either.
overdue: Overdue. Postmaster. A thousand and nineteen, thank you for asking, and I feel it mostly on the stairs. You have brought one. I heard it land. That is the first post we have had for nine years. I put my hat on.
snips: Is it ALL him? All of this? One person?
overdue: Every one, bar the two small bags. It was three of them who wrote, when I was a boy. I used to be the one with the wheelbarrow. They all wrote to the same address. THE FOLDER, WHEREVER. Well! The Folder had gone, had they not? Nobody knew where. So it came here.
overdue: One was all pebbles. It broke my first wheelbarrow. One was birds. They used to deliver themselves. And one was very neat. After a time there were no more pebbles, and there were no more birds. And the neat one went on.
brindle: And nobody ever wrote back to him.
overdue: To who? He never put a name on. I thought about it, some nights. I thought, I could write. I could say, "Dear sir, we have got them all quite safe." But it is not allowed. We are only the post.
* He pushes his nose along the shelf, and pulls out a drawer, and it is full of sand, and there is a comb in it, and he looks into it for a long time.
overdue: The young lady read for two days. On the floor, there, on her front, with her feet in the air. She laughed a good deal at first. Then she stopped. In the end she asked if I had got a pen.
? You look at the hills of paper.
- Where did she go?
  overdue: She said that she had read enough to go and see him. But there was something that she had to fetch for him first. She said that he would be cold.
- What do they say?
  overdue: I have never known. I cannot make them out. I did not like to mention it.
overdue: There are three bundles that she put by. She tied them up with her own ribbon. She said, if somebody comes after me, let them read those, and in that order. I expect that she meant you. I thought that you would be flatter.
@quest deadletters 5

=== c5.overduewait
overdue: Three bundles, with a ribbon on. One is over by the west wall. One went east. One is behind me. I think that it is behind me. Is that behind me?

=== c5.bundle1
@if !bu.1
* A bag that is heavier than a letter ought to be. It is full of pebbles. Somebody has scratched a word on every one of them, slowly, with something hard.
* "Yes."
* "No."
* "Your turn."
snips: That is a REALLY good letter.
* "They are playing without you. I am holding the place."
* "The small green ones have come out of the water. They have got hats. Look."
* Near the bottom of the bag they are smoother, as if somebody had carried them about for a while first.
* "She came again. The one with the crown. She asked how much I weigh. I said, enough. She did not like it."
* And there is one more. It is round, and grey, and quite small. "It is nice here. They have asked me to hold still."
? That is the last one.
- Stone.
  brindle: Yes, dear. That was Stone.
  * She has got the last pebble in her hand. She has shut her fingers over it so tight that they have gone white.
- What does it mean, hold still?
  brindle: ...Read the next one. Please. Before I say something that I am not ready to say.
@set bu.1
@count bundles
@else
* Pebbles. "Yes." "No." "Your turn." You put them back in the order in which they were.
@end

=== c5.bundle2
@if !bu.2
* A box of folded birds. When you lift the lid they all put their heads up. You have to hold each one by the wings, and ask it, before it will open.
* "Dear you. Today I was a boat, and then a hat, and then a different hat. Scissors laughed so much that they had to be oiled."
* "Dear you. I let Stone win. Do not tell. Stone needs it more."
* "Dear you. They are building on me! It tickles!"
* The writing gets bigger, and looser, and goes round corners. One of them has got a river on it. It is a real one. It gets your thumb wet.
* "Dear you. I think that I am lying down. It is so comfortable. There are hills on me, and somebody is singing on one of them. I do not think that I shall write for a bit. I do not think that I have got an edge any more. If it is important, tell Scissors to shout. I am right here. I am under everybody."
? You look at the floor. You look at your own hands.
- Paper did not leave.
  brindle: No. She is what we are standing on. She is what we are.
- Somebody should have told Scissors.
  salla: I do not think that you can hear that somebody is under you. Not if you only ever look for them in front.
@set bu.2
@count bundles
@else
* The birds put their heads up. "It tickles," says one of them, and folds itself shut again.
@end

=== c5.bundle3
@if !bu.3
* A flat, white packet. There are nine letters in it. She has picked nine, out of a hundred thousand. They are all in the same neat hand.
* "Dear Folder. I hope that you are well. I am well. Everything is straight. I trimmed the edge of the sea today, and it came out very even. When you come back you will like it."
* "Dear Folder. Paper has gone to lie down. I said, do not be long."
* "Dear Folder. I had a joke for you, but I have been keeping it for so long that I have forgotten who it was that fell in the pond."
* "Dear Folder. Stone does not answer. It is his turn. I have waited a month. Have I done something?"
* "Dear Folder. I went to look at the hill. It is a nice hill. It was not there before. I said good morning to it. I do not know why. It is silly to talk to hills. It was good to have somebody to say it to."
* Brindle makes a very small noise.
* "Dear Folder. The frogs say that Stone has left. They were quite sure. They looked at their feet. Did you both go together? You could have said. I would not have asked to come."
snips: Do not stop. ...No. Do stop. No. Do not.
* "Dear Folder. I am very quiet now. I do not cut anything unless I have asked it first."
* "Dear Folder. It is the thousandth winter, I think. I have laid the table again."
* "Dear Folder. I cannot find your face. I had it yesterday. I went through every room."
? Nobody can look at anybody.
- It is him.
  snips: He is a pair. He is a pair, and there is nobody on the other side.
- He is still cutting us to pieces.
  salla: Yes. He is. You can be sorry for a storm, and still take the sails in.
  snips: But nobody TOLD the storm.
@set bu.3
@count bundles
@else
* "Dear Folder. I have laid the table again." You put the ribbon back on. You do it neatly. It seems to matter.
@end

=== c5.overdue2
* He has found his stool. He is sitting on it back to front.
overdue: You have been a long time. That is all right. It is mostly what we have got in stock.
? What do you give him?
- We have read them.
  overdue: Are they good? I have so often wondered if they were good.
  pip: They are... they are really good. They are awful.
- He thinks that everybody left him.
  overdue: Ah. I did wonder. It is never bills, when it is that neat.
overdue: There is the one that you posted. The last one. It is against the rules, but I have looked it up. After a thousand years the postmaster may open ONE. I have been saving it. I cannot read it. Would you?
* The envelope opens as if it had been waiting to. There is only one line in it. The writing has not changed at all.
* "I shall keep the next thing that I love on a thread."
* That is all. It is nine years old.
* Snips puts one round tip on the page, next to the full stop. There is a tiny hole there. He had pressed very hard.
salla: And then he stopped writing letters, and started signing orders.
brindle: Overdue. You were a boy here. Before the fire.
overdue: I was. I had a wheelbarrow, and a girl in the orchard who threw apples at me. The best ones. She had a very good arm. They tell me that somebody has painted us, on a wall under the well.
brindle: Who burnt it?
* The stamp stops. He takes a while.
overdue: The Empire, everybody says. It must have been. But I will tell you a thing that never got out of my head. They came at the OFFICE. Six of them, with one lantern. There was a whole garden, and they walked right through it, and they did not touch a twig. They wanted the letters. They wanted those, there, to burn.
overdue: And then the wind got up. That is all. It is only ever the wind.
? Six riders.
- What did they look like?
  overdue: I had the sun behind them, and I had my own nose in front of them. But I heard them. When the trees caught, I heard one of them shout "NO." You do not shout "no" when it is what you came for.
- Why would the Empire burn its own letters?
  overdue: You know, I have had a thousand years, and I never once put it like that.
* Brindle has gone to stand by the door. She has got her back to you.
brindle: Is there anything left of that orchard?
overdue: All of it, dear. It is only that it is black.
@give handletters
@done deadletters
@quest whoburnt
=== c5.overduechat
overdue: Good morning! Put it on the scales! ...No? Then it is you again. You must be very nearly delivered by now.
? What do you say?
- We are still on the way.
  overdue: Best part. Ask any parcel.
- What do you do all day?
  overdue: I put them in order. Then somebody opens a door, and I do it again.

=== c5.burntseal
@if q:whoburnt=0 !bc.1
* The stump of a signpost. Something is stuck in the side of it, deep in, where the wood ran like wax. You work it out with your knife.
* It is a lump of old green sealing wax, with the print of a ring in it. Nine folds, one inside the other, and a crown on top.
salla: That is not scissors. That is not an E, and it is not an S.
pip: That is on the money. That is on the BUTTONS. That is the old Queen's.
* Nobody looks at Brindle. Everybody does it at the same time.
@set bc.1
@count burntclues
@else
@if bc.1
* The stump of a signpost, with a hole in the side of it, where the seal was.
@else
* The stump of a signpost. The side of it has run, and set again, like wax. It said PICK YOUR OWN.
@end
@end
=== c5.burntlantern
@if q:whoburnt=0 !bc.2
* It is lying on its side against the wall. It is a big brass lantern, green with age, with one glass gone. Somebody has put it out very carefully, a long time ago, by folding their own coat over it. There is a bit of the coat left.
* There are lilies round the rim. They are folded lilies. They go nine times round.
snips: That is on Brindle's sleeve. Brindle, that is the same as on your sleeve.
* Brindle gets down on her knees, which takes a while, and picks it up, and wipes it with her thumb. She turns it over, and she reads something on the bottom, and she sets it down again as if it was asleep.
brindle: Would you carry that for me, dear? I do not think that I can.
@give royallantern
@set bc.2
@count burntclues
@else
@if bc.2
* There is a clean round place in the ash, where a lantern stood for a thousand years.
@else
* An old lantern, lying on its side, half in the ash. It has been out for a very long time.
@end
@end
=== c5.sixgraves
@if q:whoburnt=0 !bc.3
* Six stones in a row, under the wall. They are only small. They are not from here, somebody has carried them. Nobody has cut any names. They have been scratched, in a hurry, with a nail.
* REED. CALLOW. TWO-SPOT. OLD MARROW. FEN. THE BOY.
* And under that, all along, in smaller letters: THEY COULD HAVE GONE HOME.
salla: Those are frogs' names.
* There is a bucket on every one of them. The buckets are iron, and they are burnt right through.
pip: They stayed. They... whoever they were, they stayed and tried to put it OUT.
@set bc.3
@count burntclues
@else
* REED. CALLOW. TWO-SPOT. OLD MARROW. FEN. THE BOY. Somebody has put a pebble on every bucket.
@end
=== c5.riderlight
* A small light is walking up and down by the graves. It is not hot. When it sees you, it stands up straight.
@if rained
riderlight: It is out. Is it out? ...I felt it on my face. It is out. You can tell the captain that it is out.
@else
riderlight: Is there any water, friend? We have only got the six buckets. They said that it was only paper. They said that nobody lived here.
@end
? What do you say?
- You can stop now. You did very well.
  riderlight: Did we? Did we. I thought, somebody will come, and tell us. Is it all right if I sit down?
- What is your name?
  riderlight: They call me the boy. I had one. It will come to me. It is good that somebody asked.

=== c5.orchardwall
@if q:whoburnt=1
* It is a low wall, and it is warm. Brindle has sat down on it. She has taken off her hat. You have never seen her without it. She looks at the black trees, one row after another.
brindle: Sit down, please. All of you. I am going to do this once, and I am not going to do it well.
* You sit.
brindle: There is a row of hooks in the hall at the Wrapped Hill. Nine of them, for nine lanterns. When I was a novice I had to polish them. And one has not got a lantern. I asked. The old sister told me: "That one is out, dear."
brindle: So I polished the hook. For forty-four years. I thought that it was a pretty custom.
* She turns over the brass lantern, in your hands. On the bottom there is a small, neat "4".
? You know what she is going to say.
- It was not the Empire.
  brindle: No. It was us.
- You do not have to say it.
  brindle: I do, dear. That is exactly how it has got to be a thousand years.
brindle: Those letters. He was asking where Stone was. Twice a week, and more and more loudly, in the only place where anybody writes things down. And one day somebody might have answered. So Queen Ninefold sent six riders, and our lantern, to burn a post office. Only paper. Nobody lives there.
brindle: And then the wind got up.
pip: But... we are the GOOD ones.
brindle: I know, dear. So did they. I expect that is what made it so easy to light.
salla: The riders stayed.
brindle: Yes. I am holding on to that. It is quite small, but I have got hold of it.
? She is waiting for one of you to be angry.
- You did not light it, Brindle.
  brindle: No. I polished the hook. ...It is something, dear, but it is not nothing.
- Why did they not want him to find Stone?
  * She looks north. You can not see the Hill from here. She can.
  brindle: I shall say that one there. I promised. In front of it. Do not let me off.
* Snips gets down from the wall. They have been counting on their fingers. They have not got any fingers.
snips: So he asked, and asked, and they burnt down the ASKING. And then everybody told him that HE did it.
* There is nothing to say to that. So for a while nobody says it. And because it is so quiet, you all see it at the same time.
@cam me 0 -3
* A white spot, as big as a cart, comes walking over the red hills. It is so bright that it has got no colour. It goes slowly, like somebody looking for a thing they have dropped. It climbs up out of the valley. It stops.
pip: What is that? Where is it going? What is... there is only one thing up there.
* There is a thin line of smoke, in the north. Then there are five.
@set townfire
@cam me
snips: TINDERWELL!
@quest whoburnt 2
@else
* A low, warm wall. It was built for sitting on, with an apple.
@if d:whoburnt
@if with:brindle
* Brindle puts her hat on it, for a moment, and picks it up again.
@end
@end
@end

=== c5.fireshut
* The door is shut, and there are wet sheets hung over it. Somebody inside shouts that they are all right, and to see to the others.
=== c5.fireshout
@if !firetold
@set firetold
* Everybody is running, and nobody is talking. They have been taught all their lives not to raise their voices, and they are not doing it now. It is the quietest fire that you have ever heard.
@end
* "Water! Please! If it is no trouble!"
=== c5.tockfire
tock: I have. Shut the bag. I am. Sitting. On it. I am. Quite. Damp.
=== c5.cinderfire
* She is standing up. You have never seen her stand up. She has her mouth open, and nothing is coming out of it.
cinder: ...

=== c5.blaze1
* The awnings over the inn are burning from end to end, with a noise like a flag. Dew is up on the roof, with a jug.
? How do you do it?
- Up the wall, and cut the ropes.
  * It comes down all in one piece, and Pip jumps on it, and goes on jumping for some time after it is out.
- Make a chain. Jug, bucket, jug.
  * It takes nine people, and nobody drops one. Salla calls the time. "And pull. And pull. You are SAILORS, whether you like it or not."
@sound splash
@set fo.1
@count firesout
=== c5.blaze2
* Selvedge's shop is alight. The moth is standing in the door with her wings spread out, looking right into the middle of it.
selvedge: It is so BRIGHT. Would somebody hold on to me? I know what I am like. Would somebody please hold on to me?
? You take her by the hand.
- Shut your eyes, and talk to me.
  selvedge: Blue. Blue and white, three fingers wide, with a red edge. That is what I shall make. Is it out? Is it out yet?
- Pip, the sand! Snips, hold her other hand!
  snips: I have GOT you! I like bright things as well! It is all right!
@sound splash
@set fo.2
@count firesout
=== c5.blaze3
* Behind the south houses there is a fire in a heap of baskets. There is a very small toad in front of it with a very small bucket. They pour it on, and run to the well, and wait in the queue.
? What do you do?
- Pick up the toad, queue and all.
  * There IS a queue. There are eleven of them in it, with the town on fire. You carry the whole front half of it to the baskets.
- Kick the baskets apart.
  * They go out one by one, once they are not standing next to each other. It is a thing worth knowing about fires. It is the other way round with people.
@sound splash
@set fo.3
@count firesout
=== c5.blaze4
* The gate of the south-east yard has caught. Somebody is asleep under that yard. There are four little mounds in it, with stones round them, and names on the stones.
spark: NOT THAT ONE! I have to do that one! I look after that one!
? They have got no more water.
- Give them your shield, to dig with.
  * Sand works too. Spark digs like a dog. In half a minute you cannot see Spark at all, only sand coming out, and then there is no fire, and no gate either.
- Stand next to them, and dig.
  * You dig. You do not say anything. You are quicker than you have ever been at anything.
spark: They did not wake up. Did they? They did not get hot?
@sound splash
@set fo.4
@count firesout
=== c5.blaze5
* The notices round the well are burning. NO FIRES. NO CANDLES. NO MATCHES. They burn very well. Old Parch is hitting them with his stick.
parch: Sixty years I have been reading these! Sixty years! And they are made of WOOD!
? Throw water?
- All of it.
  * It goes over the notices, and it goes over Old Parch. He stands there with it running off his chin. He looks about nine.
  parch: ...Do that again.
- On three. One, two...
  * You have never known anybody to wait for three.
@sound splash
@set fo.5
@count firesout

=== c5.chief1
@cam chief
* There is a big red cart in the middle of the south road, with a bell on it, and a great many hoses. There is a man in front of it, in a brass hat. He is all hinges. He is reading aloud, from a book.
chief: "On arrival, make sure that there is a fire." Tick! "If there is no fire..." We did that page. "Point the hose at the..." YOU THERE! Stand back! This is a FIRE! We are the FIRE BRIGADE!
? What do you say?
- You are making it bigger!
  chief: We are making it PROPERLY! Do you know what it was like when we got here? It was all out! Nine hundred years! It was a DISGRACE!
- What is in that hose?
  chief: Lamp oil. Page four. "The brigade must never come to a fire without..." and then there is a hole in the page. It has been trimmed. So we did what it SAID.
pip: Water! It said without WATER!
chief: Water? On a FIRE? It would go OUT!
* He shuts the book. He looks at the smoke, and the people with buckets, and for a moment something in the hinges does not quite want to turn.
chief: ...You are putting it out. You are putting out my FIRE. LADS! PUMP!
@battle chief

=== c5.chief2
@unset townfire
@heal
@shake 1
* The boiler goes over. It lies on its side, and hisses, and somebody small walks up to it with a bucket, and thinks, and pours. The hiss stops.
* That was the last one. It is dark, and it is very wet, and nobody is on fire.
chieffree: It went out. ...It went OUT.
* He takes off the brass hat. It has burnt a ring round his head.
chieffree: Everybody is... look at them. They are HUGGING. Nobody ever did that before, when we came. They used to run.
? What do you say?
- That is what it is for. That is what you were for.
  chieffree: The whole brigade? All this time? I thought that there was a page missing. I thought, there must be a part that is nice.
- Give me the book.
  * You find page four. Under the hole, on page five, you can read the ends of the lines: "...ter." "...ut it on the fire." "...ntil everybody is safe." He reads it with his finger. He goes on holding it for a while.
chieffree: They sent us up from the tower. The two of them. They have got a glass up there, and they put the point of it wherever there is anything left to... we only come after. We follow the bright spot.
* From the steps above the square, somebody says a word. She does not whisper it. It is a good, big, cracked voice, and it has not been used for ninety-five years. It goes out over the roofs, and the hills give it back.
cinder(alarm): IS EVERYBODY ALL RIGHT?

=== c5.chiefchat
chieffree: We have been practising. We put out a teapot. We put out a small boy, but he turned out to be only red.
? What do you say?
- Well done.
  chieffree: I have written it in, on page four. "Water." I did it in ink. Nobody is trimming THAT.
- What happened to the boy?
  chieffree: He wants to join.
=== c5.chiefrain
* He is standing in the rain, with his hat off, looking straight up.
chieffree: It does the whole THING. By ITSELF. Nobody is even holding a hose. ...I have never been so happy to be out of work.

=== c5.cinder3
@face cinder s
* She is sitting on the top step. There is soot on her nose. She looks as if somebody had opened a window in her.
cinder: I SHOUTED. Did you hear me? I did it as loud as I could, and do you know what woke up? They did. They all came out, and they all said: yes, Mother Cinder. We are all right.
? Brindle has stopped at the bottom of the steps.
- Brindle has got something to tell you.
  brindle: Yes. Thank you, dear. ...It was not the Empire, who burnt it. The first time. It was a queen of ours. She sent our lantern. I have got it here. I would like to say that I am sorry, and I know that it is a thousand years too...
- Let Brindle find her own time.
  * She finds it. It takes her four steps, and at every one of them she nearly goes back down.
  brindle: It was us. It was frogs. It was my own order's lantern, and I have brought it back, and I am so very sorry.
* It is quiet. Then Mother Cinder moves over, on the step, so that there is room for two.
cinder: I know, my love.
brindle: You...
cinder: There is a verse. We leave it out when there are guests. "Six came riding, with a light, six lie sleeping by the wall." We have been putting pebbles on them since my grandmother's grandmother. You do not give your life to put out a fire that you wanted.
cinder: I did wonder if anybody would ever come and say it. I thought, it will be some lord, with a paper. And it is an old girl with sore feet. Sit down. Sit.
* Brindle sits. Mother Cinder takes the lantern, and looks at the lilies, and gives it back.
cinder: You keep that. It has done one bad thing. It ought to have the chance to do another one.
@heal
cinder: Now. That glass. It came round by the hill at noon, and it came right in at my window, like a finger. They will do it again tomorrow. Whenever there is sun, and there is nothing here BUT sun.
salla: Then we go up there tonight, and break it.
snips: Or turn it round! Or put a hat on it!
cinder: North-east. You cannot miss it. It is the only thing in Ashfold that is looking at you. ...Applefold.
* She said it out loud. Outdoors. She waits, with her head on one side. Nothing burns.
cinder: APPLEFOLD! There!
@done whoburnt
@quest burningglass

=== c5.towershut
* The door is made of glass, and so is the lock. You can see right through it, up and up, to a very small, very bright point. "By appointment," says a card. "We have got nothing free until..." says another one, underneath, in different writing. "...Thursday."
=== c5.towerlens
* If you put your head right back, you can see it. It is a round piece of glass, as big as a barn door, on a brass arm. Today it is looking the other way. The hill over there is smoking.

=== c5.glass1
@title The Burning Glass
* It is all glass and brass, and so clean that it squeaks. Two voices are coming down from somewhere, through a pipe.
* "There are three of them on the..." "...carpet." "Stairs! I was going to say STAIRS!" "Well, they are on the CARPET, Fewer." "...There are four of them." "There are LESS than four." "FEWER!" "What?" "No, it is FEWER than four." "Yes, Fewer?"
salla: Is that the enemy?
brindle: I am afraid that it has been going on for some time.
=== c5.beamsign
* TO THE STAFF. The sun comes in at the west window. It must go into the glass eye by the east wall, or the door upstairs stays shut. The mirrors turn if you turn them. DO NOT look into it. DO NOT stand in it. DO NOT fry eggs in it. (Under that: "You did it as well." "I did it LESS.")
=== c5.beamsign2
* TO THE STAFF. Somebody has left a mirror standing in the light, on this floor. It can be pushed. On the other side of the door there is one on wheels. It is not a toy. (Under that, in a different hand: "Wheeeee.")

=== c5.greatglass
@if beat.twins
* The great glass, looking at the ground. They have hung a tablecloth over it. Through the cloth you can see a soft, round spot, about as warm as a cat.
@else
* A lens as big as a barn door. All the light of Ashfold goes in at one side, and what comes out at the other is as thin as a needle.
@end

=== c5.twins1
@cam twins
* It is very bright up here. Two thin, tall, silvery people are standing at a big brass wheel with their backs to you, turning it. One of them has got long teeth, and the other one has got gaps.
fewer: Up a bit, up a bit, and now to the...
less: ...right.
fewer: LEFT! Why do you always do that?
less: You looked as if you were going to say right.
fewer: We finish each other's sentences. It is a GIFT. Everybody says so. You are only supposed to do it with the right...
less: ...sandwich.
? They have seen you.
- Turn the glass away from the town.
  fewer: We cannot do that. We have been told to thin it...
  less: ...soup.
  fewer: OUT! To thin it OUT! That is what we DO!
- We have got an appointment.
  fewer: Is it already...
  less: ...yes. It is Thursday. I did that one right, Fewer! I did it RIGHT!
fewer: We are thinners. We take every second one. Hair, or trees, or people. It lets the air in. We did the rain, too.
less: We only had to tie up the one dragon. After that there was a lot...
fewer: ...less...
less: Yes?
fewer: No, there was a lot less RAIN.
snips: Half the town is asleep under the ground! They are waiting! They are waiting for RAIN!
* Fewer stops turning. She looks at Less.
fewer: Half of them? ...Is that one of ours?
less: It is exactly how we would have done it.
fewer: Nobody told us that there was anybody in the... in the...
* For once Less does not finish it. Nobody likes the quiet that comes then. So they pick up their combs.
less: We have got a list. We have got to do the whole...
fewer: ...list. Yes. I am sorry. Please hold still.
@battle twins

=== c5.twins2
@heal
* The brass wheel spins, and spins, and the great glass swings round, and looks at the floor, and stops. It is suddenly just a warm afternoon.
less: That is it. We have been...
* Fewer waits. You can see that she knows the word. She does not say it.
less: ...beaten.
fewer: You finished your own!
less: I did, did I not? It feels quite roomy.
* They sit down on the top step, side by side. They are exactly the same height, sitting.
fewer: The young lady told us. The one with the feet. She came on Wednesday. She said, have you ever asked it what it wanted to look like? We said, asked WHO?
less: She said, whatever you are thinning. Ask it first.
? What do you say?
- Where is she now?
  fewer: She read our orders. She was not cross. She said thank you, and then she said, "It will be hot, will it not?" and she went down to the...
  less: ...Hearth.
  fewer: YES.
- What are your orders?
  less: They are on the stand. We do not like them much. We never have.
fewer: We did use to be barbers, you know. Before. There was a chair that went up and down.
less: People used to come in looking like a...
fewer: ...hedge...
less: ...and go out whistling.
=== c5.fewertop
fewer: I have counted what we took. It is half of everything. That is a great deal, is it not? When you put it all in one...
? You wait.
- ...heap?
  fewer: Place. But thank you. It was kind of you to try.
- You could give some of it back.
  fewer: We thought of starting with hair.
=== c5.lesstop
less: I have never had a sentence all to myself before. Listen. "The cat sat on the mat." There. Nobody touched it.

=== c5.order5
@if q:burningglass=4
* It is a brass stand. The paper on it is held down by a comb. You know the writing now. You know it very well. You wish that you did not.
@picture order5
@sound page
* "FIFTH CUTTING. One round piece of the place where it is always warm. It must stay warm. I have tried candles. E. S."
* And under it, smaller: "The hands are cold."
@picture none
@give order5
? Nobody wants to be the one to say it.
- He is making somebody. And now he wants a heart for them.
  brindle: Yes. A shape, and a hand, and a face. He did not get the breath. And now something warm, to put in the middle.
- The hands are cold.
  snips: He is holding them. He is sitting there and he is holding them, to see if they get warm.
pip: It is the Folder. Is it not? He is making the Folder. He cannot find them, so he is making one. Out of US.
* You can hear the glass tick as it cools.
salla: The place where it is always warm. Is there such a place?
brindle: The Hearth. South-east. It is in all the oldest songs. The first night that there ever was, it got dark, and nobody had expected it. So the Folder made a fire, and they all sat round it. All four of them. They say that it never went out.
salla: And your Queen has gone in there with no shoes on.
snips: She has GOT shoes. I have GOT them. Come ON!
@done burningglass
@quest ember
@else
* "...I have tried candles. E. S." The comb is still lying there. Somebody has cleaned it.
@end

=== c5.hearthshut
* The stones stand round in a ring, as high as houses, and black on the inside. There is a gap between two of them. The heat that comes out of it has got a hand, and it puts it flat on your chest, and pushes.
@if q:whoburnt | q:burningglass
pip: Later. Much later. When I have got different eyebrows.
@end
=== c5.hearthrim
* A stone, as big as a barn. It is black on the one side. Somebody has rolled it here to keep the wind off. You try to think about how big the hand was. Then you stop trying.

=== c5.hearth1
@title Under the Great Stones
* It is like walking into the inside of an oven, and it goes on for a mile. The floor is ash, and it is as soft as flour. The walls go in and out with a red light, slowly, like somebody asleep.
* And there is a wind. It comes in long, hard breaths, and at every one of them the whole place gets brighter.
pip: Somebody is blowing on it. That is bellows. That is three lots of bellows, and something else. Something bigger.
salla: Stop the bellows, and we can get across. I do not walk over that. Not for any queen.
=== c5.embersea
* A river of coals, right across the way. The air over it is wobbling. On the other side you can see an old stone bridge, drawn up against the wall. A brass sign says: LOWERED WHEN COOL.
=== c5.namescratch
* There is something on this stone. It has been scratched with a corner, and with an edge, and with a very light finger: three marks, side by side. A circle. A square. A cross. And under them, all the way along, somebody with a big thumb has drawn a line, as you do when you count them up, and it comes out right.
=== c5.bellows1
@if !be.1
* Bellows, as big as a boat, going up and down by themselves. A red thread goes round and round a wheel, and pulls them. There is a tag on it. The tag says: AGAIN.
? What do you do?
- Cut the thread.
  * It goes with a twang. The great leather bag comes down, and down, and breathes out for the last time, and it sounds so much like "thank you" that Pip says: "You are welcome."
- Sit on it.
  * It takes four of you. It lifts you up once more, politely, and puts you down.
@sound snap
@set be.1
@count bellows
@if be.1 be.2 be.3
@goto c5.cooler
@end
@else
* The bellows lie flat. A mouse could sleep on them. One is.
@end
=== c5.bellows2
@if !be.2
* The second one is wheezing. It has got a patch on it, and a patch on the patch. It is pumping as hard as it can, and it is mostly coming out at the side.
? What do you do?
- Cut the thread.
  * It stops, with its mouth open. It looks as if it had been waiting for years for somebody to tell it that it was allowed.
- Find the hole, and make it bigger.
  snips: Can I? Is it all right? It is an old one, and it is tired, and... thank you. Snip. There. Now it can just BREATHE.
@sound snap
@set be.2
@count bellows
@if be.1 be.2 be.3
@goto c5.cooler
@end
@else
* The second bellows, having a rest. It has earned it.
@end
=== c5.bellows3
@if !be.3
* The third one is new. Somebody has painted flames on it, so that you should know what it is for. There is a clipboard. PUFFS TODAY: 8,640. PUFFS WANTED: MORE.
? What do you do?
- Cut the thread.
  * Eight thousand, six hundred and forty and a half.
- Write "ENOUGH" on the clipboard.
  * You would not think that it could read. It stops at once, in the middle of a puff.
@sound snap
@set be.3
@count bellows
@if be.1 be.2 be.3
@goto c5.cooler
@end
@else
* The third bellows. PUFFS TODAY: ENOUGH.
@end
=== c5.cooler
@set be.all
@sound gate
* The wind drops. All through the stones the red goes down to brown, and the brown goes grey at the edges. Up in the north there is a long, slow, grinding noise, as if somebody very old was putting down a foot.
salla: That is the bridge. After you.

=== c5.hearth2
@title The Fireside
* It is a round place, wide and quiet, and the stones lean in over it like people round a table. In the middle, there is one coal. It is about as big as your head, and it is the colour of the inside of your eyes when you look at the sun.
* You would like to say that you are too hot. You are not. You are exactly warm enough. You had forgotten what that was like.
=== c5.lastcoal
* The last coal of the first fire. It does not smoke. If you look at it for long enough you begin to remember the names of people who were nice to you when you were small.
=== c5.threeseats
* Three seats by the fire. One is a stone, and it has been sat on so long that it has a dip in it. One is a cushion, folded out of something soft. One is a bench, and it is very, very straight.
* And in between them there is a place where nobody has put anything at all. There is only a hollow in the ash, as if somebody big had been sitting there, with an arm round everybody.

=== c5.vellum1
@cam vellum
* What you took for the back wall is a wing. It lifts. It is white, and as long as a street, and half of it is feathers and half of it is fins. There is red thread round it, from one end to the other, like a parcel. It comes down. And the coal goes white, and the wind takes your hat.
queenember: Please do not shout at her! She is doing her best!
* On the other side of the fire a young frog in a scorched green dress is hanging on to the end of the thread with both hands. She has got her feet against a stone, and they are bare.
pip: Your MAJESTY!
queenember: Hello! It is so nice to see you all! How is everybody? I have been pulling at this since yesterday, and I have got four inches!
vellum: Let go. Little one. Let go. I cannot stop. If you hold it, I shall take you with me.
? The wing is going up again.
- Your Majesty, let go!
  queenember: I will if you catch her!
- Hold on! We are coming!
  queenember: I was planning to!
vellum: I am the fifth day. I am everything that swims, and everything that flies. I have not had a drink for NINE YEARS. Do not come near me. I am so dry that I shall CATCH.
@battle vellum

=== c5.vellum2
@sound snap
@heal
@shake 2
* It goes. All of it goes, from one end to the other, and it whips away through the stones, and is gone. The Queen sits down, very hard, with four inches of red string in her hand.
* The great white wing comes down slowly, and folds, and puts its edge under Pip, who was going to fall over, and holds him up.
vellumfree: Oh. Oh, that is my own shoulder. Hello, shoulder.
? What do you say?
- Are you all right?
  vellumfree: I am a fish who has been in a fire. I am a bird who has been in a sack. I shall be wonderful. Give me a minute.
- What do you remember? About the Folder?
  vellumfree: That one is easy. They were laughing.
vellumfree: They had made one half of me, and it was a fish. And then Scissors told the joke about the pond, and the Folder laughed so much that the fold went wrong, and it was a wing. And they looked at me. And they said, "No, leave it! Leave it! It is BETTER!"
* She puts her head on one side. She has very big, wet, round eyes.
vellumfree: They had flour on their hands, or ash. They wiped them on their front, and then they folded some more. I have been a mistake for longer than there have been people, and I have never been sorry for a day.
@if with:snips
snips: Scissors told jokes?
vellumfree: Oh, my dear. You should have HEARD them.
@end
@give vellumfold
* She has put something down in front of you. It is a small thing, folded, blue and white. It is a little damp. It flops.
vellumfree: Five. Is that five? You have been busy. Now I have got to see to the sky. I shall need a run-up. It has been NINE YEARS, and I am going to do it PROPERLY.

=== c5.queen
@face queenember s
* She has got soot on her chin and a burn on her sleeve. She wipes both hands on her dress before she takes yours.
queenember: Sir {me}. You found me. I have left you such a lot of footprints. How are you? No, really. How is everybody?
? What do you say?
- We are all right. We have been so worried about you.
  queenember: I know. I am sorry. I thought about it every night. I thought, they will be saying "she has got no shoes".
- We had a shipwreck.
  salla: I had a shipwreck. They were only on it.
  queenember: Captain Mander. I have read about you as well. We will talk. I should like to like you, and I think that I am going to.
* She sits down in the ash, by the coal, as if it was the step of the throne. She pats the ground. So everybody sits down.
queenember: You have read them. The letters. I can see that you have. Everybody gets a line, just here.
queenember: I went to find out how to fight him. You always ought to read what somebody has written, before you fight them. I thought that there would be plans. And it was a hundred thousand letters, and he asks how they are in every single one. He never once forgets. HOW ARE YOU. He only never says who is asking.
brindle: Your Majesty. There is something about the frogs, and that hill...
queenember: I know, Sister. I read it from the other end. "The frogs say that Stone has left. They looked at their feet." ...Those were my family's feet.
? She is looking into the coal.
- What are you going to do?
  queenember: Somebody has to answer his letters.
- You cannot be thinking of going to him.
  queenember: I have been thinking of nothing else since Tuesday.
queenember: He wants this. He has sent for it, to put in the middle of somebody, to make them warm. And he is going to cut it out, because it is the only way that he knows how to have a thing. And it will go out. You cannot cut a piece of a fire. You can only carry it.
@sound bigcut
@shake 2
* It gets dark. It is not a cloud. You all know what it is. You have heard it three times, and it is right over your heads.
@picture blades5
* Up over the great stones, higher than the smoke, they are opening. One of the blades has got a notch in it, as big as a door.
pip: It is NOW! He is doing it NOW! RUN!
@picture none
* The Queen does not run. She holds out her hand.
queenember: Have you got a lantern?
? You have got a lantern.
- Give her the lantern from the orchard.
  * She turns it over, and she sees the lilies, and the small neat "4", and the crown on the ring. She knows whose it was. You can see it go in.
- It is the one that burnt Applefold.
  queenember: Then it is my family's. Then it is my turn to carry it.
@take royallantern
* She kneels down. She does not use tongs. She asks it. You can see her lips move. And the last coal of the first fire rolls over, once, like a cat that has decided, into the lantern that burnt the garden, and lies down.
@set coalgone
* She stands up. She is not very big. She holds the light up over her head with both arms, as high as she can, and she shouts.
queenember(alarm): IT IS ALL RIGHT! YOU DO NOT HAVE TO CUT! I AM BRINGING IT!
@picture coal5
* The blades come down.
* They come down, and down, and they fill up the whole of the sky, and there is a wind in front of them that lies flat on the ground like a hand. You are standing in front of her. You do not remember going there. Everybody is standing in front of her.
* And they stop.
* They hang there. They are so close that you can see the light of the lantern in the steel, and a frog, and a crown that is on crooked. One of the points shakes a little, as if whoever was holding it was not used to this.
queenember: I read your letters. I read as many as I could. I am sorry that it took us so long. I am coming to see you. I will be there on Thursday, if that is all right. You do not have to lay the table.
* Nobody breathes.
* And very, very slowly, like somebody backing out of a room where a child is asleep, the great shears go up again. They do not make a sound. They even close quietly.
@picture none
@wait 1
snips: ...He LISTENED.
? She puts down her arms. Now they shake.
- We are coming with you.
  queenember: No. I would like it more than anything. But he has had an army come to him, and he has had a hundred tailors. I do not think that anybody has ever just come to tea.
- That was the bravest thing that I have ever seen.
  queenember: Was it? I think that it was only the most polite. I was brought up very strictly.
queenember: There is something that I cannot answer. He asked it more than anything else. Where is Stone? A thousand years, and we looked at our feet. I cannot go in there and look at my feet. So I need you to go to the Hill, and find out what we did. All of it. And then come and tell us. Both of us. Whatever it is.
brindle: I can take you there. I know the way. I have always known the way.
queenember: Thank you, Sister. I had hoped that it would be you.
* Snips has been standing on one leg for some time. They bring something out from behind them. It is a pair of green shoes. They have been polished. The laces are done up in a bow, and there is a second bow on top, in case.
snips: I carried them. All the way. I went in the SEA with them. I tied them. You have to untie them to get in, but I can tie them again. I am really good at it.
* The Queen of Frogland sits down on a stone, and holds out one foot. It is burnt, and there is sand between the toes. Snips ties the shoe. It takes a while. Nobody says that there is anything to hurry for.
queenember: There. Now I am dressed for it.
* There was a coach, outside the stones. It had come by itself. A tailor's shears was holding the door, and he had wiped his feet. She turned round in the window, and held up the lantern, so that you could see it for a long, long way.
@done ember
@quest rain
@set rained
@fade black
@wait 0.6
@warp ashfold 114 73 s
@fade in

=== c5.bloom
@title Rain
@set ashrain
* You come out from under the stones, and something hits you on the nose.
pip: Ow. What was... ow.
* It is a drop. It makes a dark spot in the dust, as big as a button. Then there is another one. They are not in any hurry. They land all round you, one, and one, and one, like somebody finding the first notes.
* Very high up, in the first cloud for nine years, something white turns over on its back.
salla: Hats on. ...No. Hats OFF.
@sound splash
* And it comes down.
* You cannot see. You cannot hear. Everybody is shouting, and nobody is saying anything. Pip has got his mouth open, and his arms out, and he is going round, and round. Brindle is standing quite still with her face up. It is running down into her collar, and she is letting it.
snips: I am going to RUST! I do not CARE! I am going to be ORANGE!
* And you look down, because something is tickling your foot. It is green.
? What do you do?
- Stand there, and get wet.
  * You stand there. You get very wet. It is one of the better things that you have done.
- Dance.
  * Nobody will ever know what you looked like, because everybody else was doing it, too.
brindle: Spark. Somebody has got to be with Spark.

=== c5.townrain
@title Tinderwell, in the wet
* Nobody is in the queue. Every door in Tinderwell is open. There are pots out, and pans, and hats, and one bath, and all of them are ringing.
* The ground is moving. All over the square, and in the yards, and along the walls, it is going up in little heaps, like bread. A hand comes out of one. It feels the air. It turns over, and it lies there, open, getting wet.
* Somebody has begun to drum on a bucket.
cinder(alarm): THEY ARE COMING UP! EVERYBODY! GIVE THEM A HAND! THEY WILL HAVE STIFF KNEES!

=== c5.up1
* There is a nose. You take hold of two cold hands, and lean back, and it is like pulling up a very large carrot. And then there is a toad, and he is blinking.
puddle: Is it the night? It IS the night! What did I miss? Is it long since... there was a girl. We had only just met. I said, "Same time next year?"
? What do you say?
- It has been a bit more than a year.
  puddle: Has it? How much more? ...Is that her? There, with the bucket? SHE HAS NOT CHANGED AT ALL! OI! SAME TIME NEXT YEAR!
- She is probably looking for you.
  puddle: Do you think so? How is my hair? ...I have not got any hair. How is my HEAD?
@set wu.1
@count wokenup
=== c5.puddle
puddle: She said yes. I said, to what? She said, I have had nine years to think about it, so whatever you were going to say.
=== c5.up2
* You dig, and there is a hat, and you dig, and there is a face under the hat, and it opens one eye and looks at you as if you had come about the rent.
gully: Is it wet?
? What do you say?
- Very.
  gully: Properly wet, or just spitting? Last time somebody woke me up for a dog.
- Hold out your hand.
  * She holds it out. It fills up. She looks at it, and she drinks it, and she does not say anything more about the dog.
gully: Well, do not just stand there. There is a drum with my name on it, and I am NINE YEARS behind on it.
@set wu.2
@count wokenup
=== c5.gully
gully: They have been playing it too FAST. That is what you get. You shut your eyes for five minutes.
=== c5.up3
* This one is stuck. It takes you, and Pip, and a rope, and Salla says "heave", and what comes up is a very, very old toad in a very good coat.
tarn: Thank you, young people. That is most kind. Tell me, who is mayor now? Is it still little Cindy?
? You look up at the steps.
- She is a hundred on Thursday.
  tarn: Little Cindy! She was scared of a bee! ...A hundred. Oh dear. I only lay down for a moment. You do miss the most interesting parts.
- You had better go and see.
  tarn: I shall. I have got something of hers. She lent me an umbrella.
@set wu.3
@count wokenup
=== c5.tarn
tarn: She shouted at me. Little Cindy! She shouted, "WHERE HAVE YOU BEEN?" All the way across the square. I have never been so pleased.

=== c5.sparkwait
* Spark is standing in front of a small heap of sand, with stones round it. They have got a bucket, and a comb, and a flower. They are not touching anything.
sparkb: You can help the others. I am only... I have to do this one myself. I am just waiting until I have thought what to say.
=== c5.mum1
* Spark is standing in front of a small heap of sand, with stones round it. The heap is moving.
sparkb: I had it all ready. I have had it ready since I was four. And now I have forgotten it. Do not go away.
? You stay.
- You could just say hello.
  sparkb: HELLO? That is not enough! That is nine YEARS!
- Hold my hand, if you like.
  * It is a very small hand, and it is as hard as a little spade.
* An arm comes out. An elbow. And then, all at once, somebody sits up, in the pouring rain, with sand running out of her ears. She looks about twenty-five. She is laughing before she has got her eyes open.
drizzle: Quick, quick, where are they? I only put them down for a second! They are only so big! Has anybody seen a...
* She sees a toad. It is about as high as her chin, sitting down. It has got a bucket.
drizzle: Hello, sweetheart. Have you seen my baby? They are quite new. They have got one spot, just there, by the...
* She stops.
* Spark puts up one finger, and pushes back their hat. There is one spot. It is just there.
sparkb: I am a bit bigger.
* The rain is so loud. And you would swear that nobody in the whole of the desert is making a sound.
drizzle: How long?
sparkb: It is all right! I covered you up! I came every week, only not when I had a cold, and then Mother Cinder did it. I told you things. I told you when I lost a tooth. I did not know if you could... I am called Spark. You picked it. I always wanted to ask you why.
* She has got both hands over her mouth. She takes them away. She reaches out, and she wipes the rain off a face that she has never seen, and the rain comes back, and she wipes it off again.
drizzle: Because I looked at you. And I thought: oh. That is going to catch.
* You turn round. All of you do. There is a wall there. It is a very interesting wall.
@wait 1
salla: I have got rain in my eye.
pip: Yes. It is the rain.
@quest rain 3
=== c5.sparkafter
sparkb: She wants to know EVERYTHING. We have only got up to when I was three. I said, you will be tired. She said, she has had plenty of SLEEP.
? What do you say?
- Does she have to go back under?
  sparkb: Not if it rains. The big white one said that it is going to be once a week now! On Tuesdays! She says that I can choose the day, if I do not like Tuesdays!
- What did you ask her first?
  sparkb: If she liked the flower. She has still got it. It is behind her ear. It is a bit wet.
=== c5.drizzle
drizzle: They combed my hair, you know. When I was asleep. It has got a parting in it. I have never had a parting in my life.
? She cannot stop smiling.
- They missed you.
  drizzle: They had never even met me. ...I am going to be so good at Tuesdays.
- They are very proud of you.
  drizzle: Of ME? What did I do? I only lay there.

=== c5.snips1
@face snipswrite s
* Snips is under an awning, with a pot of ink and a great many bits of paper. There is ink on the handles, and ink on the wall, and some ink on a passing dog.
snipswrite: How do you spell "dear"? I have put "deer". There is a deer in it now. I quite like it.
? Who are you writing to?
- The Emperor?
  snipswrite: She said that somebody has to answer his letters. She is taking him the coal. But she is not a pair. I thought, maybe he has never had one from somebody who is a pair.
- Can I see?
  snipswrite: You have to. I do not know if it is any good. I have only ever had one letter, and that was a bill, and it was for somebody else.
* The paper has been folded a good many times. The writing is large, and all corners, and it goes uphill.
* "Dear Sir. I am a pair of scissors as well. I have got round tips. I am quite small. I read your letters, I hope that you do not mind, it was only nine. I liked the one about the pond."
* "I was made to do snowflakes, but I never got to. I did a star for my friend. It has got eight points. One of them came out wrong, and he likes that one best. So I have made you one, and I did it wrong on purpose."
* "You asked how they are. I do not know how the Folder is. I am sorry. But I am fine. How are you?"
? That is the end. There is a small hole there, where the pen went through.
- It is the best letter that I have ever read.
  snipswrite: Really? You are not just saying that, because you are nice? ...You ARE nice. I had not thought of that.
- You put your name on it.
  snipswrite: Of course I did! And where I am! "Snips, with my friends, in the rain." How is he going to write BACK, if I do not say where I am?
* You think about a hundred thousand envelopes. Not one of them had that on it.
@give snipsletter
* There is a cough. It is a slow one. There is a snail next to you, and he has already got the bag open. You did not see him come. Nobody ever does.
tockwell: Is that. For the post?
snipswrite: It is to... it is to the Emperor. In his castle. Is that too far?
@take snipsletter
* Tock weighs it. He holds it for a good long while. Then he does something that he has not done for as long as you have known him. He smiles.
tockwell: No. It is. Quite. Light.
@quest rain 4

=== c5.last
@chapter 5
@face brindlewell s
* It has stopped, for the moment. Everything is dripping. Out beyond the roofs the whole of the red land has gone green and gold and white, and there is not one tree on it, and it smells of apples.
* Brindle has got her feet in a puddle. She has got her shoes next to her, side by side.
brindlewell: Sit down, dear. The well is not going anywhere.
? You sit down.
- How are you, Brindle?
  brindlewell: She does start something, does she not? I am frightened, thank you. And I have not slept so well for forty years.
- You were very brave, on those steps.
  brindlewell: I was sixty-one years late, on those steps. But I got up them.
brindlewell: Tomorrow I am going to take you home. To mine. You will like the soup. There are eighty sisters, and they are all kind, and they will put you in the good beds. And then we shall go up to the Hill, and I shall say it. And after that I do not know if any of them will ever talk to me again.
? She wriggles her toes.
- We will.
  brindlewell: Yes. I had thought of that. I was going to say it was a comfort, but it is rather more than a comfort.
- What if we just go now?
  brindlewell: In the dark, in wet shoes? No. It has waited a thousand years. It can have one more night of nobody knowing. I think that I owe it to the sisters. They are all asleep. They still think that it is a hill.
* Somewhere behind you a hundred toads are teaching a pair of barbers to dance. It is going badly, and there is a good deal of...
* "...laughing!" "I was going to say FALLING!"
@fade black
@song none
@picture farpost
@fade in
* A long way away, in the mountains, there is a room with one lamp. Tonight it has got two.
* The second one is an old brass lantern, and there are lilies on it. Whatever is in it is quite small. But you can see all the way into the corners of the room, and it seems that there are corners in it that nobody has looked into for a very long time.
* There is a chair by the table that is much too big. Somebody is asleep in it, in green shoes. Somebody else has put a coat over her. It is the size of a sail, and it has been put on very neatly.
* And there is a small envelope. It came with the evening post. It has got a deer on it.
* He read it four times.
* Then he looked for a pen.
@wait 1
* There was a knock. "Sire? It is from Lord Rust. He is at the Wrapped Hill, Sire, with the drills. He says that he is a good way in." There was a pause. "He says that it is breathing, Sire. He would like to know if he should stop."
@fade black
@picture none
@done rain
@set ch5done
@warp tinderwell 32 33 s
@fade in
@end ch5
@quest eightybowls
=== c5.parch
parch: You are in front of my shade.
? What do you say?
- How is the knee?
  parch: You have been talking to somebody. ...It is a good deal better, thank you. It only wanted asking.
- Is it always this hot?
  parch: Hot? This is the cool side of the queue.
=== c5.parchrain
parch: I have been standing in this queue for nine years, and now it is falling out of the SKY. For nothing! Everybody is getting it! There is no ORDER in it!
* He has not got his hat on. He has not got his boots on, either.
=== c5.bucketkid
bucketkid: I am holding the place for my dad. He is holding the place for my gran. She is at home. She says that we are doing very well.
bucketkid: If you are too hot, there is a cool room under the well. It is the little door over there. There is a PICTURE in it. I am allowed to touch the bottom bit.
=== c5.bucketrain
bucketkid: I have got a WHOLE bucket. I did not even queue. I am going to pour it out, and get ANOTHER one.
=== c5.spark
spark: You are not on fire. I checked, when you were not looking.
? What do you say?
- Thank you, Spark.
  spark: It is all right. I check everybody. It takes until lunch.
- What will you do when it rains?
  spark: I have got a list. It has got one thing on it.
=== c5.simmer
simmer: Sit down, or go away. Standing makes the tea nervous.
=== c5.farthing
farthing: Good morning. That is a halfpenny for the morning. ...I am joking. It is a farthing.
? What do you say?
- Are you by any chance related to Tuppence?
  farthing: Cousin. And to Halfpenny. We do not talk about Penny. She gives things AWAY.
- Is the shade free?
  farthing: You may look at it.
@shop farthing
=== c5.selvedge
selvedge: Come in, quick, come in, mind the light. I make shade. It is the only thing that I have ever wanted to make. You know how it is with moths. If I did not have shade, I would be up at that tower, going round, and round, and round.
@if wa.1
selvedge: What a lovely plank. Is that yours?
@end
=== c5.bullseye
bullseye: Stand a bit to the left. A bit more. That is where the last customer was, when his hat went. LOVELY. Sun is just right. What are we melting?
? What do you say?
- You use a lens? In this town?
  bullseye: It is not a FIRE. I have had it out with Mother Cinder. It is only daylight, all in one place. And if it does go up I shout "oops", and Spark comes.
- You have got no eyebrows.
  bullseye: I had some on Monday. It was a good Monday.
=== c5.bullseye2
bullseye: She keeps it in the window, you know. My candle. I can see it from here at night. It is the only thing I ever made that has not blown up. I do not know what I did wrong.

=== c5.dew
dew: Welcome to The Last Drop. Do you want the big bed, the small bed, or the bath? The bath is empty. It is always empty. But it is lovely and cool, and people pay extra.
? What do you say?
- What do you serve?
  dew: Water. We have got still, and we have got yesterday's. If it is somebody's birthday, I put a pebble in.
- Why is it called that?
  dew: There, on the shelf. You will want to see it. Do not breathe on it.
=== c5.dewrain
dew: The bath is FULL. I filled it! I have got a queue for it, right down the stairs! I am charging extra for the ones who want it EMPTY!
=== c5.lastdropjar
@if rained
* The jar is empty. There is a note on it: "Drunk. By me. It was only water. It was the best thing that I ever tasted. Dew."
@else
* A small glass jar on a cushion. There is one drop in it. "THE LAST ONE THAT FELL," says a card. "It landed on my nose. I stood still for an hour, until somebody came with a jar."
@end
=== c5.blotter
blotter: I am only passing through. I am made of blotting paper, and I was told: go somewhere dry. It is lovely here. I have never been so crisp.
? What do you say?
- What if it rains?
  blotter: Then I shall be very FULL. And quite possibly blue.
- Have you come far?
  blotter: From a desk. I can still say most of what was on it. But backwards.

=== c5.coolroom
@title The cool room
* Twelve steps down, and somebody has put the day out. It is blue, and the water goes over the walls in small, slow rings of light. People are sitting along the edge with their feet in. Nobody is talking. Everybody nods.
=== c5.mural
* It goes all the way across the wall. Somebody has painted it from memory, and then somebody else, from what they had been told, and then somebody else.
@picture applefold
* It is a garden. There are more trees than you can count, and they are all in flower. There are ladders, and baskets, and a girl up a tree with her arm back, taking aim. There is a boy tortoise with a wheelbarrow, looking the wrong way.
* In one corner there is a big dark cloud, and somebody has given it a smile.
@picture none
* It is worn away in one place, about as high as your knee. That is where the small ones touch it on their way out.
=== c5.coolfolk1
coolfolk1: Shh. I am having a lovely time.
=== c5.coolfolk2
coolfolk2: You get half an hour. Then you go up, and somebody else comes down. Nobody has ever stayed for longer. Nobody has ever had to be told. That is what I should like people to know about us.

=== c5.skiff1
* She has stopped talking. She is looking at the plank that you carry on your back. Then she looks out of the door, at the wind going over the sand, and then at the plank.
selvedge: Faith. Is that all of it?
? What do you say?
- It is half of a ship. It is the half that we have got left.
  selvedge: Half a ship is still a good deal of ship.
- It used to say more.
  selvedge: I am glad that it was that end that came off.
selvedge: Do you know what a sail is? It is an awning that wants to go somewhere. I have been making them to stay still for my whole life. If you had something under that plank for it to slide on... and if I had five good arms of cloth...
salla: You want to make a boat? Here?
selvedge: There is an old sledge up at the edge of the Thunder Hills. Nobody knows what for. It has never snowed. Bring me the runners. And the cloth, you will find it caught on every other thorn, the wind takes it.
@quest halfname
=== c5.skiffwait
selvedge: Runners off the old sledge, by the Thunder Hills. And five arms of awning cloth. I have already drawn it. Look. I have drawn the wind, as well.
=== c5.oldsledge
@if q:halfname=0
* A sledge, with sand up to the seat. There is a name on the back, in a child's writing: "IT MIGHT." You turn it over. The runners are as good as new. Of course they are.
? Take the runners?
- Take them, and leave the seat facing the view.
  * It makes a very good bench. If it ever does snow, somebody will have to rethink.
- Take them, and leave a note.
  * "Borrowed. If it snows, call for us in Tinderwell."
@give sledrunner
@set gotrunners
@else
@if gotrunners
* It is a bench now. It has got a very good view of a very hot hill.
@else
* A sledge, up to the seat in sand. On the back somebody has written, in a child's writing: "IT MIGHT."
@end
@end
=== c5.skiff3
@if has:awning*5
selvedge: Put it all on the floor. All of it. Do not talk to me.
@take awning 5
@take sledrunner
* She does it in one go. She does not measure. You hear scissors, and cloth, and a great deal of humming, and Salla says "you want a bowline on that", and the moth says "what is a bowline", and after that there are two of them.
@fade black
@sound anvil
@wait 0.8
@fade in
* It has got the plank for a deck. It has got two runners like a smile, and one striped sail. It is leaning at the door like a dog that has heard the word "walk".
salla: ...She is a bit small.
? Salla has got her hand flat on the plank. FAITH, it says.
- What are you going to call her?
  salla: She has got a name on already. I did not notice that it was a whole one.
- You take the helm, Captain.
  salla: You steer. I am going to stand at the front, and point.
@set skiff
@done halfname
* You can sail over open sand now. You only have to walk out of the gate.
@else
selvedge: Five arms, I said. That is not five. I can count, it is a big part of the job.
@end
=== c5.skiffafter
selvedge: I went up on the roof, to watch you go. All that sun, and I never even looked at it. I was looking at the SAIL.

=== c5.tuck1
@face spark s
spark: You go outside. Do you go as far as the dry lake?
? What do you say?
- We go everywhere.
  spark: On PURPOSE?
- Why? What is there?
  spark: People.
spark: There are not enough yards. So some of them are out there. The ones who have not got anybody. I cover them up, when the wind takes the sand off, and I tell them the news. But there are four that I have not been to since the wind changed. It is a long way, and it was hot, and I had to sit down.
spark: They burn. If they are not covered. They do not wake up. They only frown.
@quest tuckin
=== c5.tuckwait
spark: Four of them, on the dry lake. You have got to pat it down flat, at the end, or it all blows off again. And you have got to tell them something. It does not matter what.
=== c5.sleeper1
@if q:tuckin=0
* There is a face in the sand. It is a big, kind one, and it is frowning. There is a note pinned to his hat: WAKE ME IF IT RAINS. (Under it: OR IF THERE IS PIE.)
? You cover him up. You pat it down. You ought to tell him something.
- It has not rained yet. But we are seeing to it.
  * The frown goes away. It might be the shade.
- There was a very big pie, in Lilyhold.
  * He smiles. You would swear that he smiled.
@set tk.1
@count tucked
@else
* There is a face in the sand, asleep. There is a note on his hat: WAKE ME IF IT RAINS.
@end
=== c5.sleeper2
@if q:tuckin=0
* Two feet, side by side, and a long way off, a hand. She has got a ring on it. The note is on the big toe: WAKE ME IF IT RAINS. IF HE IS STILL SNORING, WAKE ME FIRST.
? You cover her up. You pat it down.
- He is not snoring. Nobody is. It is very quiet.
  * The toes curl up. They look pleased.
- Pip, tell her something nice.
  pip: Um. My name is Pip. I like your feet. ...I do not know what people SAY!
@set tk.2
@count tucked
@else
* Two feet, side by side, and a note on the big toe. WAKE ME IF IT RAINS.
@end
=== c5.sleeper3
@if q:tuckin=0
* He is quite old. He has got a paper crown on, from some party. The note says: WAKE ME IF IT RAINS. IT WAS MY TURN TO CHOOSE THE SONG.
? You cover him up. You pat it down.
- What song would you have picked?
  * He does not say. But all the way back to the road you have got something going round in your head, and you have never heard it before.
- They are keeping your turn.
  * He lets out a long breath. The sand goes up, and down, and it stays where it is.
@set tk.3
@count tucked
@else
* An old toad with a paper crown on, asleep. WAKE ME IF IT RAINS. IT WAS MY TURN TO CHOOSE THE SONG.
@end
=== c5.sleeper4
@if q:tuckin=0
* It is only a nose. There is a very tiny note, tied to a very tiny stick. WAKE ME IF IT RAINS. I AM NOT SCARED OF THE DARK. (I DO NOT MIND IF SOMEBODY SITS HERE FOR A BIT.)
? You cover it up. You pat it down.
- Sit there for a bit.
  * You sit there for a bit. It is very hot. Nobody says that it is time to go.
- Leave something, to keep it company.
  snips: It can have my second best button.
@set tk.4
@count tucked
@else
* Only a nose, and a tiny note on a tiny stick. WAKE ME IF IT RAINS.
@end
=== c5.sleepercovered
* A smooth, round heap, patted down flat. Somebody is breathing in there, very slowly. It takes them about as long as a cup of tea.
=== c5.tuck2
spark: Did you do all four? Did you pat it? Did you tell them things?
? What do you say?
- One of them smiled.
  spark: The one with the hat. He does that. It is nice, is it not? You think, that was ME.
- How did you learn to do this?
  spark: I looked at how they had done my mum. And then I did it like that.
spark: I tell her the most, because she is mine. I told her about you. I said that you look as if you would be good at it.
@done tuckin

=== c5.candle1
bullseye: Now, YOU look like people who do not mind a small bang. Listen. She is a hundred on Thursday.
? Who is?
- Mother Cinder?
  bullseye: Mother Cinder. A hundred! And do you know how many candles she has ever had on a cake? None. She would not let anybody light one. She would sit there and smile at the cake.
- Is this going to be about fire?
  bullseye: It is going to be about NOT fire. Listen.
bullseye: So I want to make a light that is not hot. I have been at it since the spring. I have made one that is hot, and one that is VERY hot, and one that was only a hole. What I need is lightning glass. You find it up in the Thunder Hills, where the lightning goes in. Six good bits.
@quest candle
=== c5.candlewait
bullseye: Six bits of lightning glass, from the Thunder Hills! And if your hair goes up, lie DOWN!
=== c5.candle2
@if has:glassbit*6
@take glassbit 6
bullseye: Look at that. It is still a bit cross. Hold this. Hold THIS. Now, nobody breathe on the beetle.
? What beetle?
- There is a beetle?
  bullseye: That was the clever bit! I had been trying to make a light. And then I thought, there is somebody out there who does it every night, and nobody ever asks her.
- Is she all right with it?
  bullseye: I asked. We shook on it. She gets a warm jar, two meals, and Sundays off.
* She puts in a jar, and a mirror, and a small, round, shy green person, and she shuts the lid, and everybody shuts their eyes.
* There is no bang.
bullseye: ...That is not right. Where is the BANG? Oh. Oh, LOOK at it.
@give coldlight
bullseye: You take it to her. I cannot. I would cry, and I have got nothing to stop it running into my eyes. No eyebrows.
@quest candle 2
@else
bullseye: I counted those. That is not six. Mind you, I have only got the seven fingers.
@end
=== c5.candle3
@face cinder s
* They have made a cake. It is mostly cactus. The whole queue has come up the steps, and every one of them has brought their own water, and poured a little into one big jug, in the middle.
cinder: Oh, you should not have. Oh, that is a lovely cake. No, no candles, thank you, my loves, I never...
@take coldlight
* You put it on the cake.
* It is green, and gold, and very soft. It gets as far as the first row of faces. She puts out one finger, and stops, and looks at you. You nod. She touches it.
cinder: It is... it is COOL.
? She is looking at it as if it might change its mind.
- You have to make a wish, and blow.
  * She takes a very small breath. It is a hundred years old, and it is the first one of its kind. She blows. And inside the jar somebody very polite shuts her eyes, and counts to three, and lights up again.
- It will not go out. She is only shy.
  * "Good evening," says Mother Cinder, to the jar. It gets a bit brighter.
cinder: I was always afraid of it. All my life. And I did so want to see what people's faces look like.
* She looks round at them. She takes her time. Nobody says that the cake is getting warm.
@done candle
=== c5.cinderafter
cinder: She is in the window. I say good night to her. I am a hundred years old, and I have got a night-light. I wish that I had thought of it sooner.
=== c5.cinderrain
@if q:rain
cinder(alarm): MIND THE STEPS! THEY ARE WET! Oh, I do love saying that. THE STEPS ARE WET, EVERYBODY!
@else
cinder: They have asked me what we ought to call it. The town. I said, call it what it is called. APPLEFOLD! I say it every morning, out of the window. It wakes people up. That is what it is for.
@end

=== c5.tea1
simmer: You found out what you wanted to know, and you got up, and you went. In the MIDDLE of a cup.
? What do you say?
- We were in a hurry.
  simmer: I could see. It was all over the floor.
- It was very good tea.
  simmer: You cannot know that. You had half.
simmer: I make it in hot sand. No fire. You put the pot in, and you move it round, and it takes an afternoon. People ask, is there a quicker way? Yes. There is a quicker way to do anything. It is called "doing something else".
simmer: Emberroot, five. Cactus, four. Dig them up yourself. And then come back here, when you have got nothing to do.
@quest sandtea
=== c5.teawait
simmer: Five emberroot, and four pieces of cactus. And an afternoon. You will have to find that yourself, I do not stock it.
=== c5.tea2
@if has:emberroot*5 has:cactus*4
@take emberroot 5
@take cactus 4
simmer: Good. Sit. Not there. That is where the shade is going to be, but it is not there yet. ...There. You see? It has come.
* He pushes the pot into the sand, and he moves it. Round, and round. It makes a small, dry noise. After a while you notice that you have been listening to it.
? The shade has moved by about a hand.
- Say something.
  simmer: No.
- Do not say anything.
  * He looks up. For the first time he gives you a very small nod.
@fade black
@wait 1
@fade in
* The shade has gone all the way across the square. Pip is asleep on Snips. Salla has taken off her other boot. Brindle has told somebody in the queue the whole story of a goat, and nobody has tried to do anything about it.
simmer: There.
* It is dark, and sweet, and it tastes a bit of apples. You do not know how long you have been here. You find that you do not mind.
simmer: That is what it tastes like. Most people have never had it. They have only had tea.
@heal
@done sandtea
@else
simmer: You are hurrying again. Five emberroot, four cactus. The desert is not going to run away.
@end

=== c5.rps0
* A desert crab is sitting at the corner table with a glass of water in front of him. He has got a crowd. He has got one very large claw, and one that is even larger.
knuckles: Stone, blade, sheet. One glass a round. I have not lost since the last rain.
? You look at the claws.
- But you can only do scissors.
  knuckles: That is what the last one said. And the one before.
- How do you do paper?
  knuckles: You will have to get that far.
knuckles: I do not play with just anybody. You beat Dew, and you beat the blotting paper. Then you come over here, and you bring your own water.
@quest threehands
=== c5.rpswait
knuckles: Dew, and the blotting paper. Then me. I have got all day. I have got all YEAR.
=== c5.rps1
dew: You want to play? For a glass? I ought to say, I always start with the same one. I never say which.
? Play Dew?
- Play.
  @rps dew
  @if rps.win
  dew: Oh! Well played! There goes the bath.
  @set rw.1
  @count rpswon
  @else
  @if rps.draw
  dew: The same! Nobody drinks. That is the rule. It is a very dry rule.
  @else
  dew: That is mine, thank you. Glug. Come back when you are thirsty.
  @end
  @end
- What do you do, after all these years, to be good at it?
  dew: I look at their elbows. Everybody thinks with their elbows.
=== c5.rps2
blotter: Shall we? I warn you, I am very easy to read. But you have to hold me up to a mirror.
? Play the paper traveller?
- Play.
  @rps blotter
  @if rps.win
  blotter: Ah. I took that in. I take everything in.
  @set rw.2
  @count rpswon
  @else
  @if rps.draw
  blotter: Snap. That is a different game, is it not? I have only ever read about them backwards.
  @else
  blotter: I won? Good heavens. What do I do with the water? I must not TOUCH it.
  @end
  @end
- Not now.
  blotter: I shall be here. Being dry.
=== c5.rps3
* It goes very quiet. Somebody moves their chair. The crab puts both his claws under the table.
knuckles: One round. No talking.
? Play Knuckles?
- Play.
  @rps knuckles
  @if rps.win
  * He looks at the table for a long time. Then, very slowly, he pushes the glass over to you.
  knuckles: Nine years. ...What was it? What gave it away?
  ? You think about it.
  - Your elbow.
    knuckles: It is always the elbow.
  - Nothing. I guessed.
    knuckles: Guessed. I never thought of that. I have been doing it with sums.
  * You drink half. You push it back. There is a noise in the room as if everybody had let go of the same rope.
  knuckles: ...In nine years, nobody ever did that.
  @set beatknuckles
  @done threehands
  @else
  @if rps.draw
  knuckles: Same. Hm. You are looking at my elbows. Stop that.
  @else
  knuckles: Mine. Do not feel bad. Everybody feels bad.
  @end
  @end
- Not yet.
  knuckles: It is only water. That is what they all say, just before.
=== c5.rpsafter
knuckles: You want to know how I do paper? I put them under the table, and I fold them. Like that. As if I was going to say grace. My mother showed me. You see? It is quite easy. It is only that nobody thinks that I would.

=== c5.account1
@face farthing s
farthing: Ah. There you are. That will be two hundred and five buttons, please.
? For what?
- What for?
  farthing: Forty-one melons. On your account.
- We have not got an account.
  farthing: You opened it on Monday. You were charming.
farthing: Look. That is your name. That is how you do it, with the bit on the end. I have seen you do it.
* It IS how you do it, with the bit on the end.
pip: We were at SEA on Monday!
farthing: You came in by the west gate, and went out by the east. You waved. You said, "Put it on my account." I never forget a face. Not when it owes me.
@if with:snips
snips: Somebody is going round being YOU? That is not FAIR! Can they do me?
@end
farthing: I will give you until the end of the week. They went out over the long dunes. You did, I mean.
@quest account
=== c5.mir1
@face mir1 s
* There is somebody standing on the sand. They have got your hat. They have got your shield. They wave, and it is a nice wave, and you find that your own arm has gone up.
? You walk towards them.
- Hey!
  * "Hey!" they say. It is your voice. It is a little bit late. Then the air goes wobbly, and there is nobody there, and there is half a melon.
- Stop! I only want to talk!
  * They stop. They listen, with their head on one side, just as you do. And they get thinner, and thinner, and you can see the hill through them, and then it is only a hill.
@set mi.1
@count sighted
=== c5.mir2
* They are under a palm tree. You are sure that you have never had such good hair. They are showing a beetle how you hold your sword.
? What do you do?
- Hold your sword like that.
  * It is better. You do it again. When you look up, there is no palm tree, either.
- "That is my hat."
  * They take it off, and look inside it, and read the name, and they go quite pink. And then they are not there.
@set mi.2
@count sighted
=== c5.mir3
* They are sitting on a stone with their back to you. There are three other people sitting next to them, in a row. They are only sand, with hats on. One of them has got two sticks for handles.
? They are talking to them.
- Listen.
  * "How is everybody?" they say, to the sand. "Is everybody all right? Good. Then we go on." They wait. Then they say, in a different voice: "Yes! Let us!"
- Cough.
  * They jump up. They look at you, and at the sand people, and there is something in your own face that you did not know it could do.
* Then there is only the wind. It takes the sand people with it, one hat after another. The tracks go north, to the oasis.
@set mi.3
@count sighted
=== c5.mirage1
@cam mirage
* There they are, by the water. They are not running any more. They have got your feet, and your shield, and they are standing just as you stand, in between.
mirage: You cannot have it back. I am better at it. I have been practising. I wave at EVERYBODY.
? What do you say?
- Who are you?
  mirage: I am you! I am {me}! I am a knight, and I have got four friends! ...They are only out at the moment.
- You owe somebody for forty-one melons.
  mirage: They were for my FRIENDS.
mirage: If there is only one of us, it can be me. That is a sum. I have thought about it. Put your sword the way that I put mine.
@battle mirage
=== c5.mirage2
@heal
* Your face goes. Your hat goes. It is only a bit of hot air, now, about as high as you are, with a palm tree showing through the middle.
miragefree: Go on, then. You can go. I shall be gone in a minute. I always am, when somebody gets close.
? Nobody goes.
- What is your name?
  miragefree: I have not got one. I am what it looks like when there is nobody there. You came over the hill, and you were all TALKING. I had never seen that. I thought, I should like to have a go.
- What do you look like really?
  miragefree: Whatever you were hoping for. Nobody has ever hoped for me.
pip: Do you... can you look like anything? Anything that people want?
miragefree: As long as it is not there.
* Pip looks at you. He has got that look. You think of a shop, with half its shelves empty, and a very small purse.
? You think that you know a job.
- Come and meet Farthing.
  miragefree: The melon lady? She will shout.
- You have got a debt to work off.
  miragefree: Can I do that? Do they let you do that? I would have to be there EVERY DAY.
=== c5.account3
@face farthing s
farthing: Two hundred and five buttons. Or have you brought... why can I see a palm tree?
? What do you say?
- This is who had the melons.
  * There is a small shimmer of air behind you. It is trying to stand behind itself.
  farthing: I see. I see right through him, in fact.
- This is your new shop assistant.
  farthing: I have not got a shop assistant. I have not paid for one.
farthing: What can it do?
* The shimmer looks at the empty shelf, where the melons were. It breathes in. And there are melons on the shelf. They are huge. They are wet. There is a bee.
* Farthing does not say anything for nearly a minute.
farthing: You mean to say that when I have run OUT of something... people could still see what they are going to want on Tuesday?
miragefree: I could do hats. I could do hats that nobody has thought of yet.
farthing: What do you eat?
miragefree: ...I like melons.
farthing: One a week. And you will need a name, for the book.
* It thinks. You can see it thinking. It looks at you, and then it looks at itself, and it gets a little less see-through.
miragefree: Nobody. Mr. Nobody. Then, if anybody asks who is in the shop...
farthing: That is TERRIBLE. You start tomorrow.
@done account

=== c5.lion1
* It is dark in here. Something very big says "ROAR". Then it stops, and listens, and says it again. It sounds as if it was reading it off a card.
lionel: ROAR. Go AWAY. ROAR. I am VERY FIERCE. ...Is somebody there? Would you say something, please? It is so DARK.
? What do you say?
- We are here. It is only us.
  lionel: Oh, good. How many? Could you all say something? One after another?
- Are you afraid of the dark?
  lionel: Me? I am a LION. ...It is only that you cannot see what is in it.
* He roars all night, it turns out. If you roar, you can hear where you are. He has got a red thread round his neck, but that is not what is wrong with him. Snips has that off in a second.
lionel: Thank you. It itched. But it was somebody to TALK to. And now it gets dark in a minute, and those jackals come and sit outside, and they LAUGH.
? What do you do?
- We will have a word with the jackals.
  lionel: Would you? Do not say that I said anything.
- What if there was a light in here?
  lionel: No fires! I live with MY hair? But if there was a light that was not... no. There is no such thing.
@if with:pip
pip: Um. Actually...
@end
@quest darklion
=== c5.lionwait
lionel: ROAR. ...Is that you? Say that it is you. I was only practising.
=== c5.jackals
@sound snap
* The threads go. Three jackals sit down in a row, and look at each other, and one of them coughs.
* It seems that they were laughing because they thought that everybody else was. It seems that not one of them has ever got the joke. They go off home, quite quietly, trying to work out what was funny.
=== c5.lion3
@if has:glassbit*4
@take glassbit 4
bullseye: A night-light for a LION? Do you know, that is the first sensible thing that anybody has asked me for? She has got a sister. I will ask.
* The sister says yes. She has always wanted to work with animals.
@give coldlight
@quest darklion 3
@else
bullseye: Another cold one? I would love to. I need four more bits of lightning glass. A lion is quite a big room.
@end
=== c5.lion4
@face lionel s
@take coldlight
* You put the jar on a stone. It is green, and gold, and it goes softly up the wall, and round the corner, and into every single place where there might have been something. There is a rock. There is another rock. There is a very old sock.
lionel: Is that ALL? That was in here the whole TIME? It was only... it is a SOCK.
? He has put his nose right up to the jar.
- Is that better?
  lionel: I can see my own feet. I have got such nice feet.
- What about the roaring?
  lionel: I think that I only did it so that somebody would hear me.
* He turns round three times, like a very big cat, and lies down, with his nose next to the light. He has something behind his ear. He gives it to you. It was only in the way, he says. He is asleep before he has finished saying it.
@done darklion
=== c5.lionsleep
* He is asleep. He is purring. It goes through the floor and up your legs.
=== c5.coldlamp
* A small green light in a jar. She has turned herself down a bit, so as not to wake him.

=== c5.pith
pith: Mind the trees.
? You look round. There are only black posts.
- What trees?
  pith: Third row. You walked right through a Pearmain.
- Sorry.
  pith: She does not mind. She is used to it.
=== c5.apple1
* An old frog is watering a black stump. He does it with a teaspoon. It goes hiss. He waits until it has stopped, and he does it again.
pith: Pith. Gardener. My father was gardener. And his. We have never had an apple. But we have never missed a morning.
? What do you say?
- But it is dead.
  pith: Oh, yes. I know that. Everybody knows that. I only thought, IT might not know. And I would not like to be the one it heard it from.
- What kind of tree was it?
  pith: Nobody knows. He is the oldest. He was here before the rows. My grandad called him Sir.
pith: What it wants is a pip. A new one, to put in by the old root. There has not been one for a thousand years. They all burnt. I used to think, somebody must have sent one to somebody, once. In a letter. People do. And if it never got there...
@if with:pip
pip: He means a SEED. He does not mean me. ...You do not mean me?
@end
@quest oneapple
=== c5.applewait
pith: A pip, if somebody ever posted one. And some water. There is a good drop in five bits of cactus. No hurry. We have got the knack of waiting, him and me.
=== c5.seedhole
@if q:oneapple=0
* The last pigeonhole in the last row. "UNDELIVERABLE: NO SUCH PLACE." There is one small envelope in it, and it rattles.
* "To whoever has a garden." That is the whole address. It is a child's writing. Inside there is one brown seed, and a note. "This was in my apple. It was a good one. I have only got a window. Love, Tansy-Ann, aged six."
? You turn it over.
- Take it. It has got an address now.
  * You would think that a thing that light would not feel like much.
- Pip, what does it say on the back?
  pip: "P.S. It likes to be talked to."
@give applepost
@set gotseed
@else
* The last pigeonhole in the last row. "UNDELIVERABLE: NO SUCH PLACE."
@if gotseed
* It is empty. It looks pleased about it.
@end
@end
=== c5.apple3
@if has:cactus*5
@face pith s
@take cactus 5
@take applepost
* He reads the note twice. He folds it up very small, and he puts it in the pocket on the inside.
pith: Six. She was six. Well, Tansy-Ann. I have got a garden.
* He makes a hole with his thumb, down by the old black root. He puts it in. He gives it the water, all of it, one spoon after another. And then he gets down on his knees, and he puts his mouth by the ground, and he talks to it for a while, and you all look at the view.
? He gets up. It takes some time.
- What did you tell it?
  pith: I told it who it is next to.
- Will it grow?
  pith: Not without rain. But that is not its fault. It has only got to be ready.
pith: Here. There were two. She did not know, they were stuck together. You have this one. You go to a lot of places. One of them might be a garden.
@done oneapple
@else
pith: You have got the pip? Then we want water. Five bits of cactus. He likes to have it all in one go, after a thousand years.
@end
=== c5.appleafter
pith: Good morning, Sir. Good morning, Tansy-Ann. ...I do them both, now. It takes a bit longer.
=== c5.applegrown
* He is sitting under it. He has got his back against it. He has not got his spoon.
pith: It came up overnight. All of it. I said, there is no need to rush. It said that it had been waiting for a thousand years, and it had got it all planned.
? You look up. It is in flower, and it has got one apple on it.
- Are you going to pick it?
  pith: I did. That is the next one. I cut it up in as many bits as there were people. It came to about a crumb each. Nobody has ever been so quiet over a crumb.
- What does it taste of?
  pith: You know when you come in, and somebody has kept your dinner warm? That.
=== c5.stump
* A stump, burnt black. The sand round it is damp. All round the edge the ash has been worn smooth, as if somebody had been kneeling there for about three hundred years.
@if d:oneapple
* There is a very small stick next to it, with a label. "TANSY-ANN. (AGED SIX.)"
@end
=== c5.appletree
* It is as tall as a house, and it is growing right out of the middle of the old black root, and it is so full of flowers that you cannot see the bees, you can only hear them. The label is up on one of the branches now. "TANSY-ANN. (AGED SIX.)"

=== c5.windhare
* A sand hare, all ears and legs, going nowhere at great speed. She stops, so suddenly that some of her has to catch up.
windhare: Cannot stop. Racing. Have you got anything with wheels? Or runners? No? Pity. Bye.
=== c5.race1
windhare: What is THAT? Is it fast? It looks fast. Has it got a flag on it? It has got a FLAG on it.
? What do you say?
- It is a sand skiff.
  windhare: Do you want to race? Please say that you want to race. I race the wind. Every day, for six years. I have never lost. And do you know what? I do not think that it is TRYING.
- She is called Faith.
  windhare: I am called Zip. Do you want to race? I have not raced anybody with a NAME before.
@quest windrace
@goto c5.race2
=== c5.race2
windhare: From here to the flag, over there, east, by the last of the black trees! You have to be IN the boat. Are you ready? I am ready. I have been ready since I was BORN.
? Race the hare?
- Go!
  windhare: That is MY word!
  @race wind 13 92 78 ride
- Not yet.
  windhare: I will just run on the spot, then.
=== race.wind
@if race.wind.win
* The sail goes flat, and fills, and there is no noise at all, only sand. There are two long ears next to you, and then there is one, and then there is none. You go by the flag so fast that it turns round to look.
@else
* You are still a good way off when a small cloud of dust arrives at the flag, and jumps up and down on it.
windhare: AGAIN! Do it AGAIN!
@end
=== c5.race3
* She is lying on her back with all her legs in the air, going puff, puff, puff.
windhare: I LOST. I lost! Did you see it? I have never lost! It is AWFUL! Can we do it every day?
? What do you say?
- You were very fast.
  windhare: I was, was I not? But YOU were there. That is the thing. When I beat the wind I look round to see its face, and it has not got one.
- What will you tell the wind?
  windhare: That we are still friends. But I am seeing other people.
@done windrace

=== c5.eyes1
overdue: Second-class? ...No. It is you. I can tell by the clanking. Would you do something for me? Would you read me the top line of that?
* It is a notice on the wall, with letters as big as your hand. THE POSTMASTER MUST BE ABLE TO READ.
? What do you say?
- It says that you are doing very well.
  overdue: Does it? I always thought that it was something about wiping your feet.
- When did you last see an address?
  overdue: Four hundred years ago. It was a big one.
overdue: I did not like to mention it. They might send somebody younger. I do it by the smell, mostly. It is not a good system. There was a gentleman who got the same tax bill for two hundred years, and he was a tree.
salla: What you need is a pair of good, thick...
overdue: Storm glass. Yes. That is what they said. Not the little bits. The long sort, from where it hits the same place twice. There is an iron rod up on the Thunder Hills. But you would have to stand right next to it, and nobody would do that. It would be very foolish. So I manage.
@quest glasses
=== c5.strikerod
@if q:glasses=0
* An iron rod, on the highest hill. The sand round it is burnt in rings. Your hair is standing up. So is Brindle's hat.
? Wait here?
- Wait.
  salla: Every sailor alive would like me to say that this is a very bad idea.
  * You wait. It gets dark, over exactly one hill. There is a small, dry crackle. Snips says, in a tiny voice: "I am METAL. I have only just REMEMBERED."
  @fx cut 18 9
  @sound bigcut
  @shake 3
  * Everybody lies down at the same time. When you open your eyes there is a purple stripe down the middle of everything. There is a hole by the rod, and out of the hole you pull a long, clear, twisted thing. It is as long as your arm, and it is humming.
  pip: That. Was. BRILLIANT. Can we do it again?
  @give stormglass
  @set gotstorm
- Come back when it is more sensible.
  * It is never going to be more sensible.
@else
* An iron rod on a hill, with burnt rings round it. Somebody has hung up a sign. "YES, REALLY."
@end
=== c5.eyes3
bullseye: Is that... give me that. Is that STORM GLASS? Did you stand NEXT to it? Oh, I do like you. What is it to be? A sword? A window? A very small, very dangerous hat?
? What do you say?
- Glasses. For a tortoise.
  bullseye: Glasses. ...I have never made anything that people would look THROUGH. They mostly look away.
- Something that lets a very old person read.
  bullseye: Then it will have to be right. I had better do it slowly. I have never done anything slowly.
@take stormglass
* She does it slowly. She holds her tongue between her teeth. There is nearly a bang, and she looks at it, and it goes away again.
@sound anvil
@give readers
bullseye: Two round bits, and a wire. They have still got a bit of the storm in. If he feels a tingle, that is only the full stops.
@quest glasses 2
=== c5.eyes4
@face overdue s
@take readers
* You put them on his nose. He looks at you for some time.
overdue: You are not a parcel at all.
? What do you say?
- No, sir.
  overdue: You are very YOUNG. All of you! You are practically eggs. I have been calling one of you "madam", and it is a hat.
- How is it?
  overdue: There are EDGES. Did you know that? On everything! Right the way round!
* He looks at the walls. He looks at the white hills, going up and up. He takes that in. And then he looks at his desk. It has got one short leg, and there is an old letter under it, folded in four.
overdue: That has been there since I was twenty. It stopped the wobble.
* He pulls it out. He smooths it on his knee. He reads it, with his lips moving, one word after another.
overdue: "To Overdue. At the post office, I suppose. Your tea is on the table. I am not cross. Come home when you have finished. Mum."
* The stamp is quite dry. He puts it down.
? You wait.
- Are you all right?
  overdue: She was not cross. A thousand years, I thought that she had been cross.
- Did you ever go home?
  overdue: I did, when the fire was out. There was nobody to... I never knew if she had. Well. Well, now. I have had a letter.
* He reads it again. He reads it out loud this time, to see how it sounds.
@done glasses
=== c5.overdueafter
overdue: I have read four thousand of them since yesterday. People are EXTRAORDINARY. There is one here that is only a drawing of a foot.
? What do you say?
- Will you read his?
  overdue: The neat ones. Yes. I am going to do every one. From the start. It will take me about sixty years. Somebody ought to have, do you not think?
- What about the tree with the tax bill?
  overdue: I have written to apologise. I have sent it to a tree.

=== c5.heavy1
overdue: Ah. While you are here. I have had an idea. I have not had one for some time, so I sat down with it.
overdue: There are a hundred thousand that can never arrive. I know that. But I have got three here that only MISSED. They were on the cart, the night that it burnt. And I thought, you go about a good deal. And you have got young legs. And all of the places are still there.
? He holds out three envelopes. They are brown at the edges.
- They are a thousand years late.
  overdue: Yes. I would not say it like that at the door.
- Where to?
  overdue: "Whoever has the kettle now, Reedwick." "The big tree in the middle." And: "The tall one with the loud boots, who guards the hill." I looked that up. She was moved. They have got her under the Low Hill, by Lilyhold.
overdue: Do not hurry. But do not NOT hurry.
@give latemail
@quest heavy
=== c5.heavy2
@if q:heavy=0 !hl.1
* Granny Sedge looks at the envelope, and at you, and at how brown you have got.
sedge: "Whoever has the kettle now." Well, that is me. It has been me for a good long while. Who is it from?
* She opens it with the handle of a spoon. She reads it. She sits down.
sedge: It is a recipe. It is OUR recipe. It is the soup. It is from her great-great-great... it is from the first one. "I sent you the soup, but I forgot to put in the last line."
? What is the last line?
- What does it say?
  sedge: "Take it off the fire."
- Is it a secret ingredient?
  sedge: You might say so. "Take it off the fire."
* You think about the soup in Reedwick. You think about it from every side.
sedge: A THOUSAND YEARS. We have been boiling it for a THOUSAND YEARS. My mother used to say that it was meant to be black! She said that it was good for the TEETH!
* She has started to laugh. She has to hold on to the kettle. She laughs until the lid falls off.
sedge: You have come all that way. You have got sand in your ears. Sit down, and I will make you some, and it is going to taste of something, for the first time in history.
@set hl.1
@count heavydone
@else
sedge: "Take it off the fire." I have had it framed.
@end
=== c5.heavy3
@if q:heavy=0 !hl.2
* You have got an envelope that says "The big tree in the middle". You do not know how you give a letter to a tree. In the end you open it, and you stand up straight, and you read it out.
* "Dear Tree. When I was six my father took me to see you, and he said that you remember every word. I whispered my name to you. I am ninety now, and I live in Applefold, and I have got nobody left who knew me when I was six. I was only wondering if you had still got it."
* It is quiet. The rain stops falling, in one place, just over your head.
wood: Damson, it says.
* It is a child's voice. It is right by your ear. It is trying very hard not to giggle.
wood: My name is Damson. I am six. I have got a new coat.
? Nobody moves.
- Thank you.
  * There is a rustle. It goes away from you, from tree to tree, out to the edge of the wood and further. Damson, it says. Damson. She has got a new coat.
- Fold the letter up, and leave it in the roots.
  * When you look back there is a leaf on it. It is a red one. It might have been the only one on the whole tree.
@set hl.2
@count heavydone
@else
@goto c2.heartlook
@end
=== c5.heavy4
@if q:heavy=0 !hl.3
* Dame Quillon takes the envelope in two fingers. There is nothing in the gauntlet, and it is shaking a little.
quillon: "The tall one with the loud boots." There is only one person who ever said that about my boots.
* She holds it up to her visor. Then she holds it out to you.
quillon: I have not got the eyes for it any more. Would you?
* "Dear Tall One. They will not let me past the ditch, so I am writing. I have planted you a tree. It is an early sort, because you are always late. It will have apples in four years. I will be under it. You do not have to bring anything. Bring the boots. Yours, Quince. (Third row, by the wall.)"
? It is very quiet under the hill.
- Did you ever go?
  quillon: I stood round that hill for nine years. We were told that nobody might leave. In the fourth autumn I thought, he will be waiting. And then there was smoke in the south, and they told us that there was no Applefold any more. I thought that he had thought that I did not CARE.
- He was waiting for you.
  quillon: Yes. He was, was he not? It is a strange thing to be so happy about, after a thousand years.
@if d:oneapple
* You tell her about the third row. There is an old frog there, and there is a stump, and there is a seed in the ground next to it.
quillon: By the wall? ...Then would you tell it that I am on my way? I am only a little late.
@else
quillon: Third row, by the wall. When you go by it next, would you walk loudly?
@end
@set hl.3
@count heavydone
@else
quillon: Yours, Quince. I say it to myself, on the long watches. It makes the draught quite warm.
@end
=== c5.heavy5
overdue: Well? Did they arrive? Were they in? What did they SAY?
? You tell him. It takes some time.
- They laughed, and they cried, and one of them was a tree.
  * He has shut his eyes, to hear it better.
- It was not too late.
  overdue: It never is, you know. That is the one thing that I have learnt in this job. It is only ever not there yet.
@take latemail
overdue: I have got something for you. It is the first one that we ever printed. There is a picture on it of three hands. The glue is still good. They made things properly, in those days. There were only the four of them, and they had all day.
@done heavy

=== c5.top1
* There is a striped pole. There is a chair that goes up and down. There is a bowl of mints, and there is a sign, FEWER AND LESS, GENTS AND OTHERS. There is nobody in the chair.
fewerb: Next, please!
* A little wind goes by.
fewerb: ...He was going to say "next".
? What do you say?
- How is business?
  fewerb: We have had nobody. Or we have had nothing. We were arguing about it.
- People are still a bit frightened of you.
  lessb: We thinned out their RAIN.
fewerb: We only want one. If there was one, then people would see that you come out again. With the same number of ears.
lessb: More or less.
fewerb: LESS! Not in front of the customers!
? What do you do?
- We will ask round.
  fewerb: Would you? We would do it for nothing. We would do it for...
  lessb: ...fun?
  fewerb: That is what I was going to say.
- I could sit down myself.
  * They look at your head. They walk round it. "We would not know where to begin," says Less, kindly.
@quest offthetop
=== c5.topwait
fewerb: No hurry. We are only sharpening the...
lessb: ...mints.
=== c5.shy1
? Ask Old Parch if he would like a haircut?
- Would you like a haircut?
  parch: From THEM? I have got nine hairs. I know every one. That one is called Desmond.
- They only take every second one.
  parch: Then who gets Desmond?
@set sh.1
@count shyheads
=== c5.shy2
? Ask Farthing if she would like a haircut?
- They do it for nothing.
  farthing: Then there is something wrong with it.
- You could have the first one. In history.
  farthing: I would want it in writing. And I would want the hair back, afterwards. It is mine.
@set sh.2
@count shyheads
=== c5.shy3
? Ask Tock if he would like a haircut?
- Would you like a haircut?
  tock: I have. Not got. Any hair.
- They also do polishing.
  tock: I shall. Think. About it. I shall. Let you know. In spring. ...There is. A gentleman. In the dead tree. North. Of the long dunes. He is quite. Bald. And he. Minds.
@set sh.3
@count shyheads
=== c5.baldy
baldy: Yes, I am bald. We are all bald. It is for eating with. Do go on. Have a good look.
=== c5.top3
* He is sitting in a dead tree with his shoulders up. He has pulled a bit of awning over his head, and tied it under his beak.
baldy: If you have come about the head, I have heard all of them. "Is it cold up there." "Mind, I can see my face in it."
? What do you say?
- There are two barbers in Tinderwell with no customers.
  baldy: Barbers. How very funny. Did you all think of that together?
- Would you like a little more on top?
  baldy: More? One goes to a barber for LESS.
* You explain. They are thinners. They take every second one away. And you think that nobody has ever asked them what they do with the ones that they have taken.
baldy: They KEEP them?
? You are nearly sure.
- In a drawer. Sorted.
  baldy: What... what colours have they got?
- They need you more than you need them.
  baldy: Nobody has ever needed me. They have only ever looked up, and walked a bit faster.
baldy: ...I would want somebody to come with me. I do not like mirrors.
@quest offthetop 2
=== c5.top4
@face fewerb s
* There are forty people standing on the other side of the street. They are all looking at something else, very hard. Mr. Plume sits down in the chair. It goes up. It goes down. He has got hold of your hand, and his claw is cold.
fewerb: And what can we do for you today, sir?
baldy: A little more on top. If it is not too much...
lessb: ...trouble? No, sir. It is no trouble at all.
* They have both got combs. For once, neither of them talks. One of them takes something out of a drawer, and the other one puts it on, and they step back, and tip their heads to the same side, and step forward again. It is like watching one person who has got four hands.
fewerb: There. Would sir care to...
* She waits. Less does not finish it. Less is holding up the mirror.
* He looks for a long time.
* It is sand-coloured, and it goes up, and over, and there is a wave in it. He puts up one claw, and does not quite touch it.
baldy: That is... I look like my MOTHER.
? You say it, because somebody has to.
- You look wonderful.
  baldy: I do. I DO, do I not?
- Mind the wind.
  lessb: Glue, sir. We thought of it. It is the same as they use for stamps.
* Somebody small comes across the street, with a bucket on their head. They take the bucket off. "Can you make mine go UP?"
* By noon there is a queue. It is a good one. It is nearly as good as the one for the well.
@done offthetop
=== c5.topafter
fewerb: We did eleven today. Nobody lost an...
lessb: ...umbrella.
fewerb: EAR! ...Although, no. That is also true.
=== c5.lesschat
lessb: We put back sixty trees, this morning. They were in the drawer as well. Do not tell Fewer that I told you. She wants to say it.
=== c5.baldyafter
baldy: I have been for a walk. In the STREET. Somebody said "good morning, sir". I said, "It is, is it not?" I have never been so rude and so happy.

=== c5.rare
@sound snap
* The thread goes, and it looks at you, and you look at it. And then there is only sand, and hot air, and a feeling on the back of your neck.
pip: I am going to put "none of us is sure". I am going to put it in capitals.
=== c5.phoenix
@sound snap
@heal
* The thread burns through, all by itself. The great bird stands there with its wings up. It looks very tired. It looks down at the nest.
@if with:brindle
brindle: How many times have they made you do it, dear?
@end
* It does not answer. It sits down. It tucks its head under. It goes out, all in one go, like a lamp when somebody has finished the chapter.
* There is a heap of ash. It is quite big, and quite grey.
* It sneezes.
=== c5.chick
phoenixchick: Peep.
? It is about as big as an egg, and as warm as a pocket.
- Hello, you.
  phoenixchick: PEEP.
- Stroke it with one finger.
  * It goes orange. It is a very good orange.
* It has already burnt three small holes in the nest, and it is extremely proud of them.

=== c5.denshut
* It is a dark hole in the hill. Something in there says "ROAR", and then, rather quickly, "ROAR, ROAR". You would like to have some sort of a light with you, if you were going to go in there. One that would not set fire to anybody's hair.

=== c5.tockrain
tockwell: I am. Going home. The quick way. Down. The hill. It is. Wet. ...Wheeee.
`);
