/* Frog Knight, chapter 7: every word of The Tailor’s City. How a scene is written is explained in tale.js. */
'use strict';
globalThis.FK.addScenes(String.raw`
=== c7.northshut
* The road goes on north, off the grass, and up. You can hear rain up there. It is not raining here. Everybody agrees that there is something to finish in Stoneroot first.

=== c7.tinroad
@chapter 7
@title The Tailor's City
@if n:gatetop
@quest gatetop
@end
* The grass stops, and the mountains begin. They are made of tin. They have been bent, and hammered, and bent again, and it is raining on them, and it sounds as if somebody were emptying out a drawer of spoons, very slowly, for ever.
pip: IT RINGS! The whole mountain RINGS! Listen! That one is a C!
cobble: It is very bright. Is it a rock? It is a sort of a rock. Good morning.
* Snips has not said anything. They are standing at the side of the road, with the rain running down both of their blades, and they are looking at a corner.
? You wait.
- Do you know this road?
  snips: I ran down it. I fell over at that corner. I have still got the dent. I thought that if I stopped I would go back.
- Shall we stop for a minute?
  snips: No. If we stop, I will go down it again. I am quite quick at going down it.
snips: It is not a bad place. That is what nobody is going to believe. I kept trying to think of how to say it, all the way up. There will be a lot of them, and they will be going home with their shopping.

=== c7.welt
welt: Cab, sir? Madam? All of you? I can do you a very nice cab. I can not do you a horse.
? Why not?
- Where is your horse?
  welt: Up at the gate. I drove a young lady up, a week last Thursday. Green shoes. She asked me how I was. I have been driving for thirty years. I did not know what to say. I said "twopence".
- Is something wrong?
  welt: I was told to come home, and the horse was told to wait. So I came home, and the horse waited. I went up on Friday with his oats. There was a bit of red on him that I had not put there. He would not let me near.
welt: He has never been any trouble. He had a good cry once, at a brass band.
=== c7.weltafter
welt: He came down by himself. He wiped his feet. He has eaten everything that there was, and now he is standing with his nose in my neck, and I can not really move, and I do not really want to.

=== c7.tinview
* You can see all of it from here. The Wold is a grey blanket, and there is a very large person sitting on it with a hand flat on the ground. After that there is a smudge of green that may be a wood, and a line of blue that is certainly the sea.
* And there are the holes. They are white, and they have very neat edges. From up here they have a shape. You wish that you had not seen it.
=== c7.rainlisten
* Ting. Ting-ting. Tang. You stand still, and after a while it is nearly a tune, and after a while longer it is four notes.
@if with:brindle
brindle: I know, dear. I hear it in taps.
@end
=== c7.cabdoor
* A black cab, with a good lamp on each side. There is a small brown paper parcel on the seat. "For the horse. Two apples. Sorry it is taking so long. L."
* It has been opened. There are no apples in it. So that is all right.

=== c7.gateshut
* It is the biggest gate that you have ever seen, and there is a horse in front of it.

=== c7.cab1
@cam cabhorse
* There is a cab in front of the gate, a black one, with its lamps lit. In front of the cab there is a horse. He is the size of a haystack. He is standing exactly where the sign says, and the rain has worn two clean stripes down his nose.
horsefree: Are you the fare?
? What do you say?
- No. We are looking for her.
  horsefree: Young lady. Green shoes. She said, "I shall not be long, would you mind waiting?" I said that I would not. That was last week.
- How long have you been here?
  horsefree: It was a Thursday. It has been several other things since.
pip: There is thread on him. It goes right round. It goes in under the GATE.
horsefree: Somebody came out and put that on. So that I should not wander off. I was not GOING to wander off. I am a CAB HORSE. It is the whole of the JOB.
* He stamps. All the way up the mountain, the tin rings. The thread has gone tight, and he is not looking at you any more. He is looking at something behind you, that is not there.
horsefree: I have been TOLD to WAIT. You are not the FARE. You will have to STAND BACK, please.
@cam me
@battle cabhorse

=== c7.cab2
@heal
@sound snap
* It snaps, and it goes back in under the gate, like a tongue.
* The horse stands there. He lifts up one foot, and he looks at it, and he puts it down again in exactly the same place.
horsefree: I would have waited ANYWAY.
? Nobody knows what to say.
- We know that you would.
  horsefree: Nobody ASKED. It is not that it was tight. It is that somebody thought that it was NEEDED.
- You can go home now.
  horsefree: No. She said that she would not be long. I am going to stand here. But I am going to stand here because I LIKE her.
* He shakes himself, and everybody gets wet.
horsefree: She went in there. She knocked first. You might tell her that I have still got the meter stopped.
=== c7.horse
horsefree: I am waiting. Do not mind me. It is a very different feeling, when you do it yourself.
=== c7.horseafter
horsefree: I heard her laugh. All the way down here! I knew it was her. I have put my ears straight.

=== c7.hinge
hinge: Afternoon. Keeper of the Gate. Forty years. Mind the step.
=== c7.hinge1
@face hinge s
hinge: You have moved the horse. I did wonder when somebody would. I have been giving him my sandwiches.
* The gatekeeper is small, and oily, and bends in the middle when he talks. Behind him the gate goes up, and up, until the rain hides it.
? You look at the gate.
- How do we open it?
  hinge: You push it.
- Is it locked?
  hinge: Locked? No. There is no lock. There never was one. Have a look.
pip: There is NO LOCK. There is just a big plate where a lock would GO.
hinge: Forty years I have stood here, and not one person has tried it, from outside. They look at it, and they go home and sharpen something. I said to the Ministry, we ought to put up a notice. "Open." They said that it would only confuse people.
hinge: Now, I have got the cataracts, in both pivots. What I see is a party of six, in from the country, with no hats on. You will want to do something about that. People will stare. Go in by the steps, and up the first street on your left, and there is a shop.
snips: ...Thank you, Mr. Hinge.
* The gatekeeper stops bending.
hinge: I know a voice like that. It used to ask me why the gate went "eee". It went past me one night in the rain, going down. I did not see a thing. I have got the cataracts.
@next gatetop
=== c7.hingeafter
hinge: They all came through on Sunday, to look. Families. They stood about on the step, and they said, "It was open the whole time?" I said yes. They went in and out of it. One old gentleman did it eleven times.

=== c7.city
@done gatetop
@title Shearhold
* You had thought that there would be fires. You had thought that there would be a great deal of iron, and somebody shouting.
* It is a town. The lamps are coming on. There is a smell of ironing, and onions, and every window has a yellow blind. Somebody is practising the piano. They keep getting stuck at the same place.
* There are hundreds of them. They come down the hill with their collars turned up: tall ones and short ones, garden shears, nail clippers, an old pair on a stick. They have got shopping.
* "Evening," says somebody, and lifts his hat to you, and goes by.
@wait 1
pip: He said EVENING.
* There is a house quite close to you, and the blind is not all the way down. You can see a small bed. Somebody is folding the blanket: in half, and in half again, and then the last corner over, very softly, so that it will not wake anyone.
? You look at that for a while.
- They do know how to do it.
  brindle: Yes, dear. I am looking at her hands. I could not have done that corner better.
- I do not know what I thought.
  salla: I know what I thought. I drew four maps for it. I never drew any WINDOWS.
snips: They tell them that it does not hurt. That is all. They tell them that it is only paper. Nobody here has ever MET any.
* A small pair on the other side of the street has stopped. It is pulling at somebody's coat, and it is pointing at Pip's feet.
snips: Hats. Now. This way. Walk as if you were late for something nice.
@quest measure

=== c7.coalshut
* A coal hole, with an iron lid. It is bolted from underneath.
=== c7.towershut
* The Clock Tower. There are two soldiers painted on the door, one on each side. You stand there for a moment before you notice that the one on the left has blinked. Perhaps another time.
=== c7.wareshut
* The Warehouse. There are no windows in it. "DELIVERIES ONLY," it says, and "SIGN FOR EVERYTHING". It is not a door to open without a reason.

=== c7.hatshop
* It is warm, and it is full of hats. They are on stands, and on hooks, and on each other. In the middle there is a round person with a great many pins in her front and no expression on her face at all.

=== c7.bobbin1
@face bobbin s
bobbin: We are shut.
* She looks at you. She looks at Pip, and at Brindle, and at a newt with a bow, and at a large pebble that is trying to stand behind a small curtain. She looks at twelve wet feet, and at what they are standing on.
bobbin: Arms up.
* She has a tape measure out. You did not see where it came from. She goes round every one of you, and she writes it down, and she does not say "what are you", and she does not say "how did you get in". Scissors go by. There is chalk in the air.
@wait 1
* By the time that the kettle has boiled, there are six coats, and six hats, and they are very tall.
bobbin: There. Nobody in this city has ever looked under a good hat. Keep it straight, and nobody will look twice. Keep it crooked, and somebody will want to help.
@give tallhats
@set coats
? You had thought that she would ask something.
- Are you not going to ask who we are?
  bobbin: I have measured you, dear. I know who you are. You have not been sleeping, and that one has grown two inches since somebody last let down his sleeves.
- Why are you helping us?
  bobbin: I sell hats. You had none.
* Then she does ask something. She asks it to the pins, not to you.
bobbin: They say that it does not hurt them. The paper people. I have sold hats to the gentlemen who say so, for thirty years. They never look in the mirror while they are saying it. ...Does it?
? It is very quiet in the shop.
- They go flat. They are still there. They can hear you.
  bobbin: They can HEAR.
- I do not know. My teacher has not told me yet.
  * She waits. You tell her about the fire in the hall, and about who is lying in front of it, and that somebody dusts him.
bobbin: I see. I had thought that it would be something like that. One does think it. And then somebody comes in and wants a ribbon.
* She sits down, quite suddenly, on a hatbox. Somebody small has come out from behind your coat.
snips: Hello, Mrs. Bobbin. You did my hat. When I was four. It had a duck on it.
* The hatbox goes flat.
bobbin: They told us that you had come to pieces.
snips: No. I have only got one loose screw. It has a letter behind it.
* She does not say anything. She puts the hat straight on Snips's head. It was straight already. She goes on putting it straight for some time.
bobbin: Now. You did not come up here to be measured. Who have you lost?
? You tell her.
- The Queen of Lilyhold. She came for tea.
  bobbin: Green shoes. Yes. The whole street saw her go up. She said good afternoon to my CAT. She has not come down.
- Everybody, really. But the Queen first.
  bobbin: That is the right way round. One at a time, or you drop them.
bobbin: Do not ask where she is. Nobody will tell you that. Ask about the butter. Ask somebody who counts, and somebody who goes round at night, and somebody who listens. And when you meet a gentleman with a lamp, STAND STILL. They only look at what is moving.
@next measure
=== c7.bobbin2
bobbin: Somebody who counts, somebody who goes round at night, and somebody who listens. That is Placket, on the square. That is young Taper, with the lamps. And it is Mr. Buckram, at the Box.
snips: ...Oh. I had hoped that it was not going to be him.

=== c7.as1
placket: Good evening. One party of six. Six hats. Twelve, er, feet. What can I get you? Everything is counted.
? What do you ask about?
- Butter.
  placket: BUTTER. Do not talk to me about butter. I have had the same order from the Clock Tower every week for forty years. One loaf. Dry. And now, all at once: butter. Jam! A LEMON! It has thrown my columns out.
- Has anybody ordered anything strange?
  placket: How did you KNOW? The top of the Clock Tower. Forty years of dry toast. And then, a week last Thursday, butter, and "what kinds of jam are there". I did not know how to enter it. I have had to start a page.
placket: It is two breakfasts. I have counted it four times. He has got somebody up there who eats breakfast.
@set as.1
@count askedcity
=== c7.as2
taper: You are standing under my lamp. You can stay, if you like. It is a good one.
* It is a very small lamplighter, with a very long pole. It is not really possible to tell whether the pole is holding up the lamplighter.
? What do you ask about?
- The lamps at the top of the tower.
  taper: I can not do those. Nobody is allowed. He does his own. There is always ONE. I look at it last thing, because then I know that I have done all of them. And now there are TWO.
- Have you seen anything new?
  taper: There are two lamps now. Up there. Behind the clock. There was always one. I was so surprised that I went home without my pole.
taper: It looks nicer. It looks like somebody's house. Nobody has said anything. I think that everybody has seen it, and I think that they all think that they are the only one.
@set as.2
@count askedcity

=== c7.school
@title The Box
* It is one long room, and it has a lid. You had thought that Snips meant it as a way of speaking. There is a real lid, as big as a roof, propped open with a pole, and there is some writing on the inside of it.
snips: It is smaller. It used to be as big as anything.

=== c7.as3
@face buckram s
* He is thin, and stiff, and very upright, and there is chalk on both of his cuffs. He is holding a book. When he sees the smallest of the hats he puts it down on a desk that is not there.
buckram: We are not... visitors are on Sunday. Sunday afternoon. I do not think that I... Would that one mind taking off its hat?
* Snips takes off the hat.
snips: Good evening, Mr. Buckram.
buckram: You have a dent.
snips: I fell over. At the corner.
* He nods. He goes on nodding.
buckram: I wrote it in your report. I had forty reports to do. "Not sharp, but kind." I have thought about it every day since. Not about the "kind". I have been thinking about the "but".
@wait 1
? Snips is looking at the floor. You ask about the tower.
- You are somebody who listens. What have you heard?
  buckram: I have heard somebody LAUGH. A week last Thursday, at ten past four, at the top of the Clock Tower. The whole class put down its pencils. I told them that it was the wind.
- Have you heard anything from up there?
  buckram: There was a laugh. It was a Thursday. It was ten past four, and I know that, because nobody did any more sums. I told them that it was the wind. They did not believe me, and they were quite right.
buckram: A lady's. And then, a good while after, there was another noise. It was very rusty. I think that it may have been somebody else, trying to remember how it is done.
@set as.3
@count askedcity

=== c7.bobbin3
bobbin: Two breakfasts. Two lamps. And somebody laughed. So she is at the very top, behind the clock, and she is alive, and she likes jam.
pip: Then we go up!
bobbin: Then you do not. There are four hundred wheels in there, and they all turn, and not one of them will stop for a child. There is only one pair in this city that ever took a delivery all the way up. And he is under the Ministry, in the cellars.
? Who is that?
- Who is he?
  bobbin: A sergeant. Twenty-six years in the service, and never a crooked edge. He walked in through the gate in the summer, all by himself, and went up to the Ministry, and asked a question. They locked him up before he had got to the end of it.
- What did he do?
  bobbin: He asked something. In front of people. "Which line?" That is all. They put him under the floor for it. And do you know, the whole city has been going about ever since, wondering what the answer is?
me: Nick.
snips: The one with the PEGS?
bobbin: They watch the doors. They do not watch the roofs. Nobody here has ever looked UP; it is bad for the neck. Go up by my attic, and take the washing lines, and find the big chimney, the one that does not smoke. It goes all the way down.
bobbin: And DUCK. Wednesday is sheets.
@done measure
@quest whichline
=== c7.atticshut
* There is a ladder, and a trapdoor, and a cold little wind. "That is the attic," says Mrs. Bobbin, without turning round. "You have no business in it. Yet."
=== c7.bobbin4
bobbin: Up the ladder. The washing lines will take your weight. They take Mrs. Gusset's curtains.
=== c7.bobbin5
bobbin: So he is out, and the rest of them as well. They came down my ladder, one after another, and every one of them wiped his feet and said thank you. I have been told all my life that that man had no feelings. He noticed my edging.
=== c7.bobbinkeys
bobbin: I went up. I thought that somebody ought to. I asked him for his keys, and he gave them to me, and I did not know what to say, so I told him that his collar was crooked. It was. It is the first time.
=== c7.bobbinafter
bobbin: I am making hats for frogs. Nobody ordered them. They have to be wide at the top, because of the eyes. I have got eleven done, and then I had a little cry, and now I have got twelve.
=== c7.hatrule
* A small card, in a frame. "A GOOD HAT HIDES NOTHING. IT ONLY MAKES PEOPLE TOO POLITE TO MENTION IT."

=== c7.roofs
@title Over the Roofs
* You put your head out, and there is a second city. It is all slates, and chimneys, and washing. Nobody lives in it but pigeons. A long way down, in the cracks, there are small yellow lamps going along, and each of them is somebody with a dog.
snips: This is where I used to come. If you stand here and somebody looks for you, they look everywhere except up.
cobble: What is that?
pip: It is a washing line. With a BASKET on it. For the pegs. It goes right across to the next... oh. Oh, we are NOT.
snips: You hold on to the sides. And you keep your head down when the sheets come.
pip: We ARE! We ARE!

=== c7.line1
* It is a laundry basket. It has got two little wheels on the top, and it has been made for pillowcases. Everybody climbs in. It goes down a good deal. It does not go down all the way.
@if with:cobble
cobble: I am holding my breath. Does that make me lighter?
@end
* In front of you there is a street's worth of nothing. When the wet sheets come, get your head down.

=== c7.roofview
* There is a window down there, over the street, with somebody in it. They are ironing. They hold up a very small shirt and look at it with their head on one side. Then they do the collar again.
=== c7.windowbed
* A skylight, and a room with three beds. There is a voice: "...and then the big bad frog said, I will huff, and I will puff..." "That is a WOLF." "Is it? It has been a frog since I was little." There is a pause. "What did frogs ever do?" "...Do you know, it does not say."
=== c7.towerview
* From up here you can look right up at the clock. It has got a face as big as a village pond, with a light behind it. There are two shadows on the glass. One is very large, and it sits quite still. The other one is small. It is standing on a chair, and waving its arms about. It seems to be telling a story.
@if d:holdplace
* It was there on Thursday. There is only one shadow now.
@end

=== c7.cellars
@title Under the Ministry
* You come down in a heap of old coal, one after another. It is dry, and clean, and there is a number on everything. A long way off somebody is walking up and down, with a lamp.
snips: When he looks at you, do not MOVE. They only see what is moving. Mrs. Bobbin says that it is the same with husbands.
salla: And if he catches us?
snips: He will be very polite, and walk us back to the chimney. They ARE polite. That was the worst of it.

=== caught.0
watchman: Now, now. You should not be down here, should you? This way, please. Mind the step.
=== caught.1
watchman: Lost, are we? It is a big place. I got lost myself, my first year. There you are. Off you go home.
=== caught.2
watchman: I thought that I saw something move. And I was right! I do like to be right. This way, sir, madam, and, er. This way.
=== caught.3
watchman: It is always the same with the young ones. If you had only stood still, I should have taken you for a hat stand. I generally do.
=== caught.4
watchman: You again, is it? I will not put it in the book. There is a form, and it is four pages, and my feet hurt.

=== c7.cheesenote
* A piece of paper, pinned up where the cheese was. It is in very small writing. "Dear Madam. We do not want to. It is the thread. The Gouda was a little dry. Yours, the Rats."
=== c7.guardtalk
* There is a lamp on a nail, and two voices round the corner. "So what did he ask, then?" "Which line." "Which line what?" "Just that. Which line. I have been thinking about it." "And?" "Well. I have been cutting along them for thirty years." "And?" "...I do not know who DREW them."

=== c7.nick2
nickcell: Mind the line. It is only chalk.
=== c7.nick1
@face nickcell s
* There are bars, and there is chalk on everything. Somebody has drawn a pond on the wall. It is not at all a good pond. Next to it there is another one, and it is better, and next to that there is one that is really quite wet.
nickcell: No, Treadle. You are looking at the chalk. Look at the POND. Begin where it... Yes. What is it? It is not soup time.
* He turns round. He has lost his hat, and there is a piece of chalk behind his rivet. He looks under yours.
nickcell: ...From the pond. East side. From the blue house.
? What do you say?
- You asked your question.
  nickcell: I did. I walked home, and I stood on the big carpet, and I asked it. "Which line?" There are two sides to a line. I had been cutting on the left. Nobody had ever told me who was on the other one.
- We have come to get you out.
  nickcell: That is very correct of you. I can not go.
nickcell: They did not answer, you understand. They all looked at Baron Trim. He said, "Sergeant, you are tired." I was not tired. I have never been so awake.
pip: Come ON, then! We have got a chimney!
nickcell: There are eleven of us. Treadle sews, and she left one seam open. Toggle would not do up the Hedger's gate. They are all in here because of ONE thing, each. I am teaching them to draw. I shall not go until I can take everybody. I have counted them. I do not intend to lose a peg again.
? You look at the bars.
- Then we will take everybody.
  nickcell: Yes. I had hoped that you would say that. I did not want to put it in writing.
- Where are the keys?
  nickcell: I was coming to that. I have drawn a plan.
nickcell: The keys are in the store room, at the end, on the right. On a hook, on a tailor's dummy. Do not look away from it.
snips: Why not?
nickcell: Because it was the third one from the left on Monday.
@next whichline
=== c7.treadle
treadle: I left one seam open. On a sack. I thought that somebody in it might want to breathe. He has drawn you, you know. All of you. You are the third one from the door.
=== c7.cellmate
toggle: I would not shut a gate. It was a perfectly good gate. I just thought, there is a deer. That was the whole of it. There is a DEER.
=== c7.cellwall
* The wall is covered with chalk. There are ponds, and trees, and a dog, and a large number of hands. In the corner there is a very straight drawing of a fire, with somebody lying in front of it, and a line going round him. Somebody has rubbed out the line, and drawn it again, and rubbed it out. There is a hole in the plaster.

=== c7.dummies1
* A long room, full of coats. In the middle there are some tailor's dummies, on their wooden feet. They have no heads, and no hands, and they are standing very still.
pip: There is the key. On that one. It is only a dummy. ...Why is everybody whispering?
snips: Do not look away.
* You do not look away. It is just that something drops, behind you, and everybody looks round. It is a button. It rolls about for a bit, and it lies down.
* You look back.
salla: How many were there?
pip: ...Five?
* There are seven. And there is one of them quite close to you, and it is leaning.
@battle dummies
=== c7.dummies2
@heal
@sound snap
* They all fall over, at once, in a row. The thread goes off down the drain. And then, one by one, they get up again, and they bow. It is a very good bow. It has to be; it is the only part they can do.
brindle: I think that they only wanted somebody to try something on.
@give cellkeys
* You take the keys. The one that had them holds out a sleeve, and pats you, and brushes something off your shoulder.

=== c7.nick3
@face nickcell s
* There are eleven locks. Nick watches you do all of them. He does his own himself. Then he goes back, and he shuts it behind him, neatly, and he hangs the key up.
@set nickout
nickcell: I have had time to think. I know the answer. It is very simple. I am a little ashamed.
? "Which line?"
- Which line is it?
  nickcell: The same one.
- You do not have to tell us.
  nickcell: I should like to. I have not had anybody to tell. It is the same one.
nickcell: I drew them. Every cut in the marsh, and some of the wood. I have got all of it in here. I know where every piece came FROM.
nickcell: You cut along the line. And if anybody ever wanted to put it back, if anybody had some thread, and did not mind about it showing, then it would be along the line. It is the same line. It always had two sides.
@wait 1
* He gets something down from over the door. It is his ruler. He has been sharpening the one edge of it on the step, all summer.
nickcell: I have no more use for it. I draw by hand now. They come out crooked. You have no idea how much I like it.
pip: Where did they all GO? The pieces?
nickcell: The Warehouse. On the upper terrace. I have delivered there. You ring, and the door opens, and nobody signs. Twenty-six years, and nobody has ever signed for anything. I ought to have wondered. I shall take these people home, and then I am going to wait for you at the clock. I owe it a question as well.
@done whichline
@quest tissue

=== c7.warehouse
@title The Warehouse
* You had expected a heap.
* It is a room as long as a street, and it is perfectly clean. There is tissue paper on the floor, as white as milk, and as deep as snow. On either side there are rooms, with no doors. And in the rooms there are pieces of the world.
pip: That is... that is OURS. That is the bit with the two willows. I fell out of that one!
* There is not a leaf bent. Somebody has been watering it.
brindle: He has packed them in tissue. Look at the corners. You only do that with something that you... oh, dear.

=== c7.label1
* A paper label, with a string, in a very careful hand. "MARSH. One strip. It is the shape of a shoulder. Sounds: frogs (none at present), one duck. Water on Mondays. DO NOT PUT ANYTHING ON TOP."
? You look at the two willows.
- That is not "one strip". That is where we live.
  pip: He has written down the DUCK.
- He has looked after it.
  pip: I do not want him to have looked AFTER it. I want to be ANGRY. It is very difficult when somebody waters it!
@if !lb.1 q:tissue=1
@set lb.1
@count labels
@end
=== c7.label2
* "WOOD. One hand, the left. It talks. It has asked several times where the rest of it is. I have said that it will not be long. It repeats that back to me at night."
* You listen. Very quietly, all of the leaves are saying, "It will not be long. It will not be long."
@if !lb.2 q:tissue=1
@set lb.2
@count labels
@end
=== c7.label3
* "FIELD. Two pieces. For the coat. It is exactly the right yellow. I had forgotten that there was a yellow like that. I sat with it on Tuesday."
* There is a chair next to it. It is as big as a barn door, and somebody has worn two hollows in the tissue, where their feet go.
@if !lb.3 q:tissue=1
@set lb.3
@count labels
@end
=== c7.label4
* "A WARM PLACE. One, round. For the middle. It must not go out. I come down at two, and at four, and blow on it."
@if with:salla
salla: At two and at four. In the MORNING. I have met captains who did not look after a whole ship like that.
@end
@if !lb.4 q:tissue=1
@set lb.4
@count labels
@end
=== c7.label5
* "SEA. Round. For breath. It goes in and out by itself. I do not know how it does it. I have stopped asking, and I just sit here."
* And underneath, much smaller: "Do not wake it."
=== c7.streetdoor
* A green door, with a lamp on each side. You know this street. It is the one behind the baker's. You knock, and you wait, and there is nobody in. They were all at the other end of town, for a pie. There is still a bowl of something on the step, for the cat.
=== c7.streetbowl
* There is a cobblestone with a name scratched into it: BARLEY WOZ HERE. Somebody has put a small paper flag next to it, as they do in museums. "Original," it says.

=== c7.ware2
@face taperware s
* Somebody very small is sitting at the edge of the sea with their boots off. There is a pole lying next to them.
taperware: Do not tell. I am not supposed to be in here. I only came in because the lamps were on, and nobody had asked me to do them. I come every night now.
? You sit down.
- What are you looking at?
  taperware: It BREATHES. Put your hand on it. Go on. It does not mind.
- We will not tell.
  taperware: You can put your hand on it, if you like. It breathes.
* You put your hand on it. It comes in, over your fingers, and it waits a bit, and it goes out.
taperware: They told us that it is only paper. That you can not hurt paper. I said, but it is BREATHING, and my teacher went red, and my mum said, eat your tea. And you have got wet feet, and webs in between. I saw them, the first night, under my lamp.
@wait 1
taperware: You are one. Are you not?
? There is not much point in the hat.
- Yes. I am a frog.
  * You take it off. Taper looks for a long time. Then Taper takes off a cap, as well, to be polite.
- I am.
  * Taper looks at your hands. Taper holds up a hand, next to yours. It has not got the same number of anything.
taperware: You do not look as if you had a long knife in your teeth. It is in the song. There is a song.
snips: There is always a song.
taperware: Somebody is building something. Every time I come there is a bit less in here. It is up there, in the big book on the desk. I can not read the joined-up ones. Will you tell me what it says? I would rather know. I do not think that it is going to be nice.
@next tissue

=== c7.ledger
@if q:tissue=3
* It is a great flat book on a desk, and it has got every cut that was ever made in it. There are two kinds of writing. One is large, and careful, and presses too hard. The other one is small and gold and very neat.
* "MARSH. Received. I hope that they were not too frightened. E. S." And after it, in gold: "Noted. Filed. T."
* "WOOD. Received. It is asking for its mother. E. S." "Noted. Filed. T."
* "LILYHOLD." And there the large hand has crossed the whole line out. It has crossed it out three times. "No. There are PEOPLE in that. I do not need it. I will do without a face. E. S."
@wait 1
* And under that, in gold: "One can not leave a job half done. Reinstated. T."
? Nobody says anything.
- He said no.
  salla: He said NO. And somebody told everyone that he had said yes.
- Who is T?
  snips: T. Baron TRIM. He does everything. He does the trains. Everybody says, what would we do without Baron Trim?
* You turn to the last page. There is an order on it, and it has not been filed at all. It has been put in the book as you put in a flower.
* "One room, with a window, where nobody is in a hurry. I do not need it cut. I only want to know where there is one."
@give order7
taperware: It is not for a coat, is it? All of this. It is a person. He is making a PERSON.
* You had not been going to say so. Taper has worked it out from the shoulder.
taperware: You can not MAKE somebody. I have tried it. When my gran... I used all of her clothes, and a broom. It does not say anything back.
pip: We are going up there. Right up. Now.
taperware: I will put the lamps on for you. All of them. Then you can see where you are going. I do not care if it is not time.
@done tissue
@quest neverlate
@else
* A great flat book on a desk, with two kinds of writing in it. Every cut that was ever made is in here. You have the feeling that you should look at the things first, and at the book after.
@end
=== c7.warehouse2
@title The Warehouse
* There is nothing in it. There is only the tissue, and the marks where things were.
=== c7.wareempty
welt: I only came to see. They said that it was all in here. ...It is very clean, where it stood. Look at that. You can see where there was a duck.

=== c7.namebook
@if q:flatwall=1
* It is a small book, and it is not in the gold hand. "People who were on the line. I have asked for their names. Nobody knew. I have written what I could."
* "An old one with a brooch. Would not move. Left where he was. I was glad." "A green one, with a pie. Left where she was." "One in a tall wood hat, leaning on a fork. Brought by mistake. He was stuck to a gate."
* You read that one again. There is a line under it: "He has a kind face. I have sent him to a man with a fire, because he looked cold. I do not know if they can be cold."
me: A wood hat, and a fork. That is somebody's gardener.
pip: From Mossgrove! Burl said that his brother was late! He said it every DAY! His name is Gnarl!
@next flatwall
@else
* A small book. "People who were on the line," it says. "I have asked for their names. Nobody knew. I have written what I could."
@end
=== c7.flatsrow
* There is a shelf here, with soft paper on it, and a low rail, so that nobody could fall off. It is empty. There is a label. "For anybody who is brought here by mistake. This side up. Talk to them."

=== c7.clock1
@title The Clock That Is Never Late
* TICK. It comes up through your feet. There are wheels above you, and wheels below you, and wheels with other wheels inside them, and there is no floor to speak of. There are only some places where a floor will be, if you ask it.
pip: Oh, this is the best thing that I have ever SEEN. Do not tell anybody that I said so. I am still furious.
cobble: TICK. ...TICK. It is like Dad's heart. But it is worried.
=== c7.wheelsign
* "TURN THE HAND WHEEL AND THE FLOOR WILL COME ROUND. It can not be in two places at once. Neither can you. By order, T."
=== c7.clock2
* TICK. It is much louder up here, and there is something else in it. Between one tick and the next, somebody is saying "ow".
=== c7.ogreshut
* There is a small stair, behind somebody very large. He has his back against it. He does not look as if he had chosen to.

=== c7.ogre1
@cam clockogre
* He is sitting among the wheels, with his knees up by his ears, and he has got both of his hands over them. He is made of old stones, with brass where the stones have worn through. There is a red thread round his wrist, and it goes up to the hammer of the bell.
ogrefree: ...eleven million, six hundred thousand and two. Eleven million, six hundred thousand and three. Ow.
? You have to shout.
- ARE YOU ALL RIGHT?
  ogrefree: WHAT? I CAN NOT HEAR YOU. IT IS THE TICKING.
- CAN WE GET PAST?
  ogrefree: WHAT? NO. I HAVE GOT TO DO THE BELL. IT IS NEARLY... OH NO. IT IS NEARLY THE HOUR.
pip: He lives in the CLOCK. They have tied him to the... he has to ring it HIMSELF!
* High over your heads something goes "clunk". The ogre looks up at it. You have never seen anybody look at anything like that.
ogrefree: I ONLY WANTED IT TO STOP FOR A MINUTE! WHY WILL NOBODY LET IT STOP?
@cam me
@battle clockogre
=== c7.ogre2
@heal
@sound snap
* The thread goes, and whips up into the dark, and the big hammer swings, and there is nobody on the other end of it.
* Everybody waits for the noise.
@wait 1
* It does not come. There is a pebble in the way. Cobble has walked out along the beam, and it has put both of its arms round the pendulum, and it is holding on.
cobble: It is all right. I am good at this. I have only ever had one job, and it was this. I can do you a quarter of an hour.
@song none
@wait 2
* It is very quiet.
* You had not known how loud it was. You can hear the rain. You can hear the whole city not hearing it: a door, and another door, and feet, coming out into the street, and stopping.
* The ogre takes one hand off one ear. Then he takes the other one off. His mouth is open.
ogrefree: ...Oh. Oh, LISTEN to it.
* He lies down on his side, among the wheels, with his hands under his cheek. He is asleep before he has finished doing it.
brindle: Come along, dears. On your toes.
=== c7.ogre3
ogrefree: Shh. ...Is it still doing it? It is still doing it. I can hear a PIGEON.
=== c7.ogreafter
ogrefree: They asked me! They came up, with a list! They want it to go again, because of the trains, but they said, how LOUD would you like it? And would I like Sundays off? I said yes. I said yes to both.

=== c7.clock3
@title The Long Room
* You are behind the clock. The light comes in through the glass, and all of the numbers are the wrong way round. There is a good carpet. There is a desk, and there is not one thing on it that is not straight.
* And at the end, on two chains, there are the great shears. You have seen them from below. They take up the whole of the wall. There is a notch in the one blade, as big as a door.
=== c7.clockback
* The back of the clock. It is three minutes past four. It has never been three minutes past four for so long.
=== c7.pin
@face me n
* There is a pin where the two blades cross, as thick as your arm, and there is a crooked little R on the head of it. Lord Rust made it, and nobody ever asked him about it.
? It is not screwed in. It was only ever pushed.
- Pull it out.
  * You put your foot against the wall. It does not move. It does not move. And then somebody else has got hold of it as well, and somebody else, and a pebble, and it comes out with a noise like a very long word.
- Everybody pull.
  * There are a good many hands on it, and not two of them are the same. It comes out all at once. You sit down in a row.
@sound squeal
@shake 2
* The great shears hang there for a moment. Then, very gently, they come apart. One goes to the left, and the other one goes to the right, and they stop, and they do not seem to know each other any more. They are only two very large pieces of metal. You could make a good slide out of them.
@give shearpin
@set pinpulled
@wait 1
* Somebody behind you coughs. It is a small, clean cough.
@face me s
barontrim: I shall have to ask you to put that back.
* He is thin, and gold, and there is not one mark on him. He is holding a very small brush, and he has been brushing the chair that you leaned on.
barontrim: The clock has stopped. It is three minutes past four. There is a train at six minutes past. Do you know how many people are on it? No. I do. They will be LATE. They will stand in the rain, and they will look at each other, and they will begin to talk.
? What do you say?
- He crossed it out. He said NO to Lilyhold.
  barontrim: He says no to all sorts of things. He is sad. He can not help it. Somebody has to see that it gets DONE.
- Where is the Queen?
  barontrim: In the next room. She is perfectly comfortable. I locked it. He had forgotten to. He forgets a good deal. He stands at the window.
barontrim: He has not been down those stairs for forty years. Did you think that it ran by ITSELF? The bread, and the shoes, and the schools, and the lamps? I have kept it running. I have kept it from THEM. They think that he is strong. Would you like them to know that he sits in the Warehouse at four in the morning, talking to a pond?
snips: YES.
@wait 1
barontrim: ...I beg your pardon?
snips: Yes! I would have LIKED to know! I lived in a BOX! I thought that it was only me!
* For a moment there is something on his face. He takes it off, like a hair, and he looks for somewhere to put it.
barontrim: You are all a little too long. It is nobody's fault. It can be put right.
@battle barontrim

=== c7.trim2
@heal
* The gold shears fall on the carpet. They do not even make a noise.
* He is sitting at the desk. He has put his hands on it, one on each side, quite level. Nobody cheers. It does not seem to be that kind of thing.
trimafter: I was very good at it.
? You believe him.
- I know. That was the trouble.
  trimafter: Nobody ever complained. Not one letter, in forty years. ...That is not true. There were two thousand and eighty letters. They were all from him.
- Why did you not tell anybody?
  trimafter: He wrote to them. To the whole city. Every Sunday. "I am not well. Is anybody else not well?" Two thousand and eighty of them. What would you have done? I put them in a drawer. They would only have UPSET people.
@bring hinge 21 17 n
@bring bobbin 23 17 n
@walk bobbin 24 15 n
@walk hinge 21 15 n
@cam me
* There is somebody on the stairs. There are a good many people on the stairs. Mr. Hinge is there, and Mrs. Bobbin, with the pins in her front. They have come up to see why it stopped. They are all looking at him, and nobody says a word.
@walk bobbin 27 10 n
@cam trimafter
bobbin: I shall have your keys, please, Baron.
* He looks at her. He undoes them from his belt. There are forty-one. He gives them to her one after another, and he says what each one is for.
bobbin: You have got a crooked collar.
* He puts up his hand to it. He does not put it straight. He holds on to it.
nickclock: Sir. Which line was it?
trimafter: It did not MATTER which line, Sergeant. That is what a line is FOR.
nickclock: No, sir. I do not think that it is.
@send bobbin 23 17 s
@give trimkeys
@done neverlate
@quest holdplace
=== c7.pinless
* There is a round hole, and you can see daylight through it. Somebody has already stuck a small paper flower in it. You do not know who. There have been a great many people up here today.
=== c7.trimafter
trimafter: It is three minutes past four. It has been three minutes past four for an hour. They are talking to each other. Listen to them. ...It is rather loud. I do not know what I am supposed to do with my hands.
=== c7.trimafter2
trimafter: The Queen of the frogs came and sat here. She asked me how I was. I said that it was in hand. She waited. I have never had anybody WAIT. I said that I did not know, and that I had not known for some time. She said, "Well, that is a start," and she went to ask somebody else.
=== c7.nickdrawer
nickclock: There is a drawer over there, by the books. I used to do the guard on this room. He went to it every Sunday night, and he put something in, and then he stood there. I thought that it was biscuits.
? He is not looking at the drawer.
- Did you ever look?
  nickclock: It is locked. I did ask him, once. He said, "It is all in hand, Sergeant." So I stopped asking. I have thought about that quite a lot, since this morning.
- It is not biscuits, is it?
  nickclock: No. I do not think that I ever really thought that it was biscuits.
nickclock: You have got the keys now. There is a very small one. I think that is the one.
@quest drawer
=== c7.nickclock
nickclock: They are all reading the notice boards. There is nothing on them. He had written "Nothing to report" on them, every day, for forty years, and it seems that everybody believed it.
=== c7.stairs1
citymanup: I have walked past this tower every day of my life. I always walked a little faster. ...It is only a room. It has got a carpet.
=== c7.stairs2
sweepup: I have done the chimney in here for twenty years. He never once said good morning. I said it to the grate. It was politer.
=== c7.stairs3
cityladyup: It stopped! We were having our tea, and it stopped, and we all sat there, and then my sister said, "Shall we have ANOTHER cup?" Nobody has ever had another cup.
=== c7.farshut
* The big door. It is twice as high as any other door in the city. Somebody has locked it, and there is somebody gold standing between you and the key.
=== c7.roofshut
* There is an iron stair that goes up, and round, and out. There is a noise coming down it, like somebody very large sawing wood, very slowly, under a pillow. It can wait. It sounds as if it were used to that.

=== c7.farroom
@title The Far Room
* You know this room. You have never been in it. There are two lamps.
* There is a chair as big as a barn. There are two cups on the table, and one of them is the size of a cup, and one is the size of a well. And there is somebody in green shoes, sitting on four cushions, with her finger in a book.

=== c7.queen1
@face queentea s
queentea: There you are! I have saved you a sandwich. There were six, but it has been rather a long afternoon.
* She has run across the room before anybody can bow. She is not very tall. She has got hold of all of you at once, and it is mostly elbows.
queentea: How are you? No, wait. I want to hear all of it, one at a time. But I have to tell you something first, because it is important, and I have been practising. I was not a prisoner.
? You look at the door.
- It was locked.
  queentea: Not by HIM. He was so ashamed. He tried the handle, and it did not open, and he looked at it, and I do not think that he had ever known that it COULD be locked.
- What were you, then?
  queentea: A guest. I think that I was the first one. He did not know where to put the spoon.
queentea: On the last evening I said that I had to go home. I said that I would come again on Thursday. And he got out the red reel. He stood behind my chair for a whole hour. He had got the loop ready. I could hear him breathing. I went on reading aloud.
@wait 1
queentea: I said, "You need not do that, you know. I would come anyway." And then I heard him put it down. He put it down on the TABLE. He did not tie it.
snips: He did not tie it?
queentea: He said, "If I do not have to keep anybody, I shall have to have somebody who can not go." And he went down to the Warehouse.
queentea: And an hour after that I saw all of it go past the window. The marsh, and the wood, and the little street, with its lamps on, one after another on a long red thread, like the tail of a kite. He has taken it into the white. He has gone to finish them.
@set piecesgone
salla: Finish who?
queentea: The Folder. He thinks that if he gets the hands right, they will wake up, and be cross with him, and then it will be over.
* Nobody says anything. She has put a ribbon in the book, and shut it. It is a book of jokes. They are not very good ones.
queentea: He had got as far as page forty. I am keeping his place.
* Brindle has got something out of her sleeve. It is a boat, folded out of a very old sheet of paper. She looks at it. Then she gives it to the Queen.
brindle: It was your crown, dear. It is a letter. I think that you had better read it. I will stand here. It is easier if somebody is standing there.
* She unfolds it. She reads it. She goes on holding it for a long time after she has got to the end.
@wait 1
queentea: He asked me. Every evening. "Do you know where my friend is?" And I said no. I said, "I am so sorry, I do not know anything about it." I was wearing it on my HEAD.
? What do you say?
- You did not know.
  queentea: No. But I do now.
- We have told Stone. He is awake.
  queentea: Is he? Is he AWAKE? ...Is he all right? Oh, he has to be told. Somebody has to tell HIM. He thinks that Stone went away because he did not like him.
cobble: I have got the message. It is, "It is your friend Stone, and he says, it is my turn."
queentea: Then that is what we do. We do not go and stop him. We go and TELL him something. ...And then I expect that we shall have to stop him. I made a list of what he likes. It is not very long. I do not think that anybody had asked.
@give queenlist
* She has got to the end of everybody. She is looking past you, at the door. There is nobody else there. She counts again.
queentea: There is somebody that I thought would be with you. He has a brooch like that one. He used to stand outside my... I had a drawing for him.
? You tell her. It does not get easier.
- He stood between.
  queentea: Yes. He would.
- We have got six folds. He only needs seven.
  queentea: Six! Then you are nearly... who is the seventh?
* She stops. Everybody has heard it. It is coming down through the ceiling, very slow, like somebody sawing wood under a pillow.
queentea: Oh. That will be Sunday. She snores. He tied her down, years ago. He was afraid that she might wake up and go. She has never noticed. ...Look in the drawer, before you go up. I did not like to. I think that somebody should.
@next holdplace
=== c7.queenwait
@if d:holdplace
queentea: I am going to sit here for a bit, and keep his place. Somebody ought to be in. Go on up. Take your shoes off.
@else
queentea: It is that drawer. The one that he did not want to open.
@end
=== c7.reeldrawer
@if q:holdplace=2
* It opens without a sound. It has been opened a great many times.
* The reel has gone. There is the round place where it stood, and it has been standing there for so long that the wood is another colour. He has taken it with him.
* There is a sheet of paper, lining the drawer. Somebody has been practising on it. It is the large, careful hand, but it is much younger, and the letters do not stay on the line.
* "stay. stay. Stay. Stay, please. please stay. Would you stay. You need not stay. I would like it if you"
@wait 1
* It is not finished. There are a thousand years of it, right into the corners.
snips: He can not spell "please". He has done it four different ways.
? Snips shuts the drawer. They do it very carefully.
- Shall we go up?
  snips: Yes. And then we will go and find him. And somebody is going to tell him how it is spelt.
- He left the reel on the table, once.
  snips: He DID. He put it down. That is ONCE. If you can do a thing once, you can do it.
@done holdplace
@quest sunday
@else
* A drawer. It has a small brass handle, and the handle is worn quite flat.
@end
=== c7.farwindow
* You can see the whole city from up here, and nobody in it can see you. There are two hollows in the floor, where somebody has stood.
=== c7.sandwichplate
* There is one sandwich left. The crusts have been cut off so exactly that you could rule a line with it. There is a second plate, with all the crusts. Somebody has eaten those, and left the sandwich for her.
=== c7.scratch
* There is a scratch on the leg of the big chair, and it is quite new. It was made by a cat. There is a small card next to it: "My fault. I ought to have asked."
=== c7.lostdrawings
* There is an easel, with a cloth over it. Under the cloth there is a face. It has been drawn in pencil, and rubbed out, and drawn again, and there is hardly any paper left. The nose is good. The hands are wonderful. He has got no further with the smile than one small line, and there is a question mark after it.
=== c7.hatpeg
* A peg. It is much too low for him. There is an old straw hat on it, for somebody of quite an ordinary size. It has been dusted every day. There is a pair of round spectacles in the hat.

=== c7.clocktop
@title The Top of the Tower
* You come out on top of everything. The whole city is down there, with its lamps on. All round the edge of the roof there is something blue, and long, and heavy, and it has got its chin on its own tail.
* She goes up, and up, and up. And then she goes down. All of the pigeons on her go up and down as well.
pip: That is the BIGGEST one. She goes right ROUND.
brindle: Shh.

=== c7.sunday1
@cam colophon
* She is made of blue paper, very soft, and worn as thin as a good pillowcase. She is fast asleep. And there are red threads over her, dozens of them, from one side of the roof to the other, and every one of them has got a peg in the slates. She looks like something that somebody has sewn on.
* There is a small card, in the large careful hand. "I am sorry. I was afraid that you would wake up, and that you would go as well."
? You whisper.
- She does not even know that she is tied.
  brindle: No. She has not tried to go anywhere. He could have just asked her. She would have said, "Mm."
- How do we do it without waking her?
  brindle: I do not think that we do, dear. I think that we wake her very gently, and say that there is no hurry.
* You put a hand on the first peg. She breathes in. She goes on breathing in. Her eyes are still shut. But one great wing has come up off the slates, slowly, as you might lift up your arm in a dream to push somebody off the bed.
pip: She is fighting us. She is doing it ASLEEP.
@cam me
@battle colophon
=== c7.sunday2
@heal
@sound snap
* The last thread goes. It falls down over the edge of the roof, and it takes a very long time.
* She turns over. The whole tower turns over a little with her. And then one eye opens, as round, and as gold, and as large as the clock.
colophonfree: ...Is it morning?
@wait 1
* Nobody knows. It takes you a moment to see why not. There is no light in the east, and there is no dark there either. There is not anything there.
=== c7.sunday3
@face colophonfree s
colophonfree: I was having such a good one. There was a hill in it, and nobody was doing anything. You are all holding your shoes.
? You are, as it happens.
- We did not want to wake you.
  colophonfree: That is the nicest thing that anybody has said to me since Saturday.
- Are you Colophon?
  colophonfree: Mm. The last one. It is what comes at the end. It is where it says who made it, and that they hope you liked it.
colophonfree: They folded for six days. And on the seventh day they sat down. Everybody always says that on the seventh day nothing was made. I do not mind. But I WAS there.
brindle: They made rest.
colophonfree: They made rest. It is the hardest one. There is nothing to fold. You have to put the paper DOWN. He never could do that one. I used to tell him. "You have been at it for a thousand years, dear. Come and sit." And he said, "When I have finished."
* She breathes out. It goes all over you, like a clean sheet coming down. And in the palm of your hand something goes soft. It is not a fold. It is the place where you have stopped folding.
@sound unfold
@give restfold
pip: SEVEN. That is seven. Light, and sky, and land, and sea, and stars, and beasts, and... {me}. That is all of them. That is CROAKLEY!
* You have thought about what you would say, for the whole of the way. And it turns out that you can not say anything.
@wait 1
colophonfree: Who is that, out there?
* She is looking over your heads. Everybody turns round.
@picture intowhite
* You can see to the end of the world from here. It has got a great deal closer. There is the city, and there are the mountains, and then there is an edge. It is quite neat. And after that there is nothing, and it is white.
* There is somebody walking out into it. He is very tall, and a little bent. Behind him, on a long red thread, there is a marsh, and a wood, and a field, and a warm round place, and a sea that goes in and out. At the end there is a small street, with its lamps lit. He has never once looked round.
@wait 2
* And where he has walked, the white is coming in behind him, like the tide. It goes over the tin pines. It goes over the road. It goes as far as the gate, and it stops, and it waits there.
@set whiteworld
@fade white
@picture none
@warp clocktop2 22 17 n
@fade in
queenstair: He has gone to finish them.
* She has come up the stairs. She is out of breath, and she has still got the book.
snips: There is no road.
? You look at the white.
- Then we go without a road.
  salla: There is not any sea, either. I have never sailed on NOTHING. ...I should like that written down somewhere.
- How do you walk on nothing?
  cobble: I do not think that you can. I am very good at ground. That is not any.
colophonfree: You will want a lift.
* She puts up her head, and she yawns. It is a real one. It goes on, and on, and it goes out over the roofs, and the mountains, and the moor. And a long way off, in a wood, something answers. Then something in the north. Then, very faintly, something that is mostly wind, and salt.
@shake 2
@sound unfold
@picture seven7
* They come over the edge of the world one after another, with the light behind them. There is one like a folded morning. There is one as green as a song. There is a storm, and a page of stars, and a sail, and something that has a good deal of hen in it.
pip: They CAME. All of them! They all CAME! They KNEW us!
* Seven. They come round the tower in a ring, and the pigeons go up, and all over the city people have put down their shopping, and they are looking UP.
@wait 2
@picture none
colophonfree: Now, there is no hurry. That is what I am for. Go and see to what you have to see to. Have your supper. Say good night to people. In the morning we will go and get him.
@done sunday
@set ch7done
@end ch7
@quest alift
=== c7.colophonafter
@if d:sunday
colophonfree: No hurry. He is not going to finish. He never does. ...If there is somebody by a fire that you were going to see, dear, I should go and see them.
@else
colophonfree: Mm? I am awake. I was only looking at the inside of my eyes.
@end
=== c7.topview
* The whole of the city, and the rain going over it. You can see into a hundred windows, and in every one of them there is somebody doing something small.
=== c7.topwhite
* The city stops, and the mountains stop, and then there is the white. It is not a fog. There is nothing in it to be lost in. If you listen, there is one very small sound, a long way out: snip. And a long wait. And snip.

=== c7.queencity
queencity: I asked them if I could say something, and they all took off their hats. I had not got anything ready. So I asked them how they were. It has taken all day. I have got as far as the G's.

=== c7.placket
placket: Haberdashery. Everything counted. Kindly do not breathe on the buttons.
@shop placket
=== c7.placketafter
placket: The Queen of the frogs bought a reel of cotton. WHITE. She paid for it. I have had to put "frogs" in the book as customers. It is a whole new column. I am very excited.
@shop placket
=== c7.gloves1
placket: You are an honest sort of a hat. May I ask you something? How many gloves make a pair?
? You think that you know this one.
- Two. A left one and a right one.
  placket: THANK you! And I have got four hundred right ones. And how many left ones have I got? Three hundred and SIXTY.
- It depends on who is wearing them.
  placket: That is very modern. Here it is two. And I have got four hundred right ones, and three hundred and SIXTY left ones.
placket: Forty left gloves. They go out on the line on washing day and they do not come in. I have sat up. I have heard something on the roof. It goes "hup". If somebody were to go up there with a bag...
@quest lostgloves
=== c7.gloveswait
placket: Forty. Left. Wool. I do not sleep.
@shop placket
=== c7.glove1
* A red wool mitten, hooked over a chimney pot. It is a left one. There is a small scorch mark on the thumb.
@set gv.1
@count gloves
=== c7.glove2
* A grey one, a left. It has been folded in half, and tucked under a slate, so that it would not blow away. That was not the wind.
@set gv.2
@count gloves
=== c7.glove3
* A very small yellow one. It is still warm. There is a good deal of soot here, and it has got a footprint in it with three toes.
@set gv.3
@count gloves
=== c7.glovenest
@if beat.glovedrake
* Thirty-nine gloves, and five eggs. Every egg has got one on. They look like a row of people who have been told to sit up straight.
@else
* A nest, behind a chimney. It is made of wool.
@end
=== c7.drake
@heal
* The smoke clears away. She has put herself between you and the chimney, with her wings out. She is not very big. She is mostly neck.
* Behind her, in the warm, there is a nest. There are five eggs in it, and they have all got gloves on.
? You look at her, and she looks at you.
- Left ones. Why left ones?
  * You hold one up, on your own hand. The thumb goes the same way that the egg leans. She has tried the right ones. They do not fit.
- We are not going to take them.
  * She goes on looking at you for a while. Then she sits down, all at once. She has been up there by herself for a long time.
* You still have the small yellow one. You put it down. She pushes it with her nose, until it is round the last egg. There is no thread on her now, and she has still not gone anywhere.
=== c7.drakehome
* She blows a small warm breath over your feet. It smells of toast. One of the gloves has moved.
=== c7.gloves2
placket: Well? Have you got them?
? You have not got them.
- There is a dragon. She has got five eggs, and they are all wearing one.
  placket: EGGS.
- They are in use.
  placket: In USE? By whom? ...EGGS?
* Placket takes a book out, and a pencil, and then does not write anything.
placket: They have to be kept warm. Well, of course they do. It is October. ...Forty left gloves, wool. I am going to put them down under "sold". I shall put down what I was paid, as well. What was I paid?
? That is a good question.
- One small breath, warm.
  placket: One small breath, warm. Yes. That will balance.
- Nothing. It was kind of you.
  placket: I do not have a column for that. ...I can rule one.
@done lostgloves

=== c7.mrsthimble
mrsthimble: Sit down, sit down. You are wet through. I am not stopping. I have only got the one pair of hands, and they have both got a teapot in them.
=== c7.thimbleafter
mrsthimble: I had the Emperor's letter framed. I have had forty more since. I read one every night, with my cocoa. They are ever so sad. I have started writing back. I know that he can not get them yet.
=== c7.cat0
mrsthimble: Have you seen a cat? No, you would know. You would have been scratched. She is called Lady Marmalade, and she does not belong to anybody. She has her dinner with me.
? She puts down the teapot.
- Is she lost?
  mrsthimble: She would be very offended. No. She has not come for her dinner since Monday. I think that she has been having it somewhere else.
- Does she not belong to the Emperor?
  mrsthimble: HA. He tried. He tied wolves, you know, and he tied dragons, and one day he tied a cat. He had plasters on for a week. Nobody has ever tied a cat. I think that he was quite relieved.
mrsthimble: I only want to know that she is eating. There is a saucer that is not mine, at the end of this street. There is a cushion that somebody has been lying on. And she has got a bell, ever so small. She takes it off when she is working.
@quest nevertied
=== c7.catwait
mrsthimble: Have you found her? Has she got FAT? Tell me that she has got fat.
=== c7.cat1
* A saucer. Cream, and not milk. There is a little paper flag stuck in the step beside it: RESERVED. It is in chalk, in the schoolmaster's writing.
@set ct.1
@count catclues
=== c7.cat2
* A bell, no larger than a pea. It has been taken off, and put down neatly in the gutter. There are pigeon feathers about, but not in a bad way. It looks as if there had been a conversation.
@set ct.2
@count catclues
=== c7.cat3
* A velvet cushion, in the corner of the hat shop, with a dent in it exactly as big as a cat. It is covered in orange hairs, and so is the best hat in the shop. Mrs. Bobbin says that she can not think how that happened.
@set ct.3
@count catclues
=== c7.marm
@heal
* She sits down in the middle of it, and washes one foot. She was only playing. You have got nine scratches, and every one of them is in the same place as somebody else's.
* She looks you over. Then she puts her head against your knee, hard, one time, as if she were stamping a letter. Then she goes.
=== c7.cat9
mrsthimble: Well? Is she eating?
? You have thought about how to put it.
- She has four dinners. One with you, and one at the Box, and one at the hat shop. And cream.
  mrsthimble: FOUR!
- She is eating.
  mrsthimble: She is, is she? How many times a day? ...FOUR?
* She has to sit down. Her shoulders are shaking. It is a moment before you can see that she is laughing.
mrsthimble: So that is all of us. Me, and Buckram, and Bobbin. We have lived in this street for thirty years, and we have none of us said a word to each other but "evening". And all the time we had got a cat. Well. I shall ask them round. It is only manners.
@done nevertied

=== c7.post0
tockcity: There you are! I am not stopping. I have stopped. Listen. There is a bag up in that tower, and I have never been given it.
? You ask what sort of a bag.
- A bag of what?
  tockcity: Letters! What ELSE is there? I have felt it every morning, for years. It is like going out when you are sure that you have left something on the stove.
- How do you know, if nobody gave it to you?
  tockcity: You know how it is, when you go out, and you are sure that you have left something on the stove? It is that. Every morning.
tockcity: There is a drawer in the long room, behind the clock. Mrs. Bobbin has got the keys, and she says that the smallest one is yours. I would go myself. It is only that I do not think that I could look.
@quest drawer
=== c7.post1
buckram: A letter? For me? It is from... it is dated. It is nineteen years old.
* He reads it standing up. His lips move.
buckram: "Dear Mr. Buckram. I went past your school today. They were singing. I stood outside until the end. I hope that nobody minded. I was told when I was small that I was very good with my hands. I do not think that anybody told me anything else. Do you tell them anything else? E. S."
* He folds it up again. He gets it exactly right.
buckram: He would like an answer. I have had it for nineteen years, and I did not know.
@set po.1
@count posted7
=== c7.post2
mrsthimble: For ME? Nobody writes to me. I am only the kettle. ...It has got the royal seal on. I have got jam on it. Oh dear. You read it, love.
* "Dear Madam. Somebody sent me up a pot of tea today. It was too hot, and I had to wait for it, and while I was waiting I did not think about anything. It was eleven minutes. Thank you. Would you do it again? E. S."
mrsthimble: I remember that! That was the DAY that I... they told me that he had sent it back. They told me that it was too hot! I never sent another one.
@set po.2
@count posted7
=== c7.post3
bobbin: Put it down there. I have got my hands full.
* She has not got anything in her hands. She reads it over the top of the pins.
bobbin: "Dear Mrs. Bobbin. I have got a straw hat here which is not mine. It belongs to a friend. The moths have been at the brim. I do not like to send it out, in case somebody loses it. Is there something that I can do for it myself? E. S."
* She says nothing for some time.
bobbin: A little steam. And a wool thread, not silk. I could have told him that in one minute. I have been forty feet from that man's door for thirty years.
@set po.3
@count posted7
=== c7.post9
tockcity: Two thousand and seventy-seven. I have weighed the bag. I am LATE. I am forty years late. I have never been late.
? Tock has gone rather pale round the dial.
- It was not you who kept them.
  tockcity: No. But it is the POST. It does not say whose fault it was. It only says "late".
- Will you take them?
  tockcity: TAKE them? Look at this one. "To whoever is awake." I can not deliver that. I shall have to knock at every door until somebody says "yes, me".
* Tock does up the bag. Tock does it up again.
tockcity: They ought to go today. They are not at all good letters. He says the same thing in all of them. But I think that is what you do, when nobody answers.
@take sadletters
@done drawer
=== c7.tockcity
tockcity: There is a bag up in that tower, and I have never been given it. I have felt it every morning. You know how it is, when you go out, and you are sure that you have left something.
=== c7.tockafter
tockcity: I have done the whole of the east side. There are people sitting on their steps, reading them to each other. I have got to go. I have only stopped because of my feet. ...The bag is coming back FULL. They are writing to HIM.
=== c7.letterdrawer
@if d:drawer
* It is empty. There is only a gold ribbon left in it. The wood has begun to go straight again.
@else
@if q:drawer>0
* The rest of them are in the bag, for Tock. The three on the top come first.
@else
@if n:drawer
* A drawer. You have got the keys to it. There is something in there, packed so tight that the wood has bent.
@quest drawer
@end
* The smallest key of the forty-one. It turns as if somebody had oiled it, every week, for forty years.
* It is full. It is full right up. They are in bundles, by the year, and each bundle has a ribbon round it, and on the ribbon there is a label in gold. "Sad." "Sad." "Sad. (Mentions moths.)" "Sad."
snips: They have all been opened. He read them. He read every ONE. It must have been rather horrible for him too.
* The three on the top have names on them. They are in streets that you know.
@give sadletters
@next drawer
@end
@end

=== c7.ravel
ravel: It is a hot one, mind your coat. I do needles, and I do blades, and I do anything that is stuck. Ravel. I am a darning needle. I only know how to mend. It has not been very much asked for.
@bench forge
=== c7.ravelafter
ravel: He comes past the smithy every night with the lamps. Taper says good night to him as well, now. And to you lot. Is the fire right for you? I have got it how you like it.
@bench forge
=== c7.frogpicture
@if d:flatwall
* There is a clean square on the wall, where somebody used to be. There is a small lamp in front of it.
@else
* It is a picture of a frog in a tall wooden hat, leaning on a garden fork. It is life size. Somebody has given it a very good frame, and has dusted it.
@if d:whichline
* There is a little light in the fold, behind the left shoulder. It is going up and down.
@end
@end
=== c7.flat0
ravel: You have been looking at my picture. It is good, is it not? It came back in one of the carts. They were going to throw it out. I said, you can not throw that out, look at his FACE.
? It is not a picture.
- Ravel. Where did it come from?
  ravel: The army. They find all sorts of things. I have had him for two years. I do not know why, I always say good night to him. It feels rude not to.
- Where did you get him?
  ravel: You said "him". I say "him". Everybody laughs at me. I say good night to him, you know. I have done it for two years.
* There is a very small light in the fold, behind the left shoulder. When Ravel said "good night", it got a little warmer.
@quest flatwall
=== c7.flat1
? How do you tell somebody that?
- He is not a picture. He is a person.
  ravel: ...How do you mean?
- He can hear you.
  ravel: That is what I have always... no. What do you mean?
* You take off your hat. He looks at you. He looks at the wall. He is holding a pair of tongs, and he puts them down on nothing, and they go on the floor.
ravel: No. They said. They said that you do not feel... I have hung him by the FIRE. I have had him next to a FIRE. I have told him about my KNEE.
snips: It is all right. I think that it was the best place he could have been. I have met a good many of them. They do not often get told good night.
ravel: What is his name? I have never... two years, and I did not ask him what his name was.
pip: We do not know. But there is a big book, in the Warehouse. Somebody writes things down.
@next flatwall
=== c7.flatwait
ravel: I have moved him. I have put him where he can see out. I do not know if that is right. I have said that I am sorry, but I kept on saying it, so I have stopped.
=== c7.flat3
? He has washed his face.
- His name is Gnarl. He is a gardener. He has a brother.
  ravel: Gnarl. ...Gnarl. Good evening, Gnarl.
- He comes from a wood that talks. His brother has been saying that he is late.
  ravel: He has got a BROTHER. What is he called, then? GNARL. Good evening, Gnarl.
* The light goes up. Everybody has seen it. Ravel holds on to the anvil.
me: We can take him home.
ravel: Yes. Yes, of course. Only... would you mind if I did it? I do not know the way. But I have carried him before. I know how he likes it. And then I would be able to tell them that I am sorry. I think that it has to be me.
* He takes the frame down himself, and he wraps him in his own good coat, with his face out.
ravel: I made this for him. It was only going to be a little shelf, under the picture. But I got carried away. It is a bed. It is a very small one. It is for whoever needs it.
@done flatwall

=== c7.taper
taper: It is two hundred and six lamps. I know all of them. That one sulks.
=== c7.taperafter
taper: I have put them all on. Early. I have never done anything early. They look lovely.
=== c7.taperlate
taper: I did the top one! They let me! I climbed up, and I lit it, and I shouted, and my mum heard me from the SQUARE. ...Is he going to come back? I left it on for him. So that he can see which one it is.
=== c7.lamps1
taper: Can I ask you something? It is not about you-know-what. I have five lamps that will not stay on. I light them. I go round the corner. And I hear somebody go "foo".
? Somebody goes "foo"?
- Who would do that?
  taper: I do not KNOW. I have never missed a lamp in my life! There is somebody who walks home under every one of them!
- We will have a look.
  taper: You have to do the wick first, and then say something nice to it. It is not in the book. I just do. Three down here, and two up on the roofs.
@quest tupplamps
=== c7.lampswait
taper: It went "foo" again. Just now. Over by the houses where the Box is. I do not like to go by myself. I am nine.
=== c7.lamp1
* It is out. The wick is still warm, and the little glass door is open. You do the wick, and you light it, and then you say that it is a very good lamp, and that it has got a nice street.
* It stays on.
@set lm.1
@count lampslit
=== c7.lamp2
* Somebody has blown this one out from the inside. There is the mark of a breath on the glass.
* You light it. You say good evening to it. It seems to think about it, and then it comes up, all yellow.
@set lm.2
@count lampslit
=== c7.lamp3
* This one is right under the Ministry. You do the wick, with your back to the soldiers.
@if with:pip
pip: You are the best lamp on this whole terrace. The others only THINK that they are.
@else
* You tell it that it is the best one on the whole terrace.
@end
* It very nearly goes up like a firework.
@set lm.3
@count lampslit
=== c7.lamp4
* Up here there is only one lamp, for the pigeons. It is out. You light it, and you tell it that somebody can see it from a very long way off.
* You do not know if that is true. You rather think that it is.
@set lm.4
@count lampslit
=== c7.lamp5
* There are small cold finger marks on this one, on the outside, as if somebody had been trying to warm their hands.
* You light it. You can not think of anything to say. You leave the little door open, in case.
@set lm.5
@count lampslit
=== c7.litlamp
* It is lit. It looks as if it had never thought of doing anything else.
=== c7.lamps2
@heal
* They come apart like breath on a window. Where each of them was, there is a very small flame, and it is shaking.
* They are the lights from the other street. They are the ones out of Lilyhold, from the half that is not there. Somebody put those houses in a room with no windows, and the lights went out to look for people.
brindle: They do not want to blow them out, dears. They want to come IN. They are only doing it from the wrong side.
* You open the little glass door of the lamp. They go in one after another. It gets very bright.
=== c7.lamps3
taper: They are all on! And five of them are a different colour! What did you DO?
? You tell Taper who they are.
- They were lost. They wanted to come in.
  taper: Oh. OH. I would have let them in. They only had to say.
- They are from our town.
  taper: From the little street? Where there is nobody in? ...I could go and sit with it. Sometimes. So that it is somebody's.
taper: I am going to put them in the book. "Two hundred and eleven." I am going to write "visitors", and then they can stay as long as they like.
@done tupplamps

=== c7.buckram
buckram: I keep the lid up, these days. They used to shut it at eight. I told them that the hinge had gone.
=== c7.sharp1
@face buckram s
buckram: I wonder if I could ask you something. All of you. I do not mean in front of the class.
* There are three very small pairs at the desks, and they have all stopped writing so as to hear it better.
buckram: There are three of them left in here. They came out round. They hold the ribbon while other people cut it. They are not allowed to cut. It is in the rules. I WROTE it in the rules. ...I have never asked them if there is something that they would like to cut. I do not think that I know how to start.
snips: You say, "What would you like to cut?"
buckram: Is it as easy as that?
snips: No. But that is the first bit.
@quest notsharp
=== c7.nub
nub: I am holding the ribbon. It is not a real one today. I am practising.
=== c7.nub1
? You ask Nub what Nub would like to cut.
- What would you like to cut?
  nub: Me? ...ME? I am not allowed. Is it a test?
- It is not a test.
  nub: That is what they say when it is a test.
nub: I would like to cut out a SNOWFLAKE. You fold it up, and you cut little bits out of the edge. And then you open it and it is all holes, and nobody is cross.
@set bx.1
@count boxkids
=== c7.nubafter
nub: It is for you! It is a bit wonky! You have to hold it up to the window! LOOK!
=== c7.tippet
tippet: Shh. I am being a safe pair.
=== c7.tippet1
? Tippet has both hands over their mouth.
- What would you like to cut?
  tippet: I do not want to say. You will laugh.
- We are all friends of Snips.
  tippet: SNIPS? The one that ran AWAY? We have got a picture of you under the lid! You have got a CAPE!
tippet: I want to cut somebody's hair. I want to do it ever so carefully, and go round the ears, and hold up the mirror behind, and say, "There. How is that for you, madam?"
@set bx.2
@count boxkids
=== c7.tippetafter
tippet: I did Mr. Buckram. I went round the ears. He said that it was very nice. He was crying, but he said that it was very NICE.
=== c7.blunt
blunt: I am not doing anything.
=== c7.blunt1
? Blunt is looking out of the window.
- What would you like to cut?
  blunt: Nothing.
- You can say it, if it is nothing.
  blunt: It is nothing. I mean that is IT. I do not want to cut anything.
blunt: I want to do the holding. I LIKE the holding. Everybody always says it as if it were sad. Somebody has to hold it still, or it goes all crooked. I am really, really good at it.
@set bx.3
@count boxkids
=== c7.bluntafter
blunt: I held the whole thing. All of it! It was as big as the floor! I did not let it slip ONCE.
=== c7.sharpwait
buckram: A snowflake, and a haircut, and... holding. He likes the holding. I have written it all down. I shall want some good cloth, if you come across any. We are going to make one big thing, I thought, and they can do a part of it each.
=== c7.sharp3
buckram: Is that the cloth? That is very good cloth. I have pushed all of the desks back.
@take goodcloth 6
@fade black
@wait 1
@fade in
* It takes the whole of the evening. Blunt holds. Nub cuts out the middle, and it has got a great many holes in it, and nobody is cross. Tippet does the edge, and goes round the corners as if they were ears. There is a good deal of advice.
* Nobody is quite sure what it is. It may be a flag. Snips hangs it up inside the lid, over the old words, so that you can not read them any more.
@wait 1
buckram: I have been thinking about your report. I thought, if you did not mind, that I could do it again. I have got the form here. I have done it in ink.
* He gives it to Snips. It has one line on it. It says: "Not sharp. Kind."
snips: You left out the "but".
buckram: Yes.
* Snips reads it. It is only three words, and Snips reads it about forty times. Then they fold it up, very small, and they put it in behind the screw. There is another letter in there already. They move over for each other.
@done notsharp
=== c7.sharpafter
buckram: I asked them this morning what they wanted to do today. There was a silence, and then all three of them talked until dinner.
=== c7.boxlid
@if d:notsharp
* There is something large and bright pinned to the inside of the lid. You can just see the end of the old rule sticking out under it: "...NOT ALLOWED TO". Somebody has drawn a duck on the end.
@else
* "SAFE PAIRS WILL HOLD THE RIBBON. SAFE PAIRS ARE NOT ALLOWED TO CUT." It is in capitals. Under it there is some scratching, very low down, where a grown-up would not look. "i ran away it is fine you can too. love S."
@end
=== c7.pencilmarks
* There are pencil marks on the door post, with names. NUB. TIPPET. BLUNT. And there is one that goes up quite quickly, and then it stops. SNIPS, seven. SNIPS, eight. SNIPS, eight and a half.
@if with:snips
* Snips stands up against it. They have to reach up, to put a hand flat on the top of their own head. They have grown two fingers.
snips: Somebody has to draw the line. You can not do it yourself. It always comes out too tall.
* You draw the line.
@end

=== c7.mrshook
mrshook: Sit anywhere. Not there. That is HIS side.
=== c7.mreye
mreye: We have got a pie. It is a very good pie. She made it. I am not supposed to know that.
=== c7.hook0
mrshook: You look like people with ears. You see that man, over there, polishing a glass? That is my husband. Would you tell him that the salt is on his side?
? He is about three steps away.
- Can you not tell him yourself?
  mrshook: We do not speak. It has been two years. It was going to be for an evening.
- What happened?
  mrshook: He lost something, and he did not tell me. I found out from the milkman. So I said, "Well, if you have got nothing to say, I have got nothing to say." And that was a Tuesday.
mrshook: Just say about the salt.
@quest hookeye
=== c7.hook1
? You go three steps.
- The salt is on your side.
  mreye: Oh. So it is. ...Is that all that she said?
- She misses you.
  mreye: Did she SAY that? She did not. She said about the salt.
mreye: Tell her, thank you. Tell her that the pie was very good. No. Tell her... no. Just say about the pie.
@next hookeye
=== c7.hook2
mrshook: He said that the pie was good? What did he say exactly? Was there an "and"?
? You could say what you have seen.
- He lost something. I think that he is ashamed.
  mrshook: I KNOW what he lost! It was his ring! I do not care about the RING! I care that he crept about for a week with his hand in his pocket!
- He started to say something else, and he stopped.
  mrshook: He always does that. He has done it for thirty years. I used to wait, and it came. I think that I have not been waiting.
mrshook: He put it down on the window sill, to do the washing up. It was there, and then there was a pigeon. He has been up on that roof every night for two years, with a lantern. He thinks that I think it is the gutter.
@next hookeye
=== c7.ring
@heal
* The pigeons go off in all directions. Under where they were, there are eleven bottle tops, a brass button, half a pair of spectacles, and a wedding ring.
* There is something scratched on the inside of it. It says "HOOK & EYE. DONE UP."
=== c7.hook4
* You put it on the bar. You put it exactly half way, where the salt is. It goes round and round, and it lies down. They are both looking at it.
mreye: I ought to have said.
* He has said it to the ring. But he said it out loud.
mrshook: Yes. You ought.
@wait 1
mrshook: I ought to have asked.
mreye: I did not know how to start. And then it was a week. And then it was so big that I could not get round the side of it.
mrshook: The pie is mushroom-and-something. You always ask what the something is. You have not asked me for two years.
mreye: ...What is the something?
* You go and look at the fire for a bit. There are two spoons over it, tied together with a piece of string. When you turn round there is nobody on his side, and nobody on hers.
@done hookeye
=== c7.hookafter
mrshook: It is nutmeg. He guessed it. ...He KNEW. He has known for two years. He was saving it.
=== c7.eyeafter
mreye: We have moved the salt. It is in the middle.
=== c7.toggle
toggle: You will have to excuse me. I was told to do up a gate, in a garden in a wood, and there was a deer in it. I have come home to think about it. I am expecting somebody to come for me.
=== c7.toggle2
toggle: They did come for me. They were very polite. And then you came for me. I have been sitting here looking at that door ever since. It opens, you know. You just push it.
=== c7.treadle2
treadle: There is somebody at home who thinks that I have been on a course. I am walking round the square first. I have drawn it, for eleven weeks. I got the fountain wrong.
=== c7.treadleafter
treadle: I have opened up all of my old sacks. Every seam. Somebody said that it was a waste of good thread. I said, look who is asking.
=== c7.sleepingsong
* Somebody upstairs is singing a baby to sleep. You know the tune. You have always known it. It is the one that Granny Sedge hums over the kettle. They have only got three of the lines. They go "la" for the other one.

=== c7.bigclock
@if beat.barontrim
* It says three minutes past four. It has said so all day. Nobody seems to be in any hurry to change it.
@else
* The Clock Tower. It has never been late. There is a whole street of people underneath it, looking up, and then looking at their wrists, and then walking a bit faster.
@end
=== c7.cityrhyme
* Three children with a skipping rope. "One for the corner, two for the line, three for the Emperor, and four is mine! Snip, snap, never look back. Who is the frog with the knife in the SACK?" The one who is out has to be the frog. Nobody wants to be out.
=== c7.tuckin
* The blind is up a hand's width. There is a bed with a small pair of nail clippers in it. "Were there frogs under it?" "No. I looked." "Look again." Somebody gets down on their knees and looks again.
=== c7.ministry
* THE MINISTRY. There is a notice board with a glass door. "NOTHING TO REPORT." It is this morning's. So is the one under it, and the one under that, and they go all the way back to the wood.
=== c7.cityman0
cityman: Evening. Filthy weather. They say that it will be worse tomorrow. They always do, and do you know, I find it a comfort.
=== c7.cityman1
cityman: I cut hems. Thirty a day. I could not tell you whose.
=== c7.cityman2
cityman: I should not stand just there, if I were you. That is a lamp. They are quite right to have them. I do not know what for.
=== c7.citymany
cityman: The clock has stopped, and I am going home early. I said to my wife, I am going to be home EARLY. She asked me what was the matter.
=== c7.citymanx
cityman: Evening. ...I said "evening" to you last week, I think. You had a hat on. I have been thinking about it. I would have said it anyway. I would like to think so.
=== c7.citylady0
citylady: Your hem is down, dear. Stand still. There. You can not go about like that. People will think that nobody loves you.
=== c7.citylady1
citylady: My eldest is in the army. He is down south. He writes that it is very green, and that they do not really see anybody. I read it to the little one. She wants to know what he had for dinner.
=== c7.cityladyy
citylady: I thought that it was only me. That is what everybody is saying. I have lived next to that woman for eleven years, and it turns out that she cries on a Sunday as well.
=== c7.cityladyx
citylady: My eldest has written. He has met somebody called Dill. He says that they are mending a fence. He did not say whose. I do not think that he noticed.
=== c7.citykid0
citykid: You have got FUNNY FEET. ...It is all right. I have got a funny thumb.
=== c7.citykid1
citykid: Is it true that they come in through the plughole? My brother says that they come in through the plughole. I have got a plug on a chain, but I do not know if it is STRONG.
=== c7.citykidy
citykid: The Queen of the frogs waved at me! She has not got a knife at all! She has got a SANDWICH!
=== c7.citykidx
citykid: I am being the frog. I WANTED to. Everybody wants to, now. We had to make a list.
=== c7.sweep0
sweep: I do every chimney in this city. I do not do the big one on the Ministry. I knocked on it last week, and it said, "Mind the line."
=== c7.sweepy
sweep: I have been up there my whole life, and nobody has ever looked at me. Today the whole street did. I had not washed.
=== c7.sweepx
sweep: I have put a board across for that dragon, so that the eggs do not roll. Five of them. I am going to be an UNCLE.
=== c7.cockpole
@if beat.weathercock
* A long iron pole with four letters on it, N, E, S and W. The bird is sitting on the S. He looks as if somebody had told him something, and he was still thinking it over.
@else
* A long iron pole with four letters on it. There are some very large claw marks across the N.
@end
=== c7.cock
@heal
@sound snap
* He comes down with a noise like a tray. He gets up. He looks to the north, and he looks to the east, and then, very carefully, he puts out his tongue.
* "West," says the Weathercock. "South-west. A bit of rain. It is going to CLEAR UP." He sounds surprised. "I have not been able to FEEL it. I have only been pointing at whoever was talking."

=== c7.sedgewoke
sedge: That is Bulrush up, and he wants to know what day it is. I have told him four times. He likes hearing it. Sit down, there is soup. There is always going to be soup.
=== c7.croakleyup
croakley: I am minding the door. Your feet are too close together. ...No. They are not. I only wanted to say it.
=== c7.wake
@song none
* Granny Sedge is sitting by the fire, with her knitting. She does not get up. She puts out a foot, and she pushes another chair over to you.
sedgelate: The kettle is on. I have had it on since the spring.
? You open your hand.
- I have got seven.
  sedgelate: Have you. ...Let me see. Oh, have you.
- I do not know if it is going to work.
  sedgelate: No. Nobody ever does, dear. You do it, and then you see.
* They are lying where they have always been. Somebody has dusted them this morning. You kneel down on the rug. You had thought that your hands would shake, and they do not.
* Light goes in at the shoulder. Then sky, and land. The stars go in behind the eyes. Sea goes all the way down. Something makes a small noise, and that is the beasts. You have only got the one left. It is the one where you do not do anything.
* You take your hands away.
@wait 2
@picture wake7
* Nothing happens. It goes on not happening. The fire shifts. Sedge has dropped a stitch, and she does not pick it up.
* And then the light comes up in the fold, like somebody coming along a passage with a candle. There is an elbow. There is a knee. It cracks.
@wait 1
croakley: ...Up. Up, up, up. What are you doing on the floor?
@picture none
@emote me !
? You had thought of a hundred things to say.
- I carried it. The letter. I carried it all the way.
  croakley: I know. I heard. People came and told me. Every day. That young Dill reads extremely badly.
- You stood between.
  croakley: It was my turn. ...You have grown. Who told you that you could do that?
* He puts up a hand. It stops, half way, because there is an old brooch in the way, and it is yours. It stays there.
croakley: You did not run at it.
me: No.
croakley: You stood still.
me: Mostly.
croakley: Well, then.
* It is some time before anybody says anything else. Sedge says that the smoke has got into everybody's eyes. There is not very much smoke.
sedgelate: Bulrush is next. He will want to know what day it is.
croakley: It is not over, is it? You have got your coat on.
me: There is somebody out in the white. He thinks that nobody is coming.
* Croakley gets up. It takes him three goes, and he does not let anybody help with the first two. He goes to the hook behind the door, and he gets down a very old shield.
croakley: I will mind the door, here. That is what I am for. You go and stand where it matters. ...{me}. When you were seven, you asked me when you would be a knight. I said, "When you stop asking."
croakley: You have not asked me for a long time.
@gear polishtin 2
@set woke
`);
