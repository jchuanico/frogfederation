/* Frog Knight, chapter 3: the words. How to read this: see tale.js. */
'use strict';
globalThis.FK.addScenes(String.raw`
=== c3.first
@chapter 3
@title A Crown of Creases
@if n:crownroad
@quest crownroad
@end
* The trees stop. After that there is only sky, and under it the land, laid out flat and gold, with long straight lines across it from one edge of the world to the other.
pip: It is ruled. Somebody has RULED it.
brindle: Those are creases. This was the first sheet the Folder ever opened out. They say it was folded once, to see, and then once more, to be sure.
snips: There is nowhere to hide. I have looked. There is one bush.
* Far off in the middle of all that gold there is something white, with blue roofs, and a flag on every one of them.
pip: Lilyhold.
? What do you do?
- Look at it for a moment.
  * Nobody says anything. Even Snips stands still. It is smaller than you had thought, from here. You could cover it with your thumb. You find that you do not want to.
- Check the letter.
  * It is still there. For Queen Lilavere of Lilyhold. By hand. One corner has gone soft from being checked.
* And under the wind, a very long way away, somebody is hitting a drum. One. Two. Then a rest, as if it was listening.
brindle: That is not for dancing.

=== c3.mapstone
* An old stone where two creases cross. Somebody has cut a line of writing into it, and a great many people have touched it since.
* IT WAS A CLEAN SHEET, it says. AND THEN IT WAS A PLACE.
pip: That is not very long, for a stone.
brindle: No. They must have been pleased with it.

=== c3.check1
* Two of them stand across the road, very straight, with a table. On the table there is a stamp, a cup of tea, and a list.
officer: Good morning. Papers.
? What do you say?
- We are all paper.
  officer: That is what they all say. It goes in the column for jokes. You are the ninth today.
- Whose road is it?
  officer: It is nobody's at the moment. We are looking after it.
- Good morning.
  officer: That is nice. Nobody says that. It will not make any difference, but it is nice.
* He looks at the brooch on your chest. Then he looks at Snips. He puts down the cup.
officer: One squire. One tinkerer. One sister. One... Oh dear. It says here that you are to be folded up and sent on.
snips: Does it say please?
officer: It does, actually. The General is very particular.

=== c3.check2
* The table has fallen over. The stamp rolls down the road for a while, stamping it.
* The list is a long one. It is names, all of it, in a neat round hand. Everybody who lives on the plains. Beside each one there is a small box, and about half of the boxes have been ticked.
pip: What is it when it is ticked?
* You find Barley, farmer. Not ticked. Under it: Has a mill. Ask nicely.
brindle: I do not think it is a guest list.

=== c3.eastshut
* The road goes on to the east until it is a thread, and at the end of the thread there is a line that is too blue to be sky.
* Across it stand forty lancers, in two rows, with their backs to the sea. A notice says: CLOSED. SO SORRY.
snips: Not today. I can be sneaky, but I can not be sneaky for four.

=== c3.barrowshut
* A low door in the side of a low hill. There is no handle, and no keyhole, and it is colder here than it ought to be.
* Over it, in letters that you have to feel with your fingers: NOT YET.

=== c3.campshut
* The road goes down into smoke. There are fires, hundreds of them, and tents in lines, and a wall made out of what used to be a wood.
@if q:siege
* Three drums are talking to each other over your head. As long as they do, everybody down there is awake.
pip: Drums first. Then that. Then a long sit down.
@else
snips: That is a lot of tents. I used to live in one of those. They are all exactly the same distance apart. You can not get lost, and you can not find anything.
@end

=== c3.gateshut
* The gate of Lilyhold is as tall as a tree and it is shut. A stout frog in a very clean breastplate is standing in front of it, with a list.

=== c3.hasp1
@face hasp me
hasp: Halt. Name.
? What do you tell the captain?
- {me}, of Reedwick.
  hasp: {me}. Reedwick. R, r, r...
- I have a letter for the Queen.
  hasp: Everybody has a letter for the Queen. Name.
hasp: You are not on the list.
pip: But we were INVITED!
hasp: You are not on it either.
* You give him the Queen's letter. He reads it all the way to the end, and at the bit about the ball his face does something brief and unhappy.
? What is the list?
- The people who may come in?
  hasp: The people who may NOT come in. You are not on it. In you go.
- Are we in trouble?
  hasp: If you were in trouble, you would be on the list. In you go.
pip: You could have said that FIRST.
hasp: I could. I have been on this gate for nineteen years, and I have got one joke.
* He looks at Snips. It is a long look.
hasp: Scissors are on the list. All scissors. It is underlined.
? Snips has gone very small.
- They are with me.
  hasp: So I see.
- Then I am not coming in either.
  hasp: Do not be silly, squire. Your feet are wet.
* He takes the pencil from behind his ear. He licks it. He crosses something out, and then he writes something above it, and it takes him some time.
snips: What does it say?
hasp: It says "nearly all scissors".
@set lilygate
hasp: Straight up the main street. Do not touch the bridge in the middle. And if there is a pony in your way, just wait. He is not waiting for you, but he will move in the end.

=== c3.hasp2
hasp: Straight up the main street. You can not miss the palace. It is the one with the queen in it.
hasp: There are lancers on the west road, three drums out in the wheat, and a horse with nobody on it that goes past every night at two. Otherwise all quiet.

=== c3.haspknight
hasp: Sir {me}. Or is it Dame? Or something else? I have three columns for it now.
* He salutes. It is a very good one, and he is not joking this time.
hasp: The last knight that I let through this gate was Sir Oswin. He said "good evening, Hasp". I have been meaning to answer.

=== c3.haspsiege
hasp: They came in the night and they were quiet about it. I will give them that. There was mist, and then there was a camp.
hasp: Three drums. While they are going, nobody out there sleeps, and nobody in here does. I would start with those, if I was you, and I am very glad that I am not.

=== c3.haspcut
hasp: The Queen's orders. Everybody over to the west side of the canal by nightfall. There is a party, she says. Bring a blanket.
hasp: I have been to a great many parties. Nobody ever told me to bring the baby and the good chairs.

=== c3.hasplast
* The list is still in his hand. He has turned it over, and he is writing on the back.
hasp: Everybody is on it. I have been round twice. Four thousand, two hundred and eleven. Not one missing. She got every single one of them over that canal.
* He looks at the last line for a long time.
hasp: Four thousand, two hundred and TEN.

=== c3.lilyhold
* Inside the gate the noise hits you like a warm towel. Bread, hammers, bells, geese, somebody selling lemons, and somebody else selling the same lemons cheaper.
pip(happy): Four storeys! That house has got FOUR STOREYS! There are people living on top of people who are living on top of people!
snips: Everybody is looking at my feet.
* They are. A woman takes her little boy by the shoulder and turns him round to look at a wall.
? What do you do?
- Walk on Snips' other side.
  * You move over. So does Pip, on the other side, without being asked. It is hard to stare at somebody when there is a frog in the way.
- Look right back.
  * You look back at them, one after another, pleasantly, for as long as it takes. It does not take very long.
brindle: They have been told that scissors are coming to cut them in half. I expect that they will turn out to be right. It will just not be this one.
* Down the middle of the city runs a canal, straight as a rule, with lilies on it. There are three bridges. The one in the middle has a rope across it and grass growing out of it.

=== c3.midbridge
* A rope, and a board. THE MIDDLE BRIDGE. CLOSED FOR REPAIR. BY ORDER OF QUEEN NINEFOLD.
brindle: Ninefold has been dead for a thousand years.
pip: That is a long repair.
* There is nothing wrong with it that you can see. It is only that the canal is very straight just here, and very deep, and if you stand still you can feel a kind of draught from below. As if the city was open at the bottom.
@if q:siege
snips: I do not like this bit. It is where I would do it. If I was them.
@end

=== c3.canal
* The canal runs right through the middle of Lilyhold from one wall to the other, and it does not bend once. Water never does that by itself.
* You drop a crumb in. It does not float off to the left or to the right. It goes down.

=== c3.statue
* A very old statue in a very new square. A tall figure, sitting down, with a sheet of paper in its lap. The hands are finished down to the last fingernail. Nobody has done the face.
* THE FOLDER, it says. WE FORGET.
snips: What is that by the foot?
* There was something else here once, low down, beside the Folder's foot. Two small round holes, where it was fixed on. It has been gone for so long that the grass has grown there.

=== c3.guard1
gateguard: Welcome to Lilyhold. Mind the pony. Mind the canal. Mind your purse. Mind out in general.
=== c3.guardsiege
gateguard: You can see their fires from the wall. My sergeant said to count them, so that I would not be frightened. I got to six hundred. I do not think that my sergeant has thought it through.
=== c3.guardcut
cityguard: I had the east wall. Four years. I knew all the stones.
cityguard: I keep going to go to it.
=== c3.guard2
palaceguard: The palace is open. She will not have it shut. She says that a palace with a shut door is only a big house with something to hide.
=== c3.guardknight
palaceguard: Knight coming through! ...Sorry. I have never had one to shout about. Was that too loud?
=== c3.pg1
pg1: We are not allowed to talk on duty.
pg2: We are allowed to say that we are not allowed.
=== c3.pg2
pg2: We used to be a wine cellar guard. Then there was the thing with the Lily Guards, and somebody had to stand here.
pg1: We are not allowed to say that.
=== c3.aspen1
auntaspen: Eleven children, third floor, and not one of them will put their shoes on. You would not like one, would you? You could have one with shoes.
=== c3.aspen2
auntaspen: BOOM. BOOM. BOOM. I have stopped being frightened, dear. I am now just very, very cross.
=== c3.aspen3
auntaspen: She came round herself, you know. The Queen. Up three flights of stairs. She said, there is a party on the west side, bring all of them, bring the blankets. She carried two of mine down on her own hip.
auntaspen: I said to her, is it a nice party? And she said, it is going to be much too crowded.

=== c3.palace
* The throne room of Lilyhold is as high as a wood, and there are forty people in it, and all of them have stopped talking.
* An extremely thin frog in extremely flat pleats comes down the carpet towards you as if it had been ironed for him.
pleat: The... squire. Of... I am told that it is "Reedwick". With... friends.
* He looks at the floor behind you. There are footprints on it, all the way back to the door. Two of the sets are yours.

=== c3.pleat0
pleat: One bows, one takes three steps, one bows again, and one waits to be noticed. One does not wave.
* Pip has been waving.

=== c3.queen1
@cam lilavere
* There is nobody on the throne. A young frog is sitting on the step below it with her shoes off, doing sums on the back of a very important scroll.
lilavere: The throne is for being looked at. The step is for thinking. You have got mud on you! Good. Everybody who comes in here has wiped it off, and then I have to guess where they have been.
lilavere: Thank you, everybody. Lord Pleat, would you take them all to see the... the new curtains?
pleat: There are no new curtains, Majesty.
lilavere: Then it will take them a while to find them.
* Forty people go out backwards. It is quite a long door. When it is shut she looks smaller, and more like somebody.
lilavere: You are the one who has been breaking the Emperor's things. And you have got a letter that is not from you.
? Give it to her.
- By hand. He said it had to be by hand.
  lilavere: Yes. He would.
- I am sorry that it took so long.
  lilavere: You came by way of a marsh, a mill, a chapel and a forest with a dragon on top of it. The ordinary post would have lost it at the marsh.
@take oldletter 1
@sound page
* She does not open it at once. She holds it to her nose. Lamp oil and peppermint. Then she breaks the seal, very carefully, so that it stays in one piece.
@song none
croakvoice: Your Majesty. You will not remember me. I was the frog outside the door.
croakvoice: I write to say that there was something to be afraid of. For eleven years. I ought to have told you. I always thought, one more day. It is easy to say one more day. I said it four thousand times.
croakvoice: The squire who brings you this stands up straight when nobody is looking. That is the whole of the examination. The rest is polish. O. Croakley.
croakvoice: P.S. Thank you for the drawings.
@wait 0.8
* She folds it up again, along his folds.
lilavere: He thinks that I did not know.
lilavere: There was a gap under that door. Two fingers high. I was six. I used to lie on the floor at night, and I could see two boots. And when it was bad out there, the boots moved a little closer together.
lilavere(sad): So I drew him pictures, and I pushed them through. Ducks, mostly. I wanted him to think that I was all right in there. Nobody who is frightened draws ducks.
? He told us you never once knew that there was anything to be afraid of.
- He was so proud of it.
  lilavere: I know. I could hear him being proud. That is why I never said.
- He was guarding you.
  lilavere: And I was guarding him. For eleven years. And neither of us ever mentioned it.
* Pip blows their nose. It echoes.
lilavere: Where is he?
? Tell her.
- He is a Flat. He stood between.
  * She nods. She does not look surprised. She looks like somebody who has been carrying a tray for a long time, and has just been told how much further.
- He is by the fire, in Reedwick. They sing to him.
  lilavere: Then he is warm. Good. Are they in tune?
  pip: No. He would hate it.
  lilavere(happy): Good.
@song lilyhold
brindle: Majesty. We were told that you have the old books here. If there is a way to unfold a Flat...
lilavere: Under the throne. Nine hundred years of paper. I sent three clerks down to look on Tuesday. I have sent down some sandwiches since. I will open it for you, all of it. You have my word.
lilavere: But I have got a General coming to dinner first. He wrote to ask. He is so very polite. It is the worst thing about him.
pip: You INVITED him?
lilavere: Under the old law, if he comes to a ball he can not attack until it is over. It is a very slow way to win a war, but I have only got the one. And under the old law there has to be a knight beside the throne.
* She looks at the place beside the throne. There is a worn spot on the marble. It is the size of two boots, a little closer together than you would expect.
lilavere: There used to be forty. Now I have got none. And I have read the rule four times, and it is quite clear, and it is in my own great-great-grandmother's handwriting, so I can not even be cross with it.
lilavere: Nobody is made a knight without a vigil. One night, with the first forty. They are under the Low Hill, west of here. They have been very quiet for six hundred years. Until last week.
? Will you do it?
- Yes.
  lilavere: You did not ask what happened last week.
- What happened last week?
  lilavere: They got up.
@set barrowopen
@give doordrawings
lilavere: And take these. They came back with his things. He kept every one. Somebody ought to have them who knows what they are.
@cam me
@done crownroad
@quest vigil

=== c3.queenwait1
lilavere: The Low Hill. West, past the first crease, and then right at the sign. Take a candle, and something to eat. The rule says nothing about not eating.
=== c3.queenwait2
lilavere: Madame Godet, in the south-west, the pink house. Tell her that I said pockets. Then the east wing, that way, through the door with the noise behind it.
lilavere: I am sorry about the ball.
=== c3.queenwait3
lilavere: Down the little stair, there, on the left. If you find three clerks, tell them that they can go home. If you find a very large seal, be firm.
=== c3.queenwait4
lilavere: Three drums. Then the camp. Then come back. Please note that I put that one in.
* She has stopped sitting on the step. She stands at the window, on the worn spot, with her feet a little closer together than you would expect.
=== c3.queenwait5
@if cutdone
lilavere: Go back! The dragon! I will be quite all right here. I have got pie.
@else
lilavere: Go on. He will be on the bridge. He has never been late in his life.
lilavere: Do not look at me like that. I am quite all right. Look. I have drawn a duck.
@end

=== c3.thronelook
* Close up, the throne is mostly scratches. On one arm somebody has cut a very small L with a fork.
=== c3.doorlook
* A small door, painted blue. There is a gap underneath it, two fingers high. On this side the floor is worn down in two places. On the other side, when you lie down and look, it is worn down in one, long and narrow, the length of a child.
=== c3.pleatchat
pleat: One does what one can. The napkins are done. The swans are done. The other napkins are being done in the shape of the first napkins, in case of accidents.
=== c3.pleatsiege
pleat: They have cut down the avenue. Two hundred limes. I planted eleven of them myself. One would not have thought that one could mind so much about a lime.
=== c3.ballshut
@if cutdone
* The door to the east wing. There is light under it, very white, and no draught at all. Somebody has put a chair in front of it.
@else
* Behind this door eighty people are arguing about flowers. It is not time yet.
@end
=== c3.archshut
* A little stair, going down. There is a chain across it with a brass plate. THE BOOKS. BY ORDER. From far below comes a sound like somebody stamping their foot, over and over, on paper.

=== c3.barrow1
* It is dry down here, and cold, and very tidy. Stone frogs stand on both sides of the way in with their hands on their swords.
* The dust on the floor has been swept into two paths. One goes in. One goes out.
pip: Something has been WALKING here.
brindle: Knights. They were told to rest. I should think that they were quite good at it, once.
snips: Red thread. Look. It goes all the way in.

=== c3.rollcall
* A tall stone by the door, with writing on it, very plain.
* FOUR WENT FIRST, AND THIS IS HOW THEY WENT. THE HERON HELD THE FORD. THE HARE RAN TO SAY SO. THE HOUND WOULD NOT LEAVE THE HARE. AND THE LILY SHUT THE GATE BEHIND THEM.
* BOW TO THEM IN THAT ORDER AND THEY WILL LET YOU BY.

=== c3.tomb1
@if bar.a
* You bow to the Heron again. It costs nothing.
@else
* A stone lid, and on it a stone frog, asleep, with a heron on the shield. You bow.
@sound turn
@unset bow.2
@unset bow.3
@set bow.1
* Something in the floor goes click, a long way down, like a very old lock being polite.
@end

=== c3.tomb2
@if bar.a
* You bow to the Hound. He would not leave the Hare. That was the whole of it.
@else
* On this shield there is a hound, lying down, with its chin on its feet. You bow.
@if bow.2
@sound turn
@set bow.3
* Click, says the floor.
@else
@sound back
@unset bow.1
@unset bow.2
* Nothing. Or rather, less than nothing. Something that had been listening stops.
pip: Wrong order. He would not leave the hare, so there has to BE a hare.
@end
@end

=== c3.tomb3
@if bar.a
* You bow to the Lily. Somebody has to shut the gate.
@else
* On this shield there is a lily, and the stone hands are folded over a stone key. You bow.
@if bow.3
@sound open
@set bar.a
* Click. And then, one after another, all the locks there are. At the north end of the hall the bars go up into the roof without a sound.
* You have a feeling that four people have moved over a little to let you through.
@else
@sound back
@unset bow.1
@unset bow.2
@unset bow.3
* The stone key does not move. The Lily came last. She shut the gate behind them, when they had all gone.
@end
@end

=== c3.tomb4
@if bar.a
* You bow to the Hare. This one has worn shoes, even in stone.
@else
* On this shield a hare is running flat out, with a message in its mouth. You bow.
@if bow.1
@sound turn
@set bow.2
* Click, says the floor, a little nearer.
@else
@sound back
@unset bow.2
@unset bow.3
* Nothing. The Hare ran to say what the Heron did. It can not very well have gone first.
@end
@end

=== c3.shieldwords
* Three hollows in the floor, and three stone shields on their feet, a long way from where they ought to be. Over the bars it says: HOLD THE LINE. THERE IS NO SUCH THING AS NEARLY.

=== c3.quillon1
@face quillon me
@cam quillon
* At the end of the hall somebody is standing in front of an empty stone. She is as tall as the door. Her armour is as thin as a leaf, and you can see the candles through it, and round her neck there is a red thread.
quillon: Who comes here.
* It is not a question any more. She has said it too many times.
? What do you say?
- A squire. I have come for the vigil.
  quillon: There is no vigil. There is a line. You are on the wrong side of it.
- A friend.
  quillon: There are no friends. There is a line. You are on the wrong side of it.
- Who comes THERE?
  * For a moment something in the helmet turns, as if it had heard a voice in another room.
quillon: I was told to stay. I was told to stay. I was told...
brindle: It has got her by her own promise. Oh, that is low. That is a low, mean trick.

=== c3.quillon2
@sound snap
@cam quillonfree
* The thread falls down inside the armour, and you hear it land.
* She stands very still. Then she lowers the sword until the point rests on the stone, and leans on it, the way that somebody leans on a gate at the end of the day.
quillon: How long was that?
? How long was it?
- A week.
  quillon: And before?
  * Nobody knows how to say it. In the end it is Pip who does.
  pip: Six hundred years, miss.
- Six hundred years and a week.
  quillon: Ah. The week was longer.
quillon: Is there still a door?
? Is there still a door?
- Yes. And somebody stood at it.
  quillon: Then we did not do so badly.
- There is still a door. There is nobody at it.
  quillon: That is why you have come. Yes. I see it.
quillon: I am Quillon. I was the first. There were forty of us, and the first thing that we ever did was to stand round a hill in a ring while they wrapped it up. We had our orders. Face outward. Do not look round.
brindle: Which hill?
quillon: You are a sister. You know which hill. I will tell you something that I have never told anybody, sister, because nobody has asked. We faced outward for nine years, and we never looked round. And behind us, all that time, it was breathing.
* Brindle does not say anything at all.
quillon: Well. You have come for a night. The stone is there. Kneel, or sit, or stand on your head. It does not mind. Only stay.
@cam me

=== c3.quillonwait
quillon: The stone. The one with nothing on it. It is waiting to hear what you are for.

=== c3.vigil
@if vigilkept
* Your stone. It is still a little warm on one side.
@else
* A flat stone, worn smooth by knees. Forty names go round the edge, and then a gap. You put your candle down in the gap.
@fade black
@song none
@bring pip 11 8 e pip
@pose pip down
@bring brindle 18 8 w brindle
@bring snips 11 10 e snips
@place me 14 6 n
@fade in
* The first hour is easy. There are four of you.
pip: I am going to stay awake as well. The whole night. I am not even tir
* Pip is asleep.
* The second hour is longer. Brindle has not said a word since the hill. She looks into the candle as if it owed her something.
brindle: It was in the wrapping songs. "Hush, and nine times hush." I have sung that every spring since I was six. I thought that it was to help us count.
@pose brindle down
* In the third hour Snips comes and sits next to you, so quietly that you only notice when they lean.
snips: What do you do, if you are a knight? When nothing is happening?
? What do you say?
- This.
  snips: Oh. I am quite good at this.
- I will tell you when I find out.
  snips: All right. I will wait here until you know.
@pose snips down
@wait 0.8
* And then there is nobody awake in the whole hill but you, and a candle, and somebody very old who has turned her back, to be polite.
* You think about a hall in Reedwick, and a tall shape by the fire. You think: he did this. Before he was old, before he was anybody. He knelt here with a candle and he was afraid that the hat would not fit.
* And the stone, or the dark, or you, asks what it always asks.
? What do you stand between?
- Between the people I love and anything that wants them.
  @set vow.friends
  * You say it out loud. It sounds very small. The candle stops flickering, and burns straight up.
- Between whoever is on the inside of the door, and whatever is on the outside.
  @set vow.door
  * You say it out loud. It sounds very small. The candle stops flickering, and burns straight up.
- I do not know yet. But I will not move.
  @set vow.still
  * You say it out loud. It sounds very small. It is also quite true, and the candle stops flickering, and burns straight up.
* In the fourth hour your eyes shut.
? What do you do?
- Stand up.
  * You stand. You stand the way he taught you, with your weight on both feet, and nobody sees it. That is the whole of the examination.
- Pinch yourself, and think of frying pans.
  * You think of every frying pan that you have ever met. It is surprisingly many. The candle burns down past the frying pans.
@fade white
@wait 0.6
@fade in
@song lilyhold
* And then there is a line of grey under the door at the far end, and a bird.
quillon: What happened?
? What happened?
- Nothing.
  quillon: No.
- I kept waiting for something to come.
  quillon: And nothing did.
* She turns round. You can hardly see her. She is mostly morning.
quillon: That is what it is like, when it works. Nobody will ever thank you for it, because nobody will ever know. Remember that. It is the best thing we ever did, and it looks exactly like nothing.
quillon: Who comes here?
* It is a question this time.
? Who comes here?
- A knight.
  quillon: Pass, friend.
- I do. We do.
  quillon: Pass, friends.
@set vigilkept
@end

=== c3.quillonchat
quillon: Some of them are still walking, down in the first hall. They were always the ones who stayed on after the bell. Be gentle. You have to be quite firm to be gentle with a knight.
@if d:crown
quillon: I felt it, last night. The big one. All forty of us sat up. I have told the others to lie down again. I have told them that somebody is standing there.
@end

=== c3.queen2
@cam lilavere
@bring pip 14 9 n pip
@bring brindle 18 9 n brindle
@bring snips 15 10 n snips
@place me 16 8 n
lilavere: You have got straw in your hair and you have not slept. It must have gone well.
lilavere: Lord Pleat. The sword, please.
* The great sword of Lilyhold is brought in by six people. It is as long as a boat. The Queen takes hold of the handle, and the handle goes up, and the rest of it does not.
lilavere: Nobody ever tells you this part.
snips: I can hold the middle. I am good with blades.
pip: I have got the end!
* And so it is done with three people holding the sword, and one of them is a pair of scissors, and afterwards nobody can find the rule against it.
lilavere: Kneel. No, the other knee. I have only ever done this on cushions.
@if vow.door
lilavere: Dame Quillon sends word that you stand between the inside of a door and the outside. It is a good place. There is always a draught.
@else
@if vow.friends
lilavere: Dame Quillon sends word that you stand between your friends and whatever wants them. There is quite a queue at the moment.
@else
lilavere: Dame Quillon sends word that you do not know yet, and that you will not move. She says that it is the best answer in two hundred years.
@end
@end
* The sword comes down on one shoulder, and wobbles, and goes over your head to the other.
@sound bell
lilavere: Then get up, {me} of Reedwick. That is what it means, you know. It is the only word in it that matters. Get up.
@title Frog Knight
@set knighted
@sound quest
* You stand up. You are exactly the same height as you were before. It is the oddest thing.
pip(happy): SIR {me}! DAME {me}! WHATEVER you want! You are a KNIGHT!
brindle: He would say "adequate". And then he would go and stand behind a curtain for a while.
lilavere: And the rest of you. Pip of Reedwick, Tinker Royal, which has no money in it. Sister Brindle, you have got a title already. And...
* She stops in front of Snips. All round the hall people hold their breath.
lilavere: What do I call you?
snips: Snips. It is what I am. I am a pair, so it is "they".
lilavere: Then arise, Snips.
snips: I was not down.
lilavere: No. I do not suppose that you were.
* She gives them a button from her own sleeve. It has a lily on it. Snips looks at it for so long that everybody has to look somewhere else.
@cam me
lilavere: Good! That is the nice part done. Now. The ball. It is tonight. He is bringing guests, and I have a guest list, and there are three more people on it than I invited, and nobody can tell me which three.
lilavere: Spies. I do not even know what they are after. There is nothing here but me and nine hundred years of paper.
lilavere: Find them before the last dance. And have something made that you can run in. Madame Godet, the pink house. Say that I said pockets.
@set ballopen
@set ballnight
@done vigil
@quest ball

=== c3.godet1
godet: No, no, no, no. Who has dressed you? A hedge? Stand there. Arms out. Miss Bodkin! Pins!
* A small, neat, quiet person comes out of the back room with her mouth full of pins. She does not look up. She has them in a perfectly straight row.
godet: Miss Bodkin is new. She came on Monday. Such fingers! She has done forty hems, and I have not found the stitches in one of them.
bodkin: Hold still, please.
? Stand still?
- Arms out. Hold still.
  * It takes a minute and a half. You do not feel one single pin. It is a little like being measured for something else.
- The Queen said pockets.
  godet: POCKETS! In a ball coat! The Queen will ruin me! ...How many?
  bodkin: She always asks for pockets. She likes to keep a biscuit in them.
godet: There. You can dance in it, you can run in it, and if you have to jump out of a window it will look as though you meant to.
@gear ballcoat 0
pip: Mine has got ELEVEN pockets. I am never taking it off.
* When you look round to say thank you, Miss Bodkin has gone into the back again. The pins are on the table, in their row. One is missing.
@set metbodkin
@quest ball 1

=== c3.godetchat
godet: You wear it like a coat of arms. It is a coat of ARMS, darling. It goes on the arms.
@if beat.bodkin
godet: Miss BODKIN! In my own shop! With my own pins! ...They were such good hems. I have not had the heart to undo them.
@end
=== c3.godetsiege
godet: I am making bandages. I have never in my life made anything so plain. I have put a very small flower in the corner. Nobody will see it. It is just so that I can go on.
=== c3.godetcut
godet: She gave me back the coat. The one with the pockets. She said that somebody would be cold. There was still half a biscuit in it.
godet: I have not mended the lining. It is not going to be the same length for anybody else.
=== c3.mirror
* You, in a mirror. You, with a brooch on. You try the face that knights have on tombs. Behind you Pip is trying it too, and Snips has got both hands over their mouth.

`);
globalThis.FK.addScenes(String.raw`
=== c3.ball1
@sound bell
* Eighty people, four hundred candles, and a band that has been told to play as if nothing was wrong. Everybody has a mask on a stick. It is the fashion. It is also extremely unhelpful.
pip: I have never been anywhere with this many spoons.
snips: I have counted the doors. Two. I have counted the windows. Nine. I am ready to have a nice time.
brindle: Smile, dear. No. Less.

=== c3.ball2
@cam pinkball
* The band stops, one instrument at a time. By the far wall stands a tall, narrow person in a coat with the neatest hem you have ever seen. He is holding a small white flag. Everything about him has a zigzag edge.
@cam queenball
lilavere: General Pinking. You found us.
pinking: You were very well marked, Majesty. I must say what a pleasure it is. I have seldom seen such napkins.
* From somewhere behind a pillar comes the sound of Lord Pleat being unwillingly touched.
pinking: I would so much rather not spoil the evening. May I say it now, and then we can all have some supper?
lilavere: Please.
pinking: His Majesty would like half of your city. He has no wish to be greedy. And I have persuaded him that you should be allowed to choose which half. I think that is generous. I did have to ask twice.
* You could hear a candle think.
lilavere: What happens to the people in the half that I choose?
pinking: We would give notice.
lilavere: No.
pinking: No to which half?
lilavere: Just no, General. It is a whole sentence. My great-great-grandmother used it all the time.
pinking: Ah. Well, one had to ask. Then we shall wait until the wheat is cut. It would be a pity to walk on it. Is that a salmon?
@cam me
* The band finds its place again. The Queen goes past you with her smile held up like a tray.
lilavere: Three guests too many. Ask people about each other. It is the only thing that anybody here really likes to talk about.

=== c3.ballqueen
@if q:ball=3
lilavere: She has got my map! Never mind the candles! Mind the PINS!
@else
lilavere: You are doing very well. You have only trodden on one duke.
lilavere: Ask them about each other. When somebody sounds wrong, tell them why. If you are mistaken, say that you are from Reedwick. They will forgive you anything.
@end

=== c3.pinkball
pinking: Good evening. You will be the squire. Knight, I should say! My congratulations. It is a most uncomfortable honour, I believe.
? What do you say to him?
- You are going to cut this city in half.
  pinking: I hope to do it very neatly. People are always afraid that it will be done badly. It is the fraying that hurts. I have made it my life's work that nothing should fray.
- Why do you do it?
  pinking: One is asked to. Do you know, in thirty years nobody has ever put it to me quite like that. I shall have to think about it on the way home.
- Try the salmon.
  pinking: You are very kind. I shall miss this, you know. I do mean that.

=== c3.guest1
@set ask.1
guestheron: Do you see him, over there, by the pillar? The Baron of Oats. His poor grandfather was RUINED by an oat. Nobody in that family has touched one since. If you so much as say "porridge", the Baron has to lie down.
? What is he doing now?
- He is eating something.
  guestheron: So he is. How brave. I wonder what it is.
- I will go and say porridge.
  guestheron: Oh, you ARE from the country. How lovely.
=== c3.guest1b
guestheron: What a night! I have not been so frightened since my sister's wedding.

=== c3.guest3
@set ask.3
guesttwin: Have you heard the Poet Royal? He did us a poem. By the punch.
guesttwin: It rhymed.
guesttwin: It has never rhymed before. He told Mother that a rhyme is what a word does when it has no friends.
guesttwin: It went, "I like the ball. I like it all. How thick is that wall?"
guesttwin: We thought that the ending was a little sudden.
=== c3.guest3b
guesttwin: We are going to tell everybody that we knew all along.
guesttwin: We are?
guesttwin: We are.

=== c3.guest5
@set ask.5
guestduke: Dashed odd waiter. I put my glass down on his tray, a bit crooked, you know, as one does. He straightened it. I moved it. He straightened it AGAIN.
guestduke: I had a look at that tray. Eleven glasses, and you could have ruled a line through any of them. Never seen a waiter that could do that. Never seen one that wanted to.
=== c3.guest5b
guestduke: Knew a fellow once who was a hatstand for a whole evening. No spy, just shy. Splendid chap.

=== c3.guest6
@set ask.6
guestaunt: Come here. Closer. I will tell you who it is. It is PLEAT.
? Lord Pleat?
- What makes you think so?
  guestaunt: He irons his newspaper. He irons his LETTERS. I once saw him iron a lettuce. If that is not a pair of scissors in a long coat, then I am a teapot.
- I do not think so.
  guestaunt: That is just what they would want you to think. And then who would they have got to iron the lettuce?
=== c3.guest6b
guestaunt: I still say that it is Pleat.

=== c3.ballpleat
pleat: Kindly do not lean on the swans.
? Lord Pleat...
- Are you a spy?
  * He goes white, and then pink, and then he takes out a handkerchief, already folded, and unfolds it, and does not use it, and folds it again.
  pleat: I have ironed this palace flat for thirty-one years. I was here when she was born. I have been called a great many things. I should like you to know that THAT one hurt.
  pleat: ...I shall go and count the spoons. In case it was one of them.
- Your swans are very good.
  pleat: They are. Nobody ever says so. Thank you. Now do go away.

=== c3.guest2
* The Baron of Oats is a wide person behind a narrow mask. He is standing with his back against a pillar, and he is eating.
guestbaron: Ha ha. Yes. What a ball. I am a baron.
? What do you say?
- [ask.1] That is an oat cake.
  guestbaron: Yes. Very good. I have had nine.
  * There is a silence. He looks at the oat cake. Something behind the mask goes "tick".
  guestbaron: Is it the oats?
  pip: It is the oats.
  @sound snap
  @set accuse.1
  @battle spy1
- You are a spy!
  guestbaron: I am a baron. It says so on the card. Look. "A baron."
  pip: We need something better than that.
- Nice ball.
  guestbaron: It is round. No. It is a dance. Yes.
=== c3.guest2b
guestbaron: Ha ha. I am a baron.

=== c3.spy1
* Under the coat there are two of them, one on the other's shoulders. That explains the way he walked.
@set spy.1
@count spies
snips: The bottom one says sorry. He says that nobody told them about the oats.
* The real Baron of Oats turns out to be at home in bed, with a cold. He has sent a very nice note. Nobody had opened it.
@if c:spies>2
@goto c3.lastdance
@end

=== c3.guest4
* The Poet Royal has one hand on his heart and one eye on the window catch.
guestpoet: Good evening, sir. Good evening, ma'am. How very nice. How... here I am.
? What do you say?
- [ask.3] The Poet Royal never rhymes.
  guestpoet: He does at times.
  * He hears himself say it. You can see him hear it.
  guestpoet: It is these... crimes.
  brindle: Oh, stop it, dear. You will hurt yourself.
  @sound snap
  @set accuse.2
  @battle spy2
- You are a spy!
  guestpoet: I? Oh, my. I would rather die. ...Good bye?
  pip: He IS odd. But is that not just what poets are?
- Say us a poem.
  guestpoet: The moon is high. So is the ceiling. I have a very pleasant feeling. What is that key for?
=== c3.guest4b
guestpoet: How do you do. I like your shoe.

=== c3.spy2
* Three masks on the floor. In the pocket of the biggest is a drawing of all the windows, with their catches.
@set spy.2
@count spies
* There is a thumping from the coat cupboard. Inside, under forty coats, is the Poet Royal. He has been there since six o'clock. He has written eleven verses about it on the lining of a cape.
guesttwin: Does it rhyme?
* It does not. Everybody is so relieved that they clap.
@if c:spies>2
@goto c3.lastdance
@end

=== c3.guest7
* A waiter, with a tray. There is something wonderful about that tray. It is like looking down a very straight road.
guestcook: Drink. Drink. Drink. Drink.
? What do you say?
- [ask.5] May I? And you move one glass a little to the left.
  * His hand comes out. He stops it. The hand shakes. A drop runs down his forehead. All along the tray the glasses begin to ring, very softly.
  guestcook: Please put it back.
  * You move it a little more to the left.
  guestcook: PLEASE!
  @sound snap
  @set accuse.3
  @battle spy3
- You are a spy!
  guestcook: I am a waiter. I wait. I am waiting now.
- Thank you. Take one.
  * It is a very nice drink. The gap that it has left in the row seems to be bothering him.
=== c3.guest7b
guestcook: Drink. Drink.

=== c3.spy3
* The tray comes down last. Not one glass breaks. He caught every one of them. He is lying on the floor with eleven glasses standing on him, and he looks quite peaceful.
@set spy.3
@count spies
* Down his sleeve there is a list. It is what each guest had to drink, and beside the Queen's name: "Biscuit. Left pocket."
@if c:spies>2
@goto c3.lastdance
@end

=== c3.lastdance
@heal
@cam queenball
* That was three. The great clock says two minutes to twelve. The Queen comes across the whole length of the floor, and it goes quiet as she comes, and she stops in front of you.
lilavere: The last dance belongs to the knight. It is the law. I looked it up twice, because I hoped that it was not.
? You have never danced in your life.
- Nor have I, in armour.
  lilavere: It is only walking, with somebody else's feet in the way.
- I might tread on you.
  lilavere: People have been stepping round me for nineteen years. Please do.
@cam me
@song balltune
@tune dance 2314
@if tune.dance.win
* One, two, three. You do not know how you know it. One, two, three. Then you do. Somebody used to hum it, while he polished.
lilavere: He hummed. Every evening, at the end of the watch. I used to dance to it, in there, in my socks.
* So this is the other half of it. You go round once more, in the big bright room, and it is the first time that those two have danced together.
@else
* You tread on the Queen of Lilyhold four times. By the end she is laughing so much that she has to hold on to your sleeve.
lilavere: He used to hum this. Every evening. You have got it a little bit wrong in exactly the same place!
@end
lilavere: If anything should happen to me...
lilavere: No. That is how people talk in plays. Never mind.
@song none
@sound cut
* And all the candles go out.
@wait 0.5
* When somebody finds a match there is a person in the middle of the floor, who was not there before, small and neat and quiet. She has a mask in each hand, and pins in her mouth, and a big old map rolled up under her arm.
bodkin: Do excuse me. I am only here for this. Nobody was to be hurt. I have done all your hems, you know. I did them properly.
lilavere: That is the map of the creases. That is where the land will tear. Do not let her take it to the window!
bodkin: Oh dear. I had so hoped to be boring.
* She puts on the first mask. It is hard to say why it is so much worse than no mask at all.

=== c3.bodkin2
@cam queenball2
* She sits down on the floor. She takes the last three pins out of her mouth, one after another, and sticks them in her sleeve, in a row.
bodkin: That is that, then. He did say that you were good. You had it folded into your collar all evening, did you know? A thread, about so long. I only wanted to hear. I took it out when you were dancing. It did not seem right.
? What do you say to that?
- Thank you for that.
  bodkin: It was a nice dance.
- You did my coat very well.
  * She goes a little pink. It may be the first time that anybody has said so.
pinking: What a pity. My dear Miss Bodkin. You must not mind.
* The General is standing by the open window. He has got his white flag and his hat, and he bows to the band first and then to the cook.
pinking: Thank you so much for a delightful evening, Majesty. I shall see you when the wheat is cut. Do go to bed. You look tired.
* The window is empty. Down on the lawn, one after another, forty lanterns light up in two straight lines.
@cam me
@unset ballnight

=== c3.queen3
@cam queenball2
* The Queen has spread the map out on the floor among the oat cakes. It is as old as the city. There is no road on it and no house. Only lines.
lilavere: The creases. This is the Folder's own sheet, before anybody lived on it. A sheet will tear anywhere, if you are rude enough. But it will only tear CLEAN along a fold.
* She puts a finger on it. The longest line on the map, from one end to the other. It goes through the middle of the word "Lilyhold".
snips: That is the canal.
lilavere: Yes. I have always wondered why it does not bend.
pip: Who puts a CITY on a FOLD?
lilavere: Somebody who thought that nobody would ever be that rude.
? What do we do?
- We hold him off.
  lilavere: Until when? That is the part that I lie awake over.
- We unfold Croakley. He would know.
  lilavere: Yes. I would like that. I would like that very much.
lilavere: I gave you my word, and I am going to keep it while I still have a floor to stand on. The stair beside the throne. Nine hundred years of paper. If it says anywhere how you wake a Flat, it says it there. Go now. I have got to be nice to eighty people until they have found their shoes.
@set archopen
@cam me
@done ball
@quest books

=== c3.arch1
* Paper. Rolled, tied, stacked, boxed, and stuffed down behind other paper. It goes on and on, down and down, and it smells like the inside of an old hat.
snips: I am not going to touch anything. I am going to hold my own hands.
* From somewhere deep comes a stamp. Thud. And then a pause, and then: thud.
pip: That is a rubber stamp. That is the biggest rubber stamp in the WORLD.

=== c3.deskC
@if arc.a
* The bell goes "ting". THANK YOU, says the card. YOUR WAIT IS IMPORTANT.
@else
@if form.2
@sound thud
@set arc.a
* You put the Form of Passing on the desk. A very old lever thinks it over. Then a stamp as big as a cartwheel comes down out of the dark, misses your fingers by a page, and goes up again.
* PASSED, it says, in red, across the whole of the paper. The shelves at the north end roll apart.
@else
* A desk, a bell, and nobody. When you ring, a card drops out of a slot.
deskclerk: TO PASS YOU WILL NEED A FORM OF PASSING. THE FORM OF PASSING IS TO BE HAD IN THE WEST ROOM, FROM ANYBODY WHO HAS A FORM OF ASKING.
pip: And where do we get a Form of Asking?
* Another card drops.
deskclerk: YOU ONLY HAD TO ASK. EAST ROOM.
@end
@end

=== c3.deskB
@if form.1
* Ting. FORMS OF ASKING, says the card. ONE EACH. DO NOT ASK.
@else
* Ting. A card drops.
deskclerk: DO YOU WANT A FORM OF ASKING?
? Do you?
- Yes, please.
  deskclerk: THAT IS ALL WE NEEDED TO KNOW.
- Can I ask what it is for?
  deskclerk: YOU JUST DID. WELL DONE.
@sound page
@set form.1
* A form slides out. It is blank, except for one line at the bottom. "I ask." You sign it.
@end

=== c3.deskA
@if form.2
* Ting. The card says: GO AWAY, WE ARE PLEASED WITH YOU.
@else
@if form.1
* You put the Form of Asking on the desk. Under the desk, somebody whispers. Then somebody whispers back. A hand comes up and takes it.
@sound page
@set form.2
* A Form of Passing comes up in its place. There is jam on it.
pip: Hello? Is somebody down there?
deskclerk: NO.
* You look. Under the desk sit three clerks with a candle and a great many sandwich crusts. They have been here since Tuesday. They came down to look something up, and then it stamped at them.
brindle: Her Majesty says that you can go home.
* They look at each other. One of them starts to cry. One of them wants to know if it is still Tuesday.
@else
* Ting. A card.
deskclerk: FORMS OF PASSING ARE ONLY GIVEN TO PERSONS WITH A FORM OF ASKING. NO, WE DO NOT KNOW EITHER.
@end
@end

=== c3.archlever
@if arcl.1 arcl.2
@sound open
@set arc.b
* Both sides now. Somewhere in the middle, nine hundred years of paper take one step to the left.
@else
* The handle goes down. Something heavy moves, on this side only, and then it waits. It would like to be asked from the other side as well.
@end

=== c3.archlever3
* A row of shelves rolls away to the north. Behind it the air is so old that it has gone brown.

=== c3.seal1
@cam seal
* In front of the oldest shelf in the world there is something red, and round, and higher than a house. It shines. It has the lily of Lilyhold pressed into its belly. It has whiskers.
pip: It is the Great Seal!
snips: It is a seal.
pip: It is... it is BOTH KINDS.
seal: STAMP. EVERYTHING. STAMP. EVERYTHING.
* It was made to say yes or no to things, once a year, on a cushion. Now there is a red thread round its neck, and it has been saying "no" for a week, very hard, to anything that moves.
brindle: Somebody does not want this shelf to be read. I like it better already.

=== c3.seal2
@sound snap
@cam sealfree
* It stops with one flipper in the air. It looks at the flipper. It looks at the floor, which says NO, and NO, and NO, all the way to the door.
seal: Oh, I say. Did I do all that?
? Did it?
- You were not yourself.
  seal: No. I was a great deal more of myself than I like to be.
- It is very clear handwriting.
  seal: It is! It is, is it not? One has one's standards.
seal: I am so sorry. I am usually only used for treaties. Let me see. You want the big one, behind me? Approved. Approved! Goodness, how nice that is to say.
@cam me

=== c3.sealchat
seal: Approved. Whatever it is. I have a great many to catch up on.

=== c3.folderpic
* A picture, very dark with age. Somebody tall sits at a table with a sheet of paper in front of them. You can not make out the face. Nobody ever can.
* On the table, by the left hand, lies a small pair of silver scissors. There is a ribbon on the handle, tied in a bow. Somebody was fond of those.
snips: They look like me. When I was new.
brindle: Every child knows about the Folder and the Seven Folds. Nobody has ever told me that there was a pair of scissors.

=== c3.oldbook0
* The oldest book in the world, on a stand. You can not get at it. There is a seal in the way.
=== c3.oldbook
@cam me
* It has no title. The pages are as thin as breath. Brindle washes her hands before she touches it, in her own tea.
brindle: "Of the Crease." Here. "There is in every made thing a first crease. It is laid in with the last breath of the making. When it glows, the thing is awake. When it is dark, the thing is asleep. It does not go out. Nothing that was folded with love goes out."
? He is asleep.
- Asleep.
  brindle: Asleep. I hoped so. It is not the same thing as knowing it.
- Say that last bit again.
  brindle: "Nothing that was folded with love goes out."
* It is some time before anybody turns the page.
brindle: "If you would wake one who is flat, open him as the world was opened. By the light. By the sky. By the land. By the stars. By the sea and the wing. By the beast and the frog. And last by the rest. Each in its turn, and none left out. For he is a little world, and was made the same way."
pip: That is the seven days. That is the Folds! Quire was the light. Folio was the sky.
snips: We have two. You have them in your bag. The small dragon, and the bit of blue.
* You take them out. The fold of the first day, and the fold of the second. You had thought that they were presents. They are. They are also the first two lines of a very long instruction.
brindle: One from each of them. Seven dragons. And the Emperor has got a thread on every one that is left.
pip: So we were always going to have to free them all anyway.
? What do you say?
- Five to go.
  pip: Five to go! That is hardly any!
- He would say that it was adequate.
  * Pip laughs, and then has to go and look at a shelf for a bit.
* After that there is a gap. Eleven pages have been torn out, long ago, all in one go, right in the middle. At the top of the next page there is only the end of a sentence.
brindle: "...and so it was wrapped, and we agreed that we would call it a hill."
* She shuts the book. She does it so gently that it does not make a sound.
brindle: Ninefold's reign. That is what is missing. Every page.
@set seenbook
@quest books 3

=== c3.oldbook2
* "Nothing that was folded with love goes out." You read it once more, just to be sure that it still says so.

=== c3.queen4
@cam lilavere
* You tell her. All of it, in the wrong order, with Pip doing the voices. When you get to "goes out", she puts down her pen.
lilavere: Seven dragons. Good! That is a thing that one can write on a list. I have been so tired of things that one can not write on a list.
lilavere: Two, and the next one is the land. And we are standing on the land. I wonder where...
? The missing pages?
- Somebody tore out all of Ninefold's time.
  lilavere: Torn how? In a hurry, or in a temper?
  brindle: Carefully. By somebody who was sorry.
  * She pushes her crown straight, as you do when you are thinking. It is a very old crown. It is made of paper, like everything, and it has gone the colour of tea.
- The end said: we agreed to call it a hill.
  lilavere: My great-great-grandmother left us a canal that does not bend, a bridge that nobody may mend, and that. I do wish that she had been a person who wrote letters.
@song none
@sound thud
@wait 0.8
@sound thud
* It is four o'clock in the morning. You did not notice it getting late. And something is knocking at the whole of the sky.
@sound thud
@shake 1
lilavere: Ah.
* She goes to the window. The wheat is down. All of it, all the way to the edge of the world, in one night, in rows. And where the wheat was there are fires.
lilavere: He did say. When the wheat is cut. He sent somebody to help us cut it.
@song siege
* Three drums. One in the west, one in the north-east, and one in the south. They ask each other a question, and answer it, and ask it again.
lilavere: While those are talking, he can move a thousand people as if they were one hand. Can you make them stop?
? Can you?
- Yes.
  lilavere: I am going to believe that very hard.
- Three? We did three yesterday, and we were dancing.
  lilavere(happy): So you were.
@cam me
@done books
@quest siege

=== c3.drumlook
* A drum as big as a cottage, with a hole in it. Inside there is a stool, a lamp and a book called "How To Sleep Anywhere".

=== c3.drum
@count drums
@sound thud
@if c:drums>2
* The third drum gives one last boom, all by itself, and nobody answers. It is so quiet that you can hear the stubble tick.
* And then, in the city, one after another, windows open. Somebody cheers. Somebody else tells them to shush, because the children are finally asleep.
@set campopen
snips: Now they can not hear each other. That means the camp is only a lot of people in tents. The guard at the south road will be shouting "what?" to the next one. This is a very good time to be sneaky.
@else
@if c:drums>1
* The second drum stops in the middle of a question. The last one asks again, louder. It sounds a little lonely.
@else
* The drum rolls over on its side and goes quiet. The other two leave a gap where it ought to be, and then they go on, and the gap goes on too.
pip: They are leaving it a SPACE. That is so... no. No, I am not going to feel sorry for a drum.
@end
@end

=== c3.camp1
@sound horn
* Tents in rows. Fires in rows. Even the smoke goes up in rows. Six hundred people live here, and there is not one of them that would leave a boot crooked.
snips: Third row, turn left, that is always the lever for the gate. The big tent is at the end, on its own, where the wind does not blow on the maps. It is always the same. They sent me round a camp just like this, with a mop.
? You lived like this?
- Was it bad?
  snips: It was tidy. You always knew where everything was. Nobody ever asked where YOU were.
- We will be quick.
  snips: I know. It is all right. I am on the inside this time, and I am with somebody. It is a different camp.

=== c3.camplever
* It is the third row, on the left. The gate goes up. Somebody a long way off shouts "What?", and somebody further off shouts "WHAT?"

=== c3.tusker1
@cam tusker
* In front of the second gate lies something that you had thought was a hill with a roof on. It is a boar. It is an old, old boar, with one tusk gone and a ram's head of iron strapped on in its place. The red thread goes through its nose.
brindle: That is Old Tusker. He used to go through the cornfields in my grandmother's time. The farmers put out a bucket for him. He was only ever after the turnips.
* He opens one eye. He gets up. It takes a while, and the tents fall over.

=== c3.tusker2
@sound snap
@cam tuskerfree
* The iron head comes off and rolls down between the tents, flattening them, one after another, very neatly. The old boar shakes himself, and it rains buckles.
tusker: Hrmf.
? What do you give him?
- A turnip.
  * You do not know why there was a turnip in your bag. There always is. He takes it so gently that you count your fingers afterwards, out of habit, and they are all there.
- A good scratch behind the ear.
  * There is a place just behind the ear. He leans on your hand. You sit down. He goes on leaning.
* And with his bad side, quite without meaning to, he leans on the second gate as well, and there is not a second gate any more.
@cam me

=== c3.tuskerchat
tusker: Hrmf.
* It is a much better sort of hrmf.

=== c3.cage
* A wagon with bars. Inside sit six Lily soldiers in their socks. They are being very brave, and one of them is being brave at the top of his voice.
? Open it?
- Snips, can you...
  snips: I am not a key. ...It is open.
- Stand back.
  * You put your sword in the lock and lean on it. It is not what swords are for. It works very well.
@sound open
@set cagefree
freed1: You came! They said that nobody comes. They said it so politely!
@give siegebread 2
freed1: Take the bread. We have been sitting on it. We will hold this end of the camp. Well. We will sit in it, and look angry.

=== c3.freed
freed1: We have found our boots. They had put them in a ROW. I have never been so insulted.

=== c3.seamap
* Under the General's table is a tube with a map in it. It is not one of theirs. It has little sea monsters drawn in the corners, and somebody has enjoyed doing them.
* Every road of the plains is on it. Every well. Every crease. In one corner it says: "Drawn in good faith, paid in advance." And then, very small: S. MANDER.
@set gotseamap
@give seamap
pip: Somebody SOLD them this. Somebody from round here!
brindle: A sailor's hand. Look at the waves. I should like to meet S. Mander. I should like to have a stick with me at the time.

=== c3.plan3
@if readplan3
* The General's table. The tea has gone cold. He has written himself a note: "Say thank you to the band."
@else
* A tent with a carpet. A folding table, a folding chair, a folding vase with one real flower in it. And the plan, under a paperweight, so exactly in the middle that you do not like to touch it.
@picture order3
* It is a cutting order. The third. Half of a city, along the canal, WHOLE, to Shearhold. You turn it round. You have learned to turn them round.
pip: The first one was a shoulder. The second one was a hand. This one has got two round places in it. Side by side. That is the palace garden, and that is the theatre square.
? What does it look like?
- Eyes.
  pip: Yes.
- I do not want to say.
  pip: No. Nor do I.
@picture none
* Under it, in the same narrow hand as always:
* "Pinking. Cut it after midnight, when they are sleeping, so that nobody is startled. And bring me the Queen. Do not hurt her. I need to see how she smiles. I have forgotten how it goes. E. S."
snips: That is not an order. That is a... I do not know what that is.
brindle: That is somebody who is making a face, and has got as far as the mouth.
@give order3
@set readplan3
* From the north, from the city, comes a very small sound. The clock on the palace is striking. You had better go and tell her.
@end

=== c3.queen5
@cam lilavere
* She reads it standing up. She reads it twice. The second time she says one bit of it aloud, but not to you.
lilavere: "I have forgotten how it goes."
? Are you all right?
- He is not going to get you.
  lilavere: No. Of course not.
- What does he mean?
  lilavere: I think he means that he is making somebody. And he wants to know if you smile with the top half or the bottom half. It is both. It is mostly the top.
* She folds the paper up. She looks out over the roofs for a while. Then she claps her hands, and she is a queen again.
lilavere: After midnight. Very well. Lord Pleat! I am going to have a party.
pleat: Majesty, we have just HAD a...
lilavere: Another one. On the west side. For everybody. Four thousand, two hundred and eleven people, and their blankets, and their grandmothers. And the good chairs. All of them across the canal by eleven. Tell them that there is going to be a pie.
pleat: Is there going to be a pie?
lilavere: Lord Pleat.
pleat: ...There is going to be a pie. I will see to it.
* He goes out very fast, and quite unironed. At the door he starts to run.
lilavere: If it tears, then it tears on empty beds. He can have the bricks. And you, my knight. There is a bridge in the middle of the canal, where the crease is deepest. He will start there. He will be standing on it at midnight with his hat on.
lilavere: You do not need to win for ever. You only have to hold him until they are all over.
? And you?
- Where will you be?
  lilavere: Cutting the pie.
- Come with us.
  lilavere: I am only good at two things, and the other one is ducks. Go on.
@cam me
@done siege
@quest crown

=== c3.pinking1
@face pinking me
@cam pinking
@song none
* Midnight. Mist on the canal. There is one lamp on the bridge, and one person under it, with a hat.
pinking: You came! I am so glad. I had it down for five past. One does not like to start without the other side.
pinking: They are all across, I think? I saw them go. With chairs. I could have had them stopped. I found that I had put my spectacles down somewhere.
? What do you say?
- Then let it be. Go home.
  pinking: I have thought about that. You asked me something, at the ball, or you nearly did. Why I do it. And I went home, and I sat on my bed, and do you know, I had not got anything.
  pinking: But I had said that I would, you see. One has to be the kind of person who does what he said.
- You are standing on my bridge.
  pinking: I am. It is a very good bridge. It has been waiting for this for a thousand years, poor thing. No wonder it was never mended.
snips: You used to come round with a lamp. At night. You looked if we were covered up.
* He looks at Snips. He takes off his hat.
pinking: Yes. You were third from the left. You kicked.
* Then he puts the hat down on the rail, exactly straight, and draws. It has a zigzag edge from the handle to the tip.
pinking: After you.

=== c3.pinking2
@cam me
* He goes down on one knee. He puts the sword on the planks in front of him, and he turns it, so that the handle is towards you.
pinking: That was very well done. I have not frayed at all. Thank you.
pinking: You must listen to me now. I am sorry. That was not the important one.
? What do you mean?
- What was the important one?
  pinking: I was only to keep you on the bridge.
- You were buying time.
  pinking: So were you. It is what we were both told to do. We have been very good at it.
@song none
* The lamp goes out. All the lamps go out, all along the canal. The water begins to shake, in little rings, the way it does in a glass when somebody heavy is on the stairs.
pinking: He does the big ones himself. Off! Off the bridge! Take my arm!
@picture bigcut3
@sound bigcut
@shake 3
@wait 1.4
* You have heard it once before, on Lily Day. You had thought that you would remember it right.
* It is not loud. It is only very, very close. Two blades as long as a road come up out of the canal, one on each side of the world, and they do not hurry.
* Snip.
@fade white
@picture none
@set cutdone
@warp crease1 9 16 e
@fade in
@song siege
@wait 0.6
* When you can see again there is a railing. There is half a bridge. There is Pip, and Brindle, and Snips, and a General without a hat.
* And after that there is no more. The street goes on for three more stones, and then the paper is just white.
pip: The theatre. The fountain. The whole... it is GONE. It has just...
* It is not quite gone. It is moving. The other half of Lilyhold is going away, slowly, with all its lamps still lit, like a ship. Something as big as a hill has it on its back, and is walking into the white. It is walking backwards, and its eyes are shut.
pinking: That is the dragon of the land. They have had to put eleven threads on it. It keeps saying that it is sorry.
snips: It is coming back. It is coming back for the OTHER half!

=== c3.quarto2
@sound snap
@bring quartob 14 16 w quarto*
@cam quartob
* The eleventh thread goes. The great brown head comes down on the end of the street. A row of tiles slides off a roof. He holds very still, until they have finished.
quarto: Oh. Dear. Was that... all me.
? What do you say?
- You had no choice.
  quarto: I walk slow. So as not to spill anybody. That was all I could do. I walked as slow as I could.
- There was nobody in it. She got them all out.
  quarto: Nobody. In all those beds. I could smell the soup still warm, and I thought... Oh. Oh, that is good. Whoever did that, I would like to carry them somewhere nice.
quarto: I am Quarto. Third day. I am the one who is under you. You are welcome.
* He looks along the white edge, where the street stops. He puts his chin down on it, as you put your hand on something that is trembling.
quarto: This side wants to go as well. They do, after. I will hold it. I am good at holding. You see to the others.
@heal
@give landfold
quarto: Here. For when it is my turn. It smells of rain on a road. If you are sad, put your nose in it.
@away quartob
@cam me
* It has begun to get light. All along the west side people are standing in their blankets, holding their good chairs, looking at where they live.
pinking: Four thousand, two hundred and eleven. I counted them over. She is a remarkable young woman.
* He takes a needle out of his collar. He takes off his white gloves, and sits down on the edge of the street, with his legs hanging over nothing, and begins to hem.
pinking: It will fray, otherwise. I do not think that I am going home. Would you mind very much if I did this instead?
? Would you mind?
- Do it properly.
  pinking: I do not know another way.
- She will want to talk to you.
  * The needle stops.
  pinking: I do not think... Have you SEEN Her Majesty? Since the bell?
@set queengone
pip: She is cutting the pie. She said she would be... she said...
* Nobody has seen the Queen.

=== c3.thronecrown
@song none
* The throne room is empty, and very tidy. There is a pie on the step, with one slice gone. There is a pair of shoes, side by side.
* The crown is on the throne. Under it there is a letter. The ink has run a little.
@sound page
lilavere: Dear {me}. If you are reading this, everybody is across. Lord Pleat has the list. Please tell him that the pie was very good.
lilavere: You know how it said in the order: bring the Queen. I have been thinking about that. He was going to cut again, you see. The first cut is for the city, and the second cut would have been for me. There are four thousand people on the west side, and I had only got two sides.
lilavere: So I went down to the garden gate at half past eleven and there was a coach, and I said to the coachman: the General very kindly told me that I could choose. I choose me. I made him write it down. He is taking me, and he is not taking the west side. He gave his word. He looked quite ill about it.
lilavere: You will say that a knight stands between. So I have. It is not as hard as it looks. Your feet go a little closer together.
lilavere: They are taking me to Saltwhistle, and there is a ship. I am not frightened. (I have drawn you some ducks.)
lilavere: Keep the crown for me. It is the oldest thing that we have. It is only one sheet, you know, folded up small, and there is writing on the inside. Nobody ever unfolds a crown. L.
@give papercrown
@give lilyletter
@set crownfound
* On the back there are seven ducks. They are very good ducks. One of them has got a sword.
pip: I am going to... I am just going to stand here.
brindle: So am I, dear. Move up.
? What do you do?
- Go and stand on the worn place, beside the throne.
  * It is the size of two boots, a little closer together than you would expect. They fit.
- Fold up the letter, along her folds.
  * You put it where you kept the other one. It has got the right shape for it by now.
snips: We are going to get her back. That is not a question. I have checked it. It does not go up at the end.

=== c3.pleatend
@cam pleat
* Lord Pleat has a crease down the front of him that is in the wrong place. He has been holding the same napkin for an hour.
pleat: She told me to see to the pie. I saw to the pie. When I came back with the pie there was... It was a very good pie.
pleat: I have ironed everything that there is. I do not know what to do next.
? What do you say?
- You got them all across.
  pleat: Four thousand, two hundred and ten. I made them sing. They would not come, you know, and I got up on a chair, and I made them SING. I have not sung since I was five.
- Somebody has to keep the door open.
  pleat: ...Yes. Yes. She will not have it shut. It is only a big house with something to hide, if it is shut.
* He looks at the napkin. Then he folds it, wrong, on purpose, into something with a beak, and puts it on the arm of the throne.
pleat: It is a duck. One does one's best.
brindle: Where does a coach go from here, that is in a hurry?
pleat: The east road. Three days, to Saltwhistle, where the land stops. The General's people have all gone off after it, or gone home. It is open. I have had it swept.
pleat: Sir {me}. Dame. Whichever it is. There were forty of you once, and I thought them very untidy. I was wrong about that. Bring her home. I shall have the floor done.
@cam me
@done crown
@set ch3done
@picture halfcity
* They went out by the south gate in the first real sun of the autumn, four of them and a round pony. The whole of the west side of Lilyhold had come out to watch. Nobody cheered. They just stood there, a little closer together than you would expect.
* Behind them half a city sat on the edge of the paper, with its lamps lit, and a dragon's chin on it. And along the edge, very small, somebody was sewing.
@picture none
@end ch3
@quest saltroad

=== c3.pleatcut
pleat: The door is open. The floor is done. The other half of the floor will be done when there is another half.

=== c3.edgelook
* You lean over. Three stones, a bit of pipe, and then white. It is not dark, and it is not deep. It is only that nobody has drawn anything there.
@if beat.quarto
* Along the edge runs a row of tiny stitches. It must be a mile long already. They are all exactly the same.
@end
=== c3.eastlook
* From here you used to be able to see the theatre. If you stand on your toes, you can see where you used to be able to see it.
=== c3.pinkhem
pinking: Good morning. Mind the thread. I have done as far as the bakery.
? What do you say to him?
- Is she all right? In the coach?
  pinking: They have been told that she is not to be cold, and not to be spoken to sharply. I wrote it. I wrote it several times. It is the best that I can tell you.
- Why are you doing this?
  pinking: I was asked to see that nothing frays. For thirty years I thought that it meant the other side of the edge.
=== c3.quartochat
quarto: I have got you. You can jump if you like. ...That tickles.
? Ask him something?
- Is it heavy?
  quarto: It is only houses. Houses are light. It is the people looking at the gap that is heavy.
- Where is the other half?
  quarto: Tailor's City. Up in the Tin Mountains. They set it down very careful. The lamps are still on. I left a bit of my own back under it, so that it would not be on the cold floor.
=== c3.eastfolk1
ratty: I had a house with a view. Now it is all view.
=== c3.eastfolk2
parasol: She said that there would be a party, and I took my second-best parasol, because it was only the west side. I shall never forgive myself.
parasol: Not about the parasol. I do not know what I am saying, dear.
=== c3.eastfolk3
hoopkid: My hoop rolled over the edge, and the dragon gave it back. He gave it back with his TOOTH.

=== c3.gent1
ratty: West side? One does not go there. There are geese.
=== c3.gent2
ratty: My neighbour says that it is only a loud sort of weather. I find that I have packed a bag. I do not know what for.
=== c3.lady1
parasol: The fountain was a present to the city from Queen Ninefold. It has never once been turned off. One does wonder what she was so keen that we should not hear.
=== c3.lady2
parasol: They have moved the lancers up to the lime trees. I used to be kissed under those limes. Not today, you understand.
=== c3.hoop
hoopkid: If you roll it down the middle of the street, it always goes to the canal. ALWAYS. Even uphill.
=== c3.playbill
* THEATRE ROYAL. TONIGHT: "THE FOLDER'S LAST FOLD". A play in seven acts. Nobody knows how it ends. The last act was never found, so there is singing.
`);
globalThis.FK.addScenes(String.raw`
=== c3.barleychat
barley: The Emperor's lot have had my gate, my cart and my left boot. They left a receipt for the boot.
=== c3.barleycut
barley: I felt it go. Every hen on the place sat down. I have still got the mill, though. Bread does not know that there has been a war.

=== c3.egg1
barley: You are a knight, or as good as. Do you know anything about hay?
? Do you?
- It is dry.
  barley: That is the main thing, yes.
- No.
  barley: Good. The ones who say yes always want to tell me.
barley: That stack, down there by the south fence. It is warm. Now, hay gets warm, if you put it up wet. But it does not tap.
@quest egg
=== c3.eggwait
barley: Is it still tapping? I have moved the hens. I did not like the way that they were looking at it.
=== c3.warmhay
@if q:egg=0
* You put your hand flat on the hay. It is as warm as a cat. Tap, it says. Tap, tap.
* You dig. In the middle sits something as big as a barrel, round and speckled, with a crack in it as long as your finger. In the crack there is an eye.
snips: Hello.
* The eye goes away. Then it comes back.
pip: That is not hay.
brindle: That is a griffin's egg. And when somebody takes a griffin's egg, she goes looking for it, and she does not look quietly. That will be why the crag has been so noisy. They will have wanted her angry.
? What do you do with it?
- Take it back up to her.
  pip: Up there? Where the ANGRY one is?
  brindle: That is where mothers generally are, dear.
- It is quite heavy.
  snips: I will sing to it on the way. It will weigh less if it is happy.
@give griffegg
@set eggfound
@else
@if d:egg
* Barley has left the hollow just as it was. There is a hen in it, looking important.
@else
* A haystack. It is on the warm side, for a haystack.
@end
@end
=== c3.egg4
barley: A GRIFFIN? In my hay? And I have been leaning on it to eat my lunch?
? What do you tell him?
- It has your nose.
  barley: Get away with you. ...Has it?
- She says thank you.
  barley: Well. I kept it warm. I did not know that I was doing it, but I did it. That is most of farming, that is.
@done egg

=== c3.crag1
* The wind lives here. It takes your hat, looks at it, and gives it back. Above you the rock goes up in steps, and on every step there are bones, picked very clean and put in piles by size.
* And from the top, over and over, comes a sound like a gate, and a trumpet, and somebody asking the same question.
=== c3.hermit
hermit: I came up here for the quiet. That was thirty years ago. The first thing that happened was a griffin.
@if beat.gryph
hermit: Did you hear it last night? Nothing. All night long. And then, just before it got light, a sort of a peep. I nearly cried. I said to myself, there goes the neighbourhood.
@else
hermit: She does not eat people, as a rule. They took something out of the nest, some narrow fellows with a sack. Since then she has had a red string round her neck, and no manners at all.
@end
=== c3.gryph1
@cam gryph
* She is sitting on the edge of an empty nest. She is as big as a barn, and she has been crying, and there is a red thread round her throat. It has been pulled very tight, so that she can not hear the egg.
snips: Hold it up! Hold it up so that she can SEE!
* You hold it up. She sees something small, in somebody's hands. That is all she sees.
=== c3.gryph2
@sound snap
@cam gryphfree
* She stops with her claws out. She puts her head on one side. Tap, says the egg. Tap tap.
@take griffegg 1
* She takes it off you as if it was made of steam. She turns it round once. She looks at the crack. And then she says something to it, very low, that is not meant for you at all.
@sound unfold
* It goes "peep".
pip: Oh NO. Oh, it is all WET. Look at its STUPID FEET.
? What do you do?
- Bow to her.
  * She bows back. It is a very small bow. It is only the eyes. The hermit says later that he has been trying for thirty years.
- Sit down where you are.
  * So you sit, all four of you, in the wind, and nobody says anything, and something with stupid feet falls over your boots.
@cam me
=== c3.gryphchat
* She looks at you with one eye. She keeps the other on the edge. The small one is just finding out about edges.
=== c3.gryphling
gryph: Peep.
* It has got hold of your bootlace. It is winning.

=== c3.hay1
haywick: Good day. I would shake hands, but they are nailed.
? How are things in the field?
- How is the field?
  haywick: I can tell you about this half. I have had this half for thirty-one years. I know it like the back of my... I do not know what the back of anything is like. That is the trouble.
- Do you never turn round?
  haywick: I am on a pole.
haywick: What is it like? Behind me?
? You look. There is a field. It is exactly the same as the other field.
- It is a field.
  haywick: Oh! With wheat?
  pip: Loads of wheat.
  haywick(happy): I KNEW it.
- You should see it for yourself.
  haywick: I should like that. I should like to go round the whole way, just the once.
haywick: But I can not leave. If I go, the crows will come. They have told me so. They tell me every morning.
* On the fence sits a crow, with a straw in its beak, looking the other way.
@quest dayoff
=== c3.haywait
haywick: Do not make a fuss on my account. I am only stuffed.
=== c3.crow1
crow: Kaaa. You are from the union, are you?
? What do you want?
- He would like a day off.
  crow: So would I, love. You think that it is easy, being kept off? I have got to be frightened at six every morning. I am fifty-two.
- Leave his field alone.
  crow: Or what? He will STAND at me?
crow: I will play you for it. Stone, blade, sheet. If you win, we leave the wheat alone, and he can go to the moon.
@rps crow
@if rps.win
crow: Best of... no. No, a deal is a deal. Kaaa. Go on. Tell him we will mind it for him. We will mind it better than he does. He has got no idea what we get up to at the back.
@set crowdeal
@else
@if rps.draw
crow: The same! You have got a crow's mind, love. Again.
@else
crow: Kaaa! That is thirty-one years and I have not lost to a scarecrow yet. Come back when you have grown some feathers.
@end
@end
=== c3.crowchat
crow: Kaaa. Nothing to see here. I am being kept off.
=== c3.crowkeeps
crow: Shoo! Shoo! Get OUT of it! ...Oh. It is you. There was a pigeon.
crow: It is not such a bad job, when you get up on the pole. You can see right across. He never told us that it was nice.
=== c3.crowhill
crow: Kaaa. I come up here for the quiet. They were ever such good company, those knights. Never once said shoo.
=== c3.hay2
haywick: They will mind it? The CROWS will mind it?
* It takes four of you to pull out the nails. You put him down facing the other way. He looks for a long time.
haywick: It is just the same.
haywick: It is just the same, and I have never seen it before.
? What will you do now?
- Go and see the city.
  haywick: Is there a city? Which way? ...Is it BEHIND me?
- Have a sit down.
  haywick: How is that done? Do you go from the top, or from the bottom?
* He goes down the road on two broomsticks, stopping every few steps, and turning all the way round.
@quest dayoff 2
@fade black
@set hayoff
@fade in
=== c3.hay3
haywick(happy): There are backs EVERYWHERE! I have walked round that well eleven times! It has got a back and a front, and then when you go to the back, that one is the front!
haywick: A lady gave me a bun. I can not eat, but I am holding it. It is warm. I had no idea about buns.
? Are you going to go back?
- Do you miss the field?
  haywick: I do. That is a thing that I did not have before. I used to be there all the time, so I could not miss it. I am going to stay away for a bit longer, just to miss it properly.
- Stay as long as you like.
  haywick: I thought, until Tuesday. And then I would like to ask the crows if we could do it in turns.
haywick: Take my coat. I was standing in it. I have found out that you can stand without.
@done dayoff
=== c3.haychat
haywick: I have been to the back of the palace. It is all bins. It is WONDERFUL.
=== c3.haycut
haywick: I saw it go. I was looking the right way, for once. I wish that I had not been.
haywick: They have asked me to stand by the edge, so that the children keep off. I said I had experience.

=== c3.post1
barley: Post? With all this going on?
* It is from his brother, at the sea. It is about the price of fish, mostly. He reads it out to the hens.
@set post.1
@count posted
barley: "Do not worry about us." Well, now I am worried.
=== c3.post2
* The lancer stands by himself, where the line of the army has a gap in it. When he sees you he lowers his point. Then he sees the bag.
lonelancer: Is that... It is not for me. Nobody has got my address. We do not have addresses.
* It says: "To my boy, in the third row, or if he has moved, wherever he is standing now."
? Give it to him.
- It is for you.
  * He holds it for some time. He does not know how to open it without cutting it. In the end you do it for him.
- Read it to him.
  * He can not see the words very well, just at the moment, so you read it.
* "They tell me that you are very straight. I always thought that you leaned a bit. I liked it. It is cold here, and the drawer is too big for one. I have kept your sheath. Your mother."
lonelancer: I do lean a bit.
@set post.2
@count posted
snips: We have got MOTHERS?
* Nobody says anything clever. Snips walks quite close to you for the rest of the day.
=== c3.lonechat
lonelancer: I have not seen you. I am looking over there.
* He is. He is leaning a bit.
=== c3.post3
sentry: For me? It is from my little girl. She is eight. She lives just THERE, I can see the window.
sentry: "Dear Papa. I waved at six o'clock. Did you see? You have to wave back or it does not count."
* It is a minute to six. He gives you his spear to hold.
@set post.3
@count posted
sentry: Can you see her? The blue one, third floor, on the west side. There! There! She is using a pillowcase!
=== c3.sentry
sentry: All quiet. I am supposed to shout if it stops being quiet, but by then I should think that you would hear it yourselves.
=== c3.sentrysiege
sentry: They walk right past me, you know. They say good morning. I have said it back twice. I hope that is all right.
=== c3.post4
* An old post with a hole in it. The letter says: "To the crows. By the pole." You put it in the hole. A beak comes out and takes it in.
crow: It is from the marsh lot. Our Kevin has had eggs. FOUR! ...What are you looking at? I have got something in my eye. It is a seed.
@set post.4
@count posted

=== c3.tock1
tock: I. Was early. I should like that. Written down.
pip: Tock! You got here! Before the war and everything!
tock: The post. Does not stop. For a war. It says so. On the bag. It is only that. I am a little. Easy to hit.
tock: Four letters. All of them. Are on the wrong side. Of somebody.
? Will you take them?
- Give me the bag.
  tock: Thank you. I will be. Here. I will be here. For some time. Whatever happens. It is how I am.
- Who are they for?
  tock: A farmer. A sentry. The crows. And one of theirs. He gets. Letters. Too.
@give postsack
@quest lastpost
=== c3.tockwait
tock: Any? No? There is no. Hurry. I have never. Said that. Before.
=== c3.tock2
tock: All four?
? Tell him about the lancer.
- He could not open it.
  tock: No. They would. Not. The first one. Is always. Hard to open.
- His mother says that he leans a bit.
  tock: Ah. Then she. Has seen him. Properly.
@take postsack 1
tock: There was a. General. Who told me. Snails. Would be stopped. At the line. I told him. That I had not. Noticed one. He wrote that down. I think. That he liked it.
@done lastpost
=== c3.tockchat
@if d:crown
tock: She gave me. A letter. For you. She said. No, do not. Post it. He will find it. On the chair. So I went. And I put it. On the chair. It is. The shortest round. I have ever done. It took. All night.
@else
tock: Saltwhistle. Next. I had better. Set off. Now. In case. You go there.
@end

=== c3.tuppence
tuppence: Everything a penny less than it is worth! Do not ask me how I live. I do not know either.
@shop tuppence

=== c3.crumbchat
crumb: I am eight. I carry the bread to the wall. My brother used to, but he is ON the wall now.
=== c3.loaf1
crumb: Are you a real knight? Can you run in that?
? Can you?
- Yes.
  crumb: It is just that the bread is hot now. And the wall is over there, past the guild, on the west side. And I am eight. And by the time that I get there it is not hot any more, and they eat it, and they say "lovely", but I can tell.
- It squeaks a bit.
  crumb: That is all right. They will hear the bread coming.
@quest loaves
@goto c3.loaf2
=== c3.loaf2
crumb: It has just come out! Do you want to do it? Do not look in the shop windows!
? Take the bread?
- Run.
  crumb: To the end of the lane, past the guild! Where the lamp is! GO!
  @race loaves 14 3 25
- Not just now.
  crumb: All right. There is always more bread. That is the good thing about it.
=== race.loaves
@if race.loaves.win
* You come round the last corner with your arms on fire. A soldier looks down, and smells it, and shuts his eyes.
cityguard: It is HOT. Lads! It is still HOT! ...There is steam!
@else
* It is still bread. They say that it is lovely. You can tell.
@end
=== c3.loaf3
crumb: Did they say lovely?
? What did they say?
- They did not say anything. They just ate.
  crumb: YES. That is the GOOD one.
- Your brother says that you are not to run with your laces undone.
  crumb: He ALWAYS says that. ...Was he all right?
@done loaves

=== c3.cloverchat
clover: Careful of the bucket. Not that one. That one.
=== c3.pony1
clover: Do not mind him. He is always here at this time. He comes out at six, and stands there, and looks down the west road until it gets dark. Then he goes in and will not eat, and then he eats.
? Who is he waiting for?
- Who is he waiting for?
  clover: Some old knight. Years ago. Went off to the marsh, and left him here because of his knees. The pony's knees. Said that he would be back in the spring.
- Which spring?
  clover: That is just it. He never told him which.
* On the pony's stable there is a brass plate. PUDDING, it says. And underneath, scratched with a nail: "Kicks. Bites. Adequate."
pip: Adequate.
@quest pony
clover: He might take some fresh straw from you, the golden sort, out of the fields. He will not thank you for it. He has got standards.
=== c3.ponywait
clover: He has heard you coming. Look at the ears. He would hate you to know.
=== c3.puddingchat
* The pony is as round as a barrel, and about as tall as your shoulder. He looks past you, down the west road.
pudding: Pfff.
=== c3.pony2
@take goldstraw 5
* You put the straw down. He looks at it. He looks at the wall. He does not want it. He eats it as if it was somebody else's idea.
* Then he puts his nose against the brooch on your chest, and he breathes in. Lamp oil and peppermint.
* He goes very still.
? Tell him.
- He is not coming this spring.
  * The ears go back. They stay back for a while.
- He is asleep. We are going to wake him up. It might take some time.
  * One ear comes forward. It is the one that listens.
* You tell him all of it. You tell him about the lane, and the hats, and the night. You tell him what is under the brooch. He does not look at you once. When you have finished, he goes on standing there, looking down the west road.
* Then he turns round. It takes him a moment, because of his knees. He goes and stands beside you, facing the other way. East. And he waits.
pudding: Pfff.
clover: Well, I never. He wants you to get ON.
@set horse
@toast You can ride Pudding on the open roads now. He comes along by himself.
clover: He used to be quick. You would not think it. There is a stone outside the gate, where they used to start from. Down to Barley's mill, before the sand ran out. If you want to show him that somebody remembers.
@quest pony 2
=== c3.puddingchat2
pudding: Pfff.
* He leans on you a little. He is very heavy. It is a compliment.
=== c3.mount
@if q:pony=2
* A mounting stone, worn in the middle. Somebody has scratched lines on it, one for every race. There are eighty-one of them. The last one is twenty years old.
? Ride to Barley's mill?
- Go!
  * He was asleep. You are nearly sure that he was asleep.
  @race pony 24 60 86 ride
- Not yet.
  pudding: Pfff.
@else
* A mounting stone, worn in the middle, with a great many lines scratched in it. Somebody has kept score.
@if d:pony
* The last line is new.
@end
@end
=== race.pony
@if race.pony.win
* The mill goes past. You are both rather surprised. He stops, and blows, and looks round to see if anybody was watching, and the whole of Barley's yard was watching, and he lifts up his feet very high all the way back.
* You scratch the eighty-second line in the stone. He checks it.
@else
* The sand runs out by the bend. Pudding stops to look at a thistle, as if that had been the plan.
@end
=== c3.pony4
clover: He came back in by himself and he ate everything. He ate the BUCKET. I have not seen him do that since I was small.
? What do you tell Clover?
- He is a good horse.
  clover: Do not let him hear you. He thinks that he is a disappointed one.
- He did not go out to the gate tonight.
  clover: No. I saw. I went and stood there for him, for a minute. Just so that it was done.
@done pony

=== c3.stable1
clover: Two hundred stalls, and I have got one pony and a cat. They took them in one night, with thread. The post horses, the plough horses, the great greys that pull the coronation coach. Even the hares have gone funny.
clover: I can hear them go past at night. I know them by their feet. That is Duchess, I say, she is going to want that shoe looked at. And there is nobody on her back.
? What can we do?
- We will send them home.
  clover: Would you? Just cut the thread. They know the way. A horse always does.
- How will we know which is Duchess?
  clover: She will be the one that bites you. Say hello from me.
@quest stables
=== c3.stablewait
clover: Leave the gate open when you come through, would you? In case anybody is just behind you.
=== c3.stable2
* Somebody is snoring in the third stall. There are four noses over the doors. A hare is sitting in a bucket, and she does not know why, and she is too proud to ask.
clover: They came in between two and three. One after the other. Nobody was leading them. They just went and stood in their own places.
clover: Duchess has got her shoe on the wrong foot. I am so happy that I could shout. I am not going to. They are asleep.
@done stables

=== c3.dabble1
dabble: Do not move! ...You moved.
? What are you painting?
- What is it?
  dabble: The view. I do it every day. The same view, the same hour, the same stool. People say, why? And I say, it is never the same view.
- I was already moving.
  dabble: Everybody always is. It is a dreadful time to be a painter.
@if cutdone
dabble: I have got the other half in here. In my head. I sat over there for nineteen years. I shall need a great deal of blue.
@else
dabble: They say that it might not be here in the winter. So I am getting it down, all of it. I shall run out of blue, and I have run out of white.
@end
dabble: Bring me chalk, and cornflowers, and I will do the four of you. I can see that you are the sort of people that somebody is going to want a picture of.
@quest portrait
=== c3.dabblewait
dabble: White is chalk, and there is a whole hill of it to the north. Blue is cornflowers. Everything else I can do with onions.
=== c3.dabble2
@take chalk 4
@take cornflower 4
dabble: Stand there. Closer. You do not have to look brave. Look like you did a minute ago, when the small one with the blades was telling you about the bun.
* It takes an hour. Pip's nose itches. Brindle hums. Snips does not blink once, and has to be told that it is allowed.
@picture portrait
* There you are. All four of you. It is not a good likeness of anybody. Pip has got too many elbows. But it is just exactly how it felt.
snips: I am in it.
dabble: Of course you are in it.
snips: No. I mean that I am in the MIDDLE.
@picture none
dabble: I will keep it safe. You come back and get it, when it is all over. That is what it is for. A picture is a sort of a promise to be somewhere again.
@done portrait
=== c3.dabblechat
dabble: The light is going. It always does that.
=== c3.dabblecut
dabble: I have painted the theatre, and the fountain, and the green house with the crooked chimney. I put the washing out on the line. It was a Monday. I am standing the pictures along the edge, facing this way, so that people can go to their own window and look out.
dabble: It is not the same. But it is the right size.

=== c3.forks1
@if ballopen
pleat: Before anybody goes to another ball, one would like to raise the matter of the forks.
@else
pleat: You are coming to the ball. In... that. And one supposes that you will be eating. One would like to raise the matter of the forks.
@end
? Forks?
- How many are there?
  pleat: NINE.
- I have got a spoon.
  pleat: One does not wish to know what you have got.
@quest forks
pleat: Attend. This one is for fish. This one is for the other fish. This is for salad, and this is for salad that one does not care for. This is for cake. This is for taking somebody else's cake. This is for pointing. And this one is to be left alone, so that the others have something to look up to.
pip: That is eight.
* There is a ninth. It is long and gold, with only two prongs, and it lies by itself at the top.
pleat: That one... is also a fork.
? What is it for?
- What is it for?
  pleat: It has always been there.
- You do not know!
  pleat: One lays it OUT. For thirty-one years, one has laid it out. One has never... It was old Queen Fennimore who had it made. I did not like to ask her.
@set forklesson
* He looks at the fork. It is the look of a person who has lain awake about it.
=== c3.forkswait
pleat: If ANYBODY in this palace knows, it will be the kitchen. I can not very well ask the kitchen.
=== c3.forks2
ladle: The ninth? The long one? Oh, bless him. He has never asked. We have had a bet on it down here since before my time.
? What is it for?
- Is it for snails?
  ladle: Snails! She would never. She had one that was a colonel.
- Please. He does not sleep.
  ladle: Go on, then. But shut the door.
ladle: That crown weighs next to nothing, but it itches. It itched old Fennimore half mad. And a Queen can not put her hand up in the middle of a dinner and have a good scratch. So she had that made. Two prongs. Right up under the band. She would look so THOUGHTFUL.
ladle: And everybody else at the table, poor lambs, picked up theirs, and wondered what it was for.
@set ninthfork
ladle: The young one uses hers as well. She says that it is like there was something written in there that wants to get out.
=== c3.forks3
pleat: Well? No. Do not tell me. ...Do tell me.
? What do you say?
- It is for scratching under the crown.
  * There is a very long silence. You can see thirty-one years of dinners going past behind his eyes.
  pleat: She looked at me. Once, at the soup. Holding it. And she winked. I thought that I had imagined it. I have thought about that wink for...
  pleat: She was TELLING me.
- It is a secret. But it is a kind one.
  pleat: Ah. A kind one. Then I shall know that there IS one, and I shall not know what. Do you know, I believe I can sleep on that.
* He polishes the ninth fork, with his own sleeve. Then he gives it to you.
pleat: One has a spare. One has eighty spares. Do not use it for fish.
@done forks

=== c3.ladlechat
ladle: Two hundred for dinner, and His Lordship wants the peas in rows. I said, you come down here and TELL them.
=== c3.ladlesiege
ladle: Everybody gets soup. That is my whole plan for the siege. There is nothing that you can do to a person who has had soup.
=== c3.ladlecut
ladle: I put her biscuit out this morning. Left pocket. I had it in my hand before I thought.
=== c3.forkdrawer
* Seven hundred and twenty forks. There is one more in the back, under a cloth, with a bite out of it. Nobody wants to talk about it.

=== c3.soup1
snips: Those are scissors. In there. There is a very small one.
nib: Do not look at us. We are dangerous.
* He is about as high as your knee. He is sitting with his back against the wall, and next to him sits something with a mask, keeping a hand on his head.
snips: Has he had soup?
latch: They have had bread, and they have had water. It is what it says on the sheet.
snips: But has he had SOUP?
? Has he?
- Come on. I know where the kitchen is.
  snips: It has to have something red in it. Mine had something red in it. That is how I knew that it was not an accident.
- They were trying to kidnap somebody, Snips.
  snips: Yes. So was I. It was my third day of work.
@quest soupside
=== c3.soupwait
nib: We are not talking. We will not tell you anything. We do not know anything. That is another thing that we will not tell you.
=== c3.soup2
@take poppy 4
ladle: For the PRISONERS? The ones who stood on my clean floor and said that they were barons?
snips: One of them is very small. He is pretending that he is not hungry. You can hear it.
* Cook Ladle looks at Snips. She looks at the feet. She has got a spoon in her hand, and it is quite a big spoon.
ladle: You are one of them.
snips: Yes.
ladle: Who gave you soup, then?
snips: They did. It was my first one. I did not know that you could be warm on the INSIDE.
* The spoon goes down. Cook Ladle turns round to the stove, and it takes her a while to find what she is looking for.
ladle: Poppies on the top. A bit of cream. Two spoons. Take the good can, it keeps the heat. And you tell that small one that there is seconds.
@give soupcan
@set soupready
=== c3.soup3
@take soupcan 1
* Snips sits down on the floor, on the outside of the bars, and pushes the can through. The small one looks at it. Then he looks at the big one with the mask. The mask nods.
nib: What is it?
snips: It is soup.
nib: What is it FOR?
? What is it for?
- It is for you.
  nib: But what do I have to DO?
  snips: You have to hold it in both hands. That is all there is. I kept waiting for the other part as well.
- It is for being warm.
  nib: I am not cold.
  snips: No. I was not cold either. Try it.
* He tries it. Nobody says anything. After a while he shuffles along the wall, sideways, until he is sitting against the bars, and Snips is sitting against the other side of them, so that they are back to back.
nib: There is somebody called Nick, in the Tailor's City. He went and asked a question. A real one, with a voice at the end of it. They have put him down in the cellars, but he had already asked it, so now everybody has heard.
snips: What was the question?
nib: "Which line?" I do not know what it means. I keep thinking about it.
* You know what it means. You remember a person who only cut along the line.
@done soupside
=== c3.nib0
nib: Do not look at us. We are dangerous.
=== c3.nibearly
* An empty cell, with a blanket folded on the bed. On a nail hangs a small sign: "Back soon." It is not clear who it is about.
=== c3.nibchat
nib: I have had seconds. I have had THIRDS. The big one has taken his mask off. He has got freckles. I have known him for two years.
@if d:crown
nib: We heard it. It was ours, was it not? The latch man left the door open after, when everybody ran. We talked about it. Then we shut it again, and stayed in. Somebody might need to know where we were.
@end
=== c3.latch
latch: Quietest prisoners that I have ever had. Miss Bodkin has hemmed all the blankets. I have got one of her hankies. It is a lovely piece of work. I do not know what I am supposed to feel.
=== c3.bars
* Bars. They are quite far apart, and the prisoners are quite thin. Nobody has mentioned it.
=== c3.cellwall
* Somebody has scratched on the wall, a long time ago: "I DID NOT DO IT." Under it, in other writing: "I DID, BUT THANK YOU."

=== c3.guild1
ratchet: Yes? Deliveries at the back. Complaints at the... at the other back.
pip: I am Pip.
* Every hammer in the hall stops.
ratchet: Pip who?
pip: Pip of Reedwick. I write to you. Every month. I have got all your answers here. They all say the same thing. They say...
ratchet: "When you are older".
? Pip has gone a strange colour.
- They have been waiting for three years.
  ratchet: So have we.
- Is Pip old enough yet?
  ratchet: Let me see your hands. ...Burnt. Glued. That one has been in a hinge. Those are not young hands.
ratchet: There is a test. Everybody does the test. Five pieces of old steel and three griffin feathers, and you have got until I have finished my tea. I do not say what to make. That IS the test.
pip: What if I make the wrong thing?
ratchet: Then we shall see what sort of a wrong thing you make.
@quest guildtest
=== c3.guildwait
ratchet: Five of old steel, there is plenty in the ground out west by the Low Hill. Three griffin feathers. She drops them. Wait until she has dropped them.
=== c3.guild2
@take oldsteel 5
@take griffeather 3
* Pip puts the steel on the bench. Then the feathers. Then Pip stands there, and the tea steams, and nothing happens.
pip: I can not think. I can ALWAYS think. I have got nothing in my head, it is all just WHITE...
? What do you say?
- What is broken?
  pip: What?
  * It is only that you have seen them do this before. They do not make things. They mend things. Sometimes the thing is just not there yet.
- What does Snips need?
  pip: Snips? Snips has got... They walk twice as far as anybody. They never say. They have got such little FEET.
* Then there is a noise, and the tea jumps, and you can not see Pip any more, only elbows.
@sound gears
@wait 0.6
* It is a small thing with feathers on it, and a spring. You put it under your heel. It gives a little push, just when you were going to be tired.
snips: It is for ME?
* Snips goes once round the hall. Then once more, not touching the floor very much.
* Mistress Ratchet puts down her cup. She turns it over, to show that it is empty. It has been empty for some time.
ratchet: Come over here. There is something that you had better see.
* She takes you to the back wall. It is covered with paper from the floor to the roof. It is Pip's paper. Every letter, every drawing, every page with jam on it. And next to each one hangs the thing itself, made, and polished, with a number on it.
ratchet: The folding ladder. The lamp that you can sneeze on. The hat for two. Three years. We have built every one. My best people fight over who gets to open the post.
pip: But you said NO. You always said NO.
ratchet: We say "when you are older" to everybody who is better than us. We were not ready for you. We were trying to catch up.
* Pip does not say one word. It has never happened before. It lasts for nearly a minute.
ratchet: Welcome to the Guild, Tinker. You are late. Your bench has been dusted every Friday.
@done guildtest
=== c3.guildchat
ratchet: The lamp that you can sneeze on has saved four barns. I thought that somebody ought to tell them that.
=== c3.guildcut
ratchet: Bridges. That is what we are drawing. How do you build a bridge to something that is not there? Everybody says that it can not be done, so I have put a sheet up on the wall, and written "PIP?" at the top.
=== c3.guildwall
@if d:guildtest
* Three years of Pip, floor to roof. Somebody has put a little brass lamp over the oldest one. It is a drawing of a toaster. It would never work. It is beautiful.
@else
* There is a curtain over the back wall. Everybody in the hall suddenly has something else to look at.
@end
=== c3.carryall
* Number thirty-six: "Barrow that goes up stairs." It goes up stairs. It is going up some now. Nobody knows how to stop it.

=== c3.hooks0
* A big book on a stand. A hook, and a name, and a hook, and a name. It is not a book that you read out of turn.
=== c3.hooks1
* THE BOOK OF HOOKS. There are forty of them on the wall, and a brass lily hangs on every hook, except for six.
* You find hook forty. O. CROAKLEY. "Out." It is still written in pencil.
* And five more. HOOK SEVEN. HOOK TWELVE. HOOK NINETEEN. HOOK TWENTY-TWO. HOOK THIRTY-ONE. After each of them somebody has written, in ink, "Last seen on the plains", and a date, and nothing after that.
brindle: Fourteen years ago. That was the first time that they came. The Guard went out, and most of it came home. He never talked about that day. He only said that the wheat had been very high.
? Shut the book?
- We will find them.
  * You take the pencil. You write "Looking" after each one. It seems the least that you can do.
- What did they do with the lilies?
  brindle: They would never have dropped them, dear. If they are out there, they are there for a reason.
@quest hooks
=== c3.hookswait
* Seven, twelve, nineteen, twenty-two and thirty-one. Out on the plains, somewhere in the wheat. "Looking", it says, in your writing.
=== c3.hook40
* Hook forty. The brass is worn thin on one side. He must have hung it up with his left hand.
=== c3.lily1
* A brass lily, on a string, round the neck of an old boundary stone. It has been hung there carefully, with a bow. On the back: 7.
* Underneath, scratched in the stone: "Ran out of road. Told the children to go on. They went on. Good."
@set lily.1
@count lilies
=== c3.lily2
* It is up on the fold, in the grass, face up. On the back: 12. Next to it, under a flat stone, there is a pack of cards, wrapped in wax cloth. It is all there except for one.
* Written on the box: "Bertil owes me four buttons. I am letting him off."
@set lily.2
@count lilies
=== c3.lily3
* It is hanging in a hedge, at the height of a child's hand. 19. Somebody has polished it. Somebody has been polishing it for fourteen years.
* A girl from the farm over the hill, it turns out, has walked by here every Sunday. She was four. He carried her as far as this hedge, and he said: "Keep going, and do not look round, and you can have my flower."
@set lily.3
@count lilies
=== c3.lily4
* It is deep in the wheat, and two of them are lying together. No. It is one lily, and one letter. 22. "To whoever finds this. I was scared the whole time. I should like that written down, because nobody ever does. I stayed anyway."
? What do you do?
- Read it again.
  * It is a good letter. You wish that somebody had given it to you when you were six.
- Write it down.
  * You write it down. All of it. You put it in the bag with the Queen's letters, so that it has got company.
@set lily.4
@count lilies
=== c3.lily5
* On the way up to the crag, on a ledge, there is a nest, and in the nest there is something that shines. 31. A jackdaw is sitting on it. She does not want to give it up.
* You trade her a button. She thinks about it. She has raised nine families on that lily. She takes the button.
@set lily.5
@count lilies
=== c3.hooks2
* You hang them up. Seven. Twelve. Nineteen. Twenty-two. Thirty-one. Each one makes a small sound as it touches the wood, like somebody putting down a cup.
* You rub out "Looking". Snips asks if they can do the writing. They have been practising. It takes a long time.
* HOME, it says, five times.
brindle: That is the first word that I taught them.
* When you turn round there is a new hook on the wall. It is at the end of the row. It is not brass yet, it is only a bent nail, and somebody has hammered it in a bit crooked. There is a card under it with a name on it. It is yours.
pip: It was me. I did it while you were not looking. It is forty-ONE. It is not instead of anybody.
@done hooks
=== c3.hooksafter
* Forty hooks. Thirty-nine lilies, and the last one is on your coat. "Out", it says, after the fortieth, in pencil, so that it can be rubbed out.

=== c3.hem1
hem: Sister Brindle. You have walked past my door twice. Rather quickly.
brindle: I was in a hurry, Mother.
hem: You have been in a hurry for forty years, child. Sit down. Do you still sing?
? Brindle has sat down. You have never seen her sit like that. She looks about eleven.
- She sings all the time.
  hem: The old ones?
  brindle: I have made up some new ones.
  hem: Ah.
- She taught Snips to read.
  hem: Did she. Out of what?
  brindle: Out of whatever there was.
hem: We are sisters of the Folded Lily. We keep the Wrapped Hill wrapped. Nine times nine, and every spring we do it again, and we sing while we do it, and we do not ask. It has been a thousand years. Nobody has ever asked, and nothing has ever gone wrong.
brindle: I used to ask.
hem: You did. You asked every day until you were nine. And then one day you stopped, and I was so pleased.
* It is very quiet. A candle ticks.
hem: Fold something for me, for old times' sake. Three things. New ones. Do not ask what they are for. Then come and look at the Book.
@quest sisters
=== c3.hemwait
hem: Three things, folded new. There is a good table at Madame Godet's. The hands know the way. That is what I always say. Then the head need not come.
=== c3.hem2
hem: Three. Very neat. And you did not ask what they were for?
? Did you?
- No.
  brindle: No. And it was EASY. That is what is the matter with it. It was the easiest thing in the world.
- What were they for?
  * It goes round the chapel like a dropped spoon. Two sisters at the back look up. One of them, very quietly, puts down her needle.
  hem: Do you know, I have no idea.
* Mother Hem looks at the three things. She turns one over. She is very old, and for a moment you can see how tired she is of being sure.
hem: The Book is on the stand. Go on, Brindle. I am going to go and see to the candles. I shall have my back turned for quite some time.
@quest sisters 2
=== c3.hemchat
hem: Good sisters do not ask. It is on the door. I read it every morning when I come in.
=== c3.hemcut
hem: In the night, when it tore, something answered. From the hill, a long way off. I heard it in the floor. I have wrapped that hill for sixty springs, and I have never told anybody that I knew that sound.
hem: You will be going there. When you do... be kind to her about it.
=== c3.hillbook0
* THE HILL BOOK. There is a ribbon round it, tied in nine knots.
=== c3.hillbook
* THE HILL BOOK. Brindle undoes the ribbon. She does it without looking. Her hands know the way.
* It is a list. A thousand springs, one after another. "Wrapped. All well." "Wrapped. All well." "Wrapped. All well."
* You turn back, and back. Near the beginning the ink is brown.
brindle: "Year nine of Ninefold. Wrapped. All well. It has stopped asking."
? She does not turn the page.
- What has stopped asking?
  brindle: A hill does not ask, dear. Hills do not.
- We do not have to read it.
  brindle: Yes. We do. I am sixty-one years old, and I have been so GOOD.
* She ties the ribbon again. She only gets as far as the third knot, and then she leaves it.
brindle: Ask me at the Hill, I said to you. I thought then that I knew what I would say.
@done sisters
=== c3.hillbook2
* THE HILL BOOK. The ribbon is hanging loose. Somebody else has been reading it. Two somebodies. There are crumbs.

=== c3.chalkman
* There is a figure cut into the hill, as long as a street. A Long Man, with a stick in each hand. The turf has been scraped away, and the chalk shines through.
@if beat.chalk
* He has been drawn in again, a little further to the left, where the view is better.
@else
* He has been lying here for longer than there have been frogs to look at him. He looks comfortable. But there is something red in the grass, by his neck.
@end
=== c3.chalk
@sound snap
* He lies down again. It takes a long time, and you can feel it in your feet. When the dust has settled he is looking at the clouds, as he always did.
chalk: It is all right. I was only getting up to see. They told me that there was a city now.
? Is there anything you would like to know?
- It is called Lilyhold. It has got four storeys.
  chalk: Four! They used to live in a puddle. Good for them.
- Go back to sleep.
  chalk: I was not asleep. I was watching the weather. It is a very long story. I am just getting to the good bit.
* Where his heart ought to be there is a small round hollow in the chalk, and in the hollow lies a piece that has come loose. He says that you can have it. He says that it grows back.
=== c3.chalkchat
chalk: Mind the daisies. That is a cloud like a boat. That was a cloud like a boat, I mean. You have to be quick.

=== c3.rare
@sound snap
* The thread snaps, and for a moment nobody moves. Then it looks at you, very clearly, once, and goes. The place where it stood has got a sort of a shine on it.
pip: Somebody ought to write a verse about that.
`);
