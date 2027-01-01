/* Frog Knight, chapter 4: every word of Salt and String. How a scene is written is explained in tale.js. */
'use strict';
globalThis.FK.addScenes(String.raw`
=== c4.coast
@chapter 4
@title Salt and String
@if n:saltroad
@quest saltroad
@end
* You smell it before you see it. Then the road goes over the top of a white hill, and there is no more road for a very long way.
pip: Is that all... is that ONE thing?
brindle: That is the sea, dear. Yes. It is one thing.
snips: It is moving. Why is it moving? Who is doing that?
* Nobody says anything for a bit. The wind blows right through all of you, as if it was looking for something.
brindle: The coach will have come down this road. Three days ago, and in a hurry.
pip: There are wheel marks. Look. And there, in the mud. That is a foot. That is a foot with no shoe on it.
* It is a small footprint, and it is a very straight one. Beside it, in the mud, with one finger, somebody has drawn a duck.

=== c4.caveshut
* A cold wind comes out of the hole in the hill, on one low note, and then goes back in again. There is a board nailed across. It says: NO.
=== c4.eastshut
* The sand goes on, and gets redder, and begins to shake with heat. Far away there is a line of smoke, as straight as a ruler.
salla: Not today. Today we count our toes, and we sleep. That is an order. I still have those.

=== c4.salter
salter: You take a bit of sea. You put it in a square. You go away. When you come back the sea has gone home, and it has left you this.
? Ask the salter something?
- Is it good work?
  salter: It is slow. I like slow. Those deckhands came and asked me what I made in a day. I said, a day? I could show you what I made in June.
- Have you seen a coach?
  salter: I look at squares, love. If it was not in a square, I have not seen it.
=== c4.salter2
salter: Mind the crabs. They have got string on. A crab goes sideways because it is polite, you know. It is letting you past. These ones have been told not to.

=== c4.gullchat
gullwit: Mine.
? What is?
- What is yours?
  gullwit: Mine.
- You did speak up for me.
  gullwit: That was mine as well.

=== c4.town
* Saltwhistle hangs on to its hill like a row of birds. Everything that can be painted is painted, and everything that is painted has been rained on. Under all of it the harbour lies quite flat and grey.
pip: Boats! There are... why are all the boats in?
brindle: It is ten in the morning, and the wind is fair. And not one of them is out.
* A few people look up. Then they look at a lot of other things.
snips: They are doing not looking. I know that one. I did that for three days, in a hedge.

=== c4.bollard0
bollard: Harbour is shut. Reason: shut. Good morning.
=== c4.qa1
* She is square, and she has a rope over one shoulder and a pencil behind each ear. She has been watching you come all the way down the hill.
bollard: Bollard. Harbour mistress. If it floats, it asks me first.
? An iron ship was here. She took a coach load of people on board.
- Where did it go?
  bollard: What ship.
  pip: The one that left THAT.
  * All along the quay the edge has been scraped flat, for about a hundred paces. It is a perfectly straight line.
  bollard: Tide does that.
- You are the harbour mistress, and you did not see a ship?
  bollard: I see what is in the book. If it is not in the book, I have not seen it. They took the book.
* She takes one pencil out, looks at the point, and puts it back.
bollard: I have got two hundred people in this town and they all eat fish. There is a chain across my harbour with red string on it, and a man comes on Fridays to see if anybody has said anything. So. What ship.
bollard: ...You might ask on Pier Two. She does not scare. I never told you that.
@set qa.1
@count quayasks
=== c4.qa2
* At the very end of Pier Two there is an old lady on a bollard, with a teapot in a sock.
nell: Mind the third plank, my love. Everybody minds the fourth, and then it is the third.
? We are looking for a girl who went on board an iron ship.
- She had no shoes on.
  nell: No. I gave her mine. She has got small feet, and I have got others.
- Did you see her?
  nell: They brought her along here at six in the morning, with a lancer on each side, and they all had their eyes on the ground. She was the only one looking about.
nell: She stopped. They let her stop. And do you know what she said? She said: good morning, and how are you?
nell: I have sat here on Thursdays for forty years. They say mind out, and they say cold today. Nobody had asked me that. I told her. It took ten minutes. They all stood there and waited, those great pointy boys, and one of them held my teapot.
brindle: Where did the ship go, dear?
nell: East, and straight. Straight over the Long Sand and all. She does not turn, that one. You will want somebody who does. You will want Mander. You will not like it.
@set qa.2
@count quayasks
=== c4.qa3
* Outside the customs house stands somebody very thin and very upright, with numbers all the way down his front.
rule: Good morning. You are four foot one, three foot nine, five foot nothing, and I beg your pardon, how would one like to be measured?
snips: Shut, please.
rule: Rule. Customs. I must inform you that there is a chain. It is sixty-two fathoms long. No vessel may pass over it, under it, or round it. I did not write that. I only measured it.
? Ask him about the iron ship.
- When did it leave?
  rule: At six and eleven minutes. I am not permitted to say so. I find that I have said so. It is very difficult for me to be approximately right.
- Who do you work for?
  rule: I worked for Saltwhistle. Then they gave me a new hat. I do the same sums. They come out worse.
rule: Between you and me and the wall, which is nine foot two: there is one captain in this port who would go through that gap. She would do it for money. I have her ship's papers in there. I was told to take them.
@set qa.3
@count quayasks

=== c4.plankshut
* The Good Faith. Two masts, blue paint, a patch on the patch. Across the end of the plank hangs a string, and on the string hangs a card: IF I DO NOT KNOW YOU, I DO NOT WANT TO.
=== c4.customsshut
rule: Closed from nine to five, I am afraid. It is also closed from five to nine. I did point out that this comes to twenty-four.

=== c4.salla0
* A newt in a long coat is sitting with her back to the wall and her boots on a chair. She does not look up.
sallainn: That chair is taken. So is that one. So am I.
=== c4.salla1
* The Dry Newt goes quiet, table by table, until there is only the fire. In the corner somebody has got a long blue coat, one brass button short, and her boots on a chair.
brindle: S. Mander?
sallainn: That depends who is asking, and how heavy their purse is.
* Brindle puts the map on the table. She does it very gently. The sea monsters look up at everybody.
@cam sallainn
sallainn: ...Ah.
sallainn: That is a good map. That is one of the best I have done. You see that little well, there? You cannot find that well unless you are thirsty. I was proud of that well.
? What do you say to her?
- They used it to cut a city in half.
  sallainn: I drew them a road. I did not draw them a knife. What people do on a road is not...
  * She stops. She takes her boots off the chair, one, and then the other.
- Did you ever ask them what it was for?
  sallainn: I am a professional. A professional does not ask.
  brindle: No. I was told that as well. Good sisters do not. I am beginning to think that it is the wickedest sentence there is.
sallainn: I did ask them a question. You had better have that. I asked how much.
@song none
* It is very quiet. Behind the bar, Brine is drying a cup that is dry.
@song saltwhistle
pip: They have got the Queen. On the iron ship. You can catch it. Everybody says so. They all said you, and then they all looked at their feet.
sallainn: I cannot catch a cold. My ship is on a chain, my papers are in the customs house, and my mainsail was last seen on a beach. I am a very expensive lady who sits in a corner.
? What do you do?
- We will fetch your papers.
  sallainn: Will you. And what do you charge?
- You owe us a boat.
  sallainn: I owe a good many people a good many things. I keep a list. You are not even on the first page.
snips: We do not charge. We are just going to do it. It is a thing that we do. You get used to it!
* She looks at Snips for quite a long time. Then she looks at the lily on your coat.
sallainn: Red ledger, back room, top shelf. Do not read it. It is dull.
@cam me
@done saltroad
@quest paid
=== c4.sallawait1
sallainn: Red ledger. Back room. And if that ruler asks, you are here about the drains.
=== c4.sallawait2
sallainn: You have got them? All of them? ...Well. Well, that is one thing off the list.
sallainn: She wants four good lengths of sailcloth. It is lying about all over that coast. I would come and help you look, only then people would think that I was pleased.

=== c4.rule1
rule: I am not here. I am at lunch. I have been at lunch since you came round the corner, and I expect to be at it for some time. The door is two foot eight. It is not locked. I have measured the lock, and it is not adequate.
=== c4.rule
rule: The tide was four inches out this morning. Not low. Out. As if something had breathed in and forgotten to stop. I wrote it down, and then I went and stood in a doorway.
=== c4.ruleafter
rule: I have taken off the hat. I find that I am exactly the same height without it. One had wondered.

=== c4.customs1
* Inside it smells of floor polish and other people's things. There are shelves up to the ceiling. Everything on them has a label, and every label says HELD.
snips: Teapots. Fiddles. A rocking horse. What did a rocking horse do?
@set cusin
=== c4.cuslever
* Something heavy slides back behind the wall. A label flutters down. It says: THIS LEVER. HELD.
=== c4.rulewall
* On the wall hangs a notice, in very straight writing. "All charts, maps, soundings and drawings of the sea to be handed in. By order. T., Admiral." And under it, smaller: "Also: is there any way of making it lie flatter?"
=== c4.ledger
@if gotpapers
* The red ledger. You have read it now. It was not dull.
@else
* The red ledger. The papers of The Good Faith are tucked in the back of it. There is a ribbon at the letter M, so that it opens by itself.
@sound page
* "MANDER, S. First map, the marsh. Forty buttons a mile. Paid in advance."
* "Second map, the wood. Paid. Third map, the plains. Paid. The lady did not come to collect. Sent after her in a purse."
* "Fourth map: the coast from Saltwhistle to Eft Cove. Paid. Cut on the ninth."
pip: Eft Cove. That is the sign. The one somebody crossed out and wrote in again.
* There is one more line, and the ink is newer.
* "Fifth map: the place where the tide goes in and out. The lady says no. The lady was offered double. The lady was offered her ship. The lady says no. Ship held."
? Pip looks at the page for a long time.
- She said no.
  pip: She said it after four times yes!
  brindle: Yes, dear. It is a great deal harder, after.
- She did not want us to read this.
  snips: She said that it was dull. She said it like when I said I had not got any spoons.
@set gotpapers
@give shippapers
* You take the papers. You put the ribbon back at the letter M. Then you take it out again, and put it at A.
@end

=== c4.deck1
* The Good Faith is older than she looks, and she looks old. But every rope on her is coiled the same way, and the brass is so clean that you can see your own ears.
snips: It is going up and down! It is not even going anywhere, and it is going up and down!
=== c4.nogang
* There is no plank. There is a great deal of water where it used to be.
=== c4.splice1
splice: Splice. Mate. Forty years. She does the talking.
=== c4.splice
splice: Mm.
? Mr. Splice is mending a rope.
- How do you mend a rope?
  splice: Undo it. Both ends. Right back, further than you want. Then you put the one through the other. Stronger than it was. Looks it, too.
- You are not a great talker.
  splice: No.
=== c4.splicenight
splice: Anchor is down. Kettle is on. Nobody steers till they have had something hot.
=== c4.join
@cam salladeck
* She is standing at the rail with her back to you. She has got the papers in her hand. She does not turn round.
@take sailcloth 4
salladeck: Somebody has moved the ribbon.
? What do you say?
- We read it.
  salladeck: Yes. I thought that you would. I would have.
- It was not dull.
  salladeck: No. I write a very clear hand.
salladeck: Eft Cove is six houses and a slip. I was born just under it. My sister had the end one, with a green door. They wanted the coast road, you see. It was only going to be the coast road.
salladeck: Limpet was up here that day, having a tooth out. She is eleven. She made such a fuss about that tooth.
* The wind goes round the ship once, and moves the button that is not there.
salladeck: People tell me that it was brave, saying no to the fifth one. It was not brave. It was late.
? What do you say to that?
- Late is not the same as never.
  salladeck: It feels about the same, from the green door.
- Then come and be late with us.
  * She laughs. It is only one breath, but it was in there somewhere, and it has got out.
brindle: I have been late for sixty-one years. One gets on with it.
salladeck: All right. Rules. I say duck, you duck. I say jump, you ask how far, and I tell you. Nobody whistles. That scissor sits in the middle.
snips: I am a pair.
salladeck: Then you can both sit in the middle.
@join salla 17
@recipe whalebow oilskin
salla: Now. There is a chain across this harbour as thick as your leg. The winch is in the Whistling Caves. They will tell you that nobody can find a way through the Whistling Caves. I took my first steps in there. Bring a coat.
@cam me
@done paid
@quest chain

=== c4.redchain
* From one stone arm to the other hangs a chain, just under the water. Somebody has wound red thread round every link of it. When a wave comes in the whole thing hums. It is one word, over and over.
@if with:salla
salla: You do not get used to it. I have tried.
@end
=== c4.chainleft
* The chain is lying on the bottom, where it belongs. There is a crab sitting on it. He thinks that he did it.

=== c4.caves1
* The cave breathes in, and the light bends. The cave breathes out, on three notes, one after the other.
salla: You hear that? In, and one, two, three. It is the wind in the old chimneys. My mother used to say that it was calling the boats. My father said it was wanting its dinner.
pip: It is quite... is it supposed to sound so SAD?
salla: It is a hole in a rock, boy. ...Yes. It always did.
=== c4.wind1
* You put your ear to the crack. A low note, and then, just as you take your ear away, a high one.
=== c4.wind2
* The wind comes in here from the sea. It has a long way to go before it is let out.
=== c4.eftmarks
* Scratched on the wall is a row of lines, one over the other, with letters. S. T. S. T. S. The T is always a finger higher.
salla: Tansy. My sister. She stood on her toes. I told everybody, and nobody believed me.
* Near the bottom there is one more line, quite new, with an L.
=== c4.whistle
@if cave.a
* The stone is humming to itself. It has got what it wanted.
@else
* A tall stone stands here, with four holes in it. The cave blows across the holes, and stops, and waits. It is waiting for you.
salla: You cover them with your hands. It sings, and you sing it back. We used to do it going home, so that they would put the tea on.
@tune cave 21324
@if tune.cave.win
* The whole hill hears it. Somewhere deep in the rock a door that has been shut since Salla was small remembers how to open.
@set cave.a
@sound open
salla: ...Well. There goes the tea.
@else
* The stone gives a sort of a cough. The wind goes round again, and waits. It has got all day. It has got all the days that there are.
@end
@end
=== c4.sluice
* Somewhere below you a plug comes out of a very big bath. The black water in the middle of the cave goes down, and down, and leaves a path of wet sand.
snips: There was a FLOOR under there! How many other floors has it got?
=== c4.bosun1
@face bosun me
@cam bosun
* There is a winch as big as a cottage, and a chain going down from it into the dark. In front of the winch stands a very large old sailor. The sea has never quite finished running out of his sleeves.
* There are more behind him. They sit along the wall in rows, with their hats in their laps, and red thread through every buttonhole.
bosun: Halt. Who. Goes.
salla: That is the crew of the Thursday Boat. That went down before I was born. Oh, you cold-hearted... they have put him on WATCH.
bosun: Nobody. Touches. The chain. That is. Orders.
? What do you do?
- Whose orders?
  bosun: I do not. Know. I said: I will stay. Till the loaf is... till the... It says STAY.
- We will let you go off duty.
  bosun: Yes please.
  * He has said it before he can stop himself. Then the thread goes tight.
@cam me
=== c4.bosun2
@sound snap
* It goes, one buttonhole after the other, all along the wall. Forty-two hats go back on forty-two heads.
* The big sailor looks at his hands. He opens them, and shuts them, and some water comes out.
bosun: That is better. That is a good deal better. I had such a weight on my chest. I thought it was the sea.
bosun: Is it Thursday?
? What do you tell him?
- It is Tuesday, I think.
  bosun: Ah. Then I am not late yet.
- It has been a lot of Thursdays.
  bosun: Has it. I did think that. The tea will be cold.
@if n:thursday
* He sits down by the winch, and holds his hat, and looks as though he is trying to remember a word.
@end
bosun: You will be wanting that chain down. You put your back into it, and you say: hup. It will not go if you do not say hup.
=== c4.winch
@if chaindown
* The winch is empty. There is one end of red thread left on it, blowing about.
@else
@if beat.bosun
* You take one handle, and Salla takes the other. All the drowned crew stand up to watch.
bosun: Well? Say it.
? Say it?
- Hup.
  * It goes.
- HUP!
  * It goes. Some of the crew cheer. It is a rather bubbly sort of cheer.
@sound thud
@shake 2
* The chain runs out, faster and faster, with sparks, and red thread coming off it like leaves. Far away, down the wind, there is a splash. And then, after a moment, all the bells of Saltwhistle.
@set chaindown
salla: That is Bollard. She has been waiting two months to ring those. She will say that somebody leaned on them.
@else
* The chain goes round it eleven times, and then down into the dark.
@end
@end
=== c4.bosunwait
bosun: There was a whistle. A pipe, I mean. I had it from my father. If I had my pipe, I would know what to do next.
=== c4.bosunchat
bosun: I had a thing to fetch. It was not a big thing. You would think that a man could remember a thing like that.

=== c4.sail1
@cam splice
splice: Chain is down.
salla: Yes, Mr. Splice.
splice: Tide is right. Wind is right. Found this. Under the pier.
* He holds out a bottle. It has got a cork in it, and in it there is a piece of paper, rolled up small. He has not opened it. It says on the outside: FOR WHOEVER IS COMING.
@sound page
* It is a duck. It is a very good duck. It is looking to the right.
pip: She is... she is throwing them out of the WINDOW!
brindle: There were seven in the letter. One of them had a sword. I thought that it was only to be kind.
salla: She has drawn waves under it. Three long, one short. That is the swell off Gull Rock, that is. That girl has never been to sea in her life, and she has looked out of a porthole once and drawn me the swell off Gull Rock.
* She turns the paper the right way up. She holds it by the edges, as if it was wet.
salla: I have made maps for thirty years. I never once put in where it was that somebody wanted to be FOUND.
? Give the order?
- Cast off, Captain.
  salla: Hah! He says it as if it was his. Cast off, Mr. Splice!
- After you, Captain.
  salla: ...That is very civil. Cast off, Mr. Splice!
splice: Aye.
@cam me
@done chain
@quest ducks
* The wheel is at the back, under the lamp. It is worn smooth in two places, by the same two hands.
=== c4.helm
@if nightsail
@if q:fourthday=2
salla: Everybody had something hot? Good. She steers herself, more or less. You only have to mean it.
? Out there, where the stars stop, something is breathing.
- Take the wheel.
  @fade black
  @warp tideheart 5 17 e
  @fade in
- Not yet.
  salla: No. Nobody ever was.
@else
* The wheel moves a little, by itself, left, and right. In, and out. You had better see how everybody is, first.
@end
@else
@if !chaindown
* The wheel is lashed with a rope. In front of the bow, across the whole of the harbour, a line of red is humming to itself.
@else
@if q:chain
* The ship pulls at her ropes. Mr. Splice would like a word first. It might only be the one.
@else
? The wind is fair, and the harbour is open.
- Cast off.
  @sound horn
  @fade black
  @warp sea 12 47 e
  @fade in
- Stay in port.
  * The ship says something short, in wood.
@end
@end
@end
=== c4.shipbell
* The ship's bell. It says THE GOOD FAITH on it, and underneath, scratched with a nail: "and she had better be".

=== c4.sea1
* The land lets go of you. It is a thing that you can feel, in the soles of your feet.
salla: Steer her the way that you would walk. She likes deep water. The pale green is sand, and the pointed things are exactly what you think. Put in where you see a gap in the shallows, and we will go ashore.
snips: I am in the middle. I am in the exact middle. If I hold on to this and this then I am FINE.
pip: You could catch a whole... hey. HEY! Another bottle! There is one on that rock with all the birds!
salla: Three long and one short. Gull Rock. Then I would try the wrecks, to the south, and the Long Sand. That is where a bottle goes, on this tide. I ought to know. I have thrown in enough of them.
* Something with a red string round its fin turns over in the water, and looks at you, and goes on.
brindle: They have even tied up the fish.
=== c4.buoygull
* A buoy, with a tin plate on it. GULL ROCK. LANDING ON THE SOUTH SIDE. Under that, in white, and not in paint: MINE.
=== c4.buoywreck
* THE WRECKS. DO NOT. Somebody has scratched out DO NOT, and somebody else has scratched it in again. This has been going on for years.
=== c4.buoysand
* LONG SAND. The iron ship has gone straight over the end of it. There is a groove, as wide as a road, with a surprised crab in the middle.
=== c4.buoyturtle
* The plate says OPEN WATER, NO LAND. Behind it there is some land.
=== c4.ironfar
* You cannot get near. The serpent goes round and round the iron ship, like a dog round a yard.
=== c4.ironbuoy
* A buoy, painted grey. HIS MAJESTY'S SHIP THE STRAIGHT LINE. PLEASE DO NOT MAKE WAVES.

=== c4.gullrock
* There is not a flat place on the whole rock that has not got a gull on it. They all stop talking. Then they all begin again, and it is all the same word.
pip: MINE. MINE. MINE. It is like being at the Guild.
=== c4.duck1
@if duck.1
* A very big nest, with three eggs, a spoon, a boot, and the place where a bottle was.
@else
* In the biggest nest of all, between three eggs and somebody's boot, lies a green bottle. An old gull is sitting next to it. There is a cut thread round her neck. She does not say mine.
? You reach for the bottle, slowly.
- Ask her first.
  * She looks at you with one eye, and then with the other. She stands up, and she pushes it towards you with her beak.
- Leave her something for it.
  * You put a brass button in the nest. She looks at it. She moves it a little to the left. She pushes the bottle over.
@sound page
* A duck. It is looking to the right, and it has got its wings a little open. Underneath are the words: "The Admiral has a rubber ring in his cabin. He thinks nobody knows. His name is Alfred. The Admiral, I mean."
@set duck.1
@count ducks
@goto c4.ducksum
@end
=== c4.wrecks
* You have to wade the last bit. All round you ships are standing in the sand with their ribs showing, as if they had come up for air and then forgotten what for.
salla: Eleven that I know the names of. My grandfather lit fires on this bit of the coast, on dark nights. I am from a long line of people who did not ask.
=== c4.duck2
@if duck.2
* The wooden lady looks out over the sand. Her hands are empty now, and she is holding them up just the same.
@else
* A figurehead has come off her ship, and stands by herself in the sand up to the waist. She is a wooden lady with no nose. She has a bottle in her hands. She holds it like a candle.
snips: Who gave it to her?
* All round her are wet footprints. They come from the wrecks, and they go back there.
@sound page
* A duck. It is looking to the right. It has got a small sailor on its back. "There is a man on board who is called Nine, because he is the ninth. I asked what his mother calls him. It took him all afternoon. It is Percy."
@set duck.2
@count ducks
@goto c4.ducksum
@end
=== c4.sandbar
* Tents, in a row. Boats, in a row. Nets, in a row. Somebody has raked the beach.
salla: Shore party. The Admiral puts them out here, so that there is something under them that keeps still. He comes himself, on Sundays, and just stands on it.
=== c4.sand2
* The last of them sits down in the sand and looks at its feet. Behind the tents there is a pole with a net on it, and in the net there is a bottle. A deckhand is standing in front of it, on guard.
* He looks at you. He looks at the pole. Then he takes one very long step to the side.
=== c4.duck3
@if duck.3
* An empty net, on a pole.
@else
* You take the bottle out of the net.
@sound page
* This one has got a sword. It is not looking to the right. It is looking straight at you.
* "You are getting closer. I can tell. They have all begun to look out of the window. I am quite all right. I have been asking everybody how they are. Nobody ever had. It is the most dangerous thing that I have got. L."
@set duck.3
@count ducks
@goto c4.ducksum
@end
=== c4.deserter
deserter: I was supposed to hand it in. I said that I had. I have never said a thing like that before. I went and stood in the sea a bit.
? What was she like?
- Did she talk to you?
  deserter: She asked me if I was cold. I said that it was not in the orders. She said: no, but are you?
- You could come with us.
  deserter: I had better see to this lot. There are nineteen of them, and I think that all of them are cold.
=== c4.ducksum
@if c:ducks>2
@give threeducks
* You lay them out on the deck. Salla puts them one beside the other, and turns them, a little this way and a little that way, until the waves under them join up. It makes one long line.
salla: East. Then through the Narrows, and east again. She has drawn us a course. She has drawn it in ducks.
salla: I could not have done that better. I could have done it with fewer beaks.
pip: There is fog in the Narrows. Bollard said. Nobody goes in, and what does go in...
salla: The fog in the Narrows is a big wet liar. It wants you to think that there is no way through. She was looking out of the other side of it when she drew that one. So there is.
@set ducks.all
@else
salla: One line of waves. I need another one next to it. It is like a torn letter, you want all the bits.
@end
=== c4.mist
* White fog hangs between the rocks like washing. You cannot see one end of the ship from the other. Somewhere inside it, something very long is going past, and going past, and going past.
salla: Back her off. Back her off! I am not going in there without a line to follow. Find me those bottles.
=== c4.serpent1
@song none
* The fog opens. The water in front of you is quite smooth. Then it is not water, it is scales, and there is a bell ringing, under the ship, a long way down.
@cam serpent
@sound roar
salla: Duck!
pip: How far...
salla: DUCK!
@cam me
=== c4.serpent2
@sound snap
@heal
* The thread was as long as a street. It comes out of the water loop after loop, and it goes on coming, and then the end goes past, and there is a great deal of quiet.
@cam serpentfree
serpent: Ooooh. Has it stopped? Has the going round stopped?
? What do you say?
- It has stopped.
  serpent: I was a STRAIGHT serpent, once. I went from here to there. They told me, round, and round, and I thought, there is no there. There is only round.
- Why is there a bell in you?
  serpent: I was hungry, and it was shiny. I have regretted it every hour. On the hour.
serpent: They gave me a little girl to frighten. She came out on the deck in somebody's big shoes. She said, you poor thing, does that not make you dizzy?
serpent: The iron one is over there. It does not turn, but it has stopped. It does that, at night. He cannot sleep if it moves.
@cam me
salla: There she is. Four funnels. Look at that. You could rule a page with it.
=== c4.serpentchat
serpent: Here to there. There to here. Oh, it is LOVELY. Mind out, I am going to do it again.

=== c4.iron1
@done ducks
@quest iron
* You climb up through a hole that was left for the anchor. Inside it is hot, and everything ticks. The pipes are wrapped in blankets. On every wall hangs the same notice.
pip: It is... all right. I am not going to say that it is beautiful. But look at the RIVETS.
salla: The door to the gun deck is at the back, and there is live steam across it. Three boilers. Let all three out, and she will not go forwards, backwards or bang.
snips: Everything in here is my cousin. Hello. Hello. Sorry. Hello.
=== c4.rustsign
* RUST IS A SMALL RED FLOWER THAT OPENS AT NIGHT. WIPE YOUR FEET. WIPE YOUR HANDS. WIPE THE WALL. IF YOU SEE A DROP, TELL SOMEBODY. IF THERE IS NOBODY, SIT WITH IT. (T., Admiral)
brindle: That is not a rule. That is a poor soul who lies awake.
=== c4.valve1
@if boil.1
* This one is quite cold. A family of small damp things has moved in.
@else
* You turn the wheel. Nothing, nothing, nothing, and then a noise like a giant who has been holding his breath since breakfast.
@sound growl
@set boil.1
@goto c4.valves
@end
=== c4.valve2
@if boil.2
* It is cold. Somebody has already hung a sock on it.
@else
* There is a tag on this one: BESSIE. Under it: "She sticks. Be nice." Pip is nice. The wheel goes round like butter.
@sound growl
@set boil.2
@goto c4.valves
@end
=== c4.valve3
@if boil.3
* It has stopped ticking. It looks relieved.
@else
* This one is so hot that you have to use Brindle's sleeve. Brindle would like it noted that it was her good one.
@sound growl
@set boil.3
@goto c4.valves
@end
=== c4.valves
@count boilers
@if c:boilers>2
* All over the ship the ticking slows down. Tick. Tick. ... Tick. The lamps go from white to yellow. At the back of the engine deck the curtain of steam thins, and drops, and there is only a wet door.
@set boilersout
@sound open
pip: Goodbye, Bessie.
@else
pip: That is one that is not going anywhere. There are some more.
@end
=== c4.gunner1
@face gunner me
@cam gunner
* There are sixteen guns on the gun deck, all in a row, all polished. The seventeenth one is wearing a hat.
gunner: BOARDERS? On a WEDNESDAY? I have had these loaded for eleven years, and he has never let me, he says that it makes the water JUMP...
gunner: Sixteen of them, and all I ever get to do is DUST them! Stand there! Just there! Oh, this is the best Wednesday that I ever HAD!
@cam me
=== c4.gunner2
* There is a good deal of smoke. When it has gone, there is a hat on the floor, and somebody sitting next to it, with soot all over his face and a very large smile.
gunner: That was all of it. I have got none left. Did you hear the fourth one? She has got a lovely voice, the fourth one.
? Is he all right?
- We are only passing through.
  gunner: You do that. I am going to sit here with my ears ringing. The stairs are behind me. Give him my... no. Just say that they all worked.
- Where is the Queen?
  gunner: She had the end cabin. On the left, with the ducks on. She came and dusted with me, Tuesdays. She gave them all names.
=== c4.marine
tinsoldier: Halt. Or do not. I am off duty. I have never been off duty. She made me a list of what you do. I am on number two. Number one was: sit down.
? What is number two?
- Go on.
  tinsoldier: "Look out of the window, and do not count anything." I have been doing it for an hour. It is very hard. There are four hundred and six waves.
- Carry on.
  tinsoldier: I do not think that you are supposed to say that, either.
=== c4.marine2
tinsoldier: Number five. "Ask somebody how they are, and then wait." ...How are you?
* He waits.
=== c4.cabin
@if cabinseen
* The wall is covered in ducks. The bed is made. On the pillow is a pair of old shoes, with the toes together.
@else
* A small iron cabin with a bunk, a bucket and a round window. The whole of one wall is covered with drawings.
* There is a stoker with a cat. There is Percy. There is a gun with a hat on, dancing with another gun. There must be two hundred of them, and every one has got a name under it, and nobody in any of them is only a number.
* The bed is made. There is nobody in it. Old Nell's shoes are on the pillow, with the toes together, and a note in the left one.
lilavere: Dear {me}. You will be cross. They came in the night with a small boat, and they have moved me. He did not want to. He kept saying that it was dry there. It is a hot country, and the people in charge of it are two, and they finish each other's sentences.
lilavere: Please do not hurt the Admiral. He is not bad, he is only frightened, and he has never once been told that he was allowed to stop. I have made him a picture. I do not think that anybody had.
lilavere: I tried to count how many of them say good morning now. On Monday it was four. Today I lost count. L.
@set cabinseen
? The cabin goes up and down, a very little.
- She is not here.
  pip: We came all this way, and she is not...
  salla: She was here, boy. Look at it. There is a whole iron ship that will never go straight again.
- Take the shoes. Nell will want them.
  * Snips puts them in the bag, and ties the laces together, in a bow. It takes them three goes. Nobody helps, because Snips said not to.
@end
=== c4.top1
* The top deck is as long as a street, and somebody has painted a line down the middle. The wind has got up. There is nobody here but one very upright person, right at the far end, holding on to the rail with both hands.
=== c4.tinsnip1
@face tinsnip me
@cam tinsnip
tinsnip: That will do. That is close enough. You are WET. You are dripping on the line.
? He has a very grand hat, and there are drops of water on it. He is looking at the drops.
- Where have you taken the Queen?
  tinsnip: Ashore! Where it is DRY! I am not a monster. I would have gone with her. I asked. I ask every month. I have been asking for seven years.
- Your ship has stopped, Alfred.
  * There is a terrible silence.
  tinsnip: ...Who told you that?
  snips: She told a duck.
tinsnip: Do you know what this is? All of this? It is one enormous glass of water, and we are made of TIN. And he said, you, you have such a straight edge, you shall have the sea. And one does not say no to him. One does not say, Sire, please, I should like something with a floor.
tinsnip: It is the last one. I cut him this one, out there tonight, and then he has promised me a desk. In a room. With a carpet. I only have to do it the once more. Do not come any CLOSER!
@cam me
=== c4.tinsnip2
@cam tinfree
* He is sitting on the deck with his legs straight out in front of him, and he is wet through. He is waiting for it to happen. He looks at his left hand, and then he looks at his right hand.
tinfree: It has not... I am all over drops. I should be quite red by now.
? What do you do?
- Sit down next to him.
  * You sit down. The line is wet, and so are you. The two of you look at it for a while.
- Give him your handkerchief.
  * He takes it. He does not wipe anything. He just holds it.
salla: You are plated, you great goose. You could lie on the bottom for a hundred years. Did nobody ever tell you?
tinfree: No. They told me to wipe my feet.
* He looks out over the side. It may be the first time. The sea looks back at him. It is quite a different colour close to.
tinfree: She drew me in the ring, you know. She put a smile on it. I said, that is not regulation. I have had it framed.
tinfree: You are too late, I am afraid. My orders are on the table. I was only to hold the place still. He does the big ones himself.
@cam me
=== c4.tinfree
tinfree: One, two, three, and a small one. One, two, three, and a small one. Is it always like that?
salla: That is the swell off Gull Rock, Admiral. Yes. Always.
tinfree: But that is quite REGULAR. Why did nobody SAY?
=== c4.orders4
@if q:iron=4
* There is a chart on the table. It is not one of Salla's. There is no harbour on it, and no island, only sea. In the middle, somebody has drawn a circle with a compass.
@picture order4
@sound page
* "FOURTH CUTTING. One piece of sea, round, a mile across. You will know the place. It goes in and out. It must go in and out. I have tried bellows. E. S."
* And then, smaller, pressed so hard that it has gone through the paper: "Do not spill it."
@picture none
@give order4
? Nobody says anything. Then everybody does.
- A shape in the marsh. A hand in the wood. A face in the city.
  pip: And now... now it is going to breathe.
  brindle: Yes. Somebody is making somebody.
- He has tried bellows.
  snips: That is so SAD. Why is that so sad? He is the bad one!
salla: That is my fifth map. That is the one that I would not draw. I know where it is. All of us do. You cross it at slack water, and you do not talk.
salla: There is something under there, and it is asleep, and the whole tide goes in and out with it. My mother used to say that it was dreaming us. I am not having him put it in a DOLL.
@done iron
@quest fourthday
salla: Tonight, then. We lie up at the bell buoy, south of here, and we wait for the stars to come out. I steer by those.
@else
* There is a chart, and a wet ring where a teacup was.
@end

=== c4.bellbuoy
@if q:fourthday=0
* An old bell in an iron cage goes up, and down, and says one word each time, as if it was thinking about it.
salla: Let go the anchor, Mr. Splice.
@fade black
@set nightsail
@warp goodfaith 17 12 s
@fade in
@song seanight
* It gets dark. It gets very dark. You wait for the first star, all of you, on your backs on the hatch. You wait for some time.
pip: Is it cloudy?
salla: No.
* There is not one. There is a black sky, and a black sea, and one small yellow ship.
salla: ...That has never happened. I do not mean to me. I mean, there is not a word for it.
splice: Soup.
* Mr. Splice has made soup. He puts it in everybody's hands. Then he goes and sits by the anchor, with his back to all of you, so that you can talk.
@else
* The bell goes up, and down. It is not ringing for anybody. It is only keeping its hand in.
@end
=== c4.night1
* Pip is right at the front, where the ship stops. He has not touched his soup.
pip: Can I say something, and you do not say anything?
* You nod.
pip: I was thirteen on Lily... I was thirteen on the day of the siege. The actual day. I kept saying nearly, because it had been nearly for so long. And then it was that night, on the bridge, and I thought, oh. It was today. And then it was after midnight.
pip: And it is such a stupid thing to mind. With the city, and her, and everybody. So I did not say. And now I do not know how to stop saying nearly.
? What do you do?
- Happy birthday, Pip.
  * He does not say anything. He puts his face down on the rail, and his shoulders go up and down, and you stand next to him. It takes about as long as a cup of soup.
- Stand next to him. He said not to say anything.
  * You stand next to him. After a while he leans. He has got heavier since Reedwick. You had not noticed that.
pip: It is a good number, though. Thirteen.
@set gn.1
@count goodnights
=== c4.nightb1
pip: I am all right. I am just being it, for a bit.
=== c4.night2
* Brindle has her hand flat on the deck. When the ship goes up, it goes up. When the ship goes down, it goes down.
brindle: Feel that. In. And out. There is somebody under there who sleeps on their back.
brindle: I know a hill that does that. I have sat on it every spring, with a needle in my hand, and I have felt it go in, and out, and I have said to the novices: that is only the wind, dears. It gets into the paper.
? What do you say?
- What is in the hill, Brindle?
  brindle: You know what is in the hill. You have known since the wood. You are waiting for me to say it, and you are being so kind about it that I could throw something at you.
- You do not have to tell me tonight.
  brindle: No. But every time that I do not, it is one more. I know how it is done, you see. You only ever have to do it for one more day.
brindle: At the Hill. I shall say it out loud, in front of it. I owe it that. Now eat your soup.
@set gn.2
@count goodnights
=== c4.nightb2
brindle: In, and out. Go on. I am quite comfortable. I am having an argument with a floor.
=== c4.night3
* Snips is in the exact middle of the ship. They have got a piece of white paper, and they are not doing anything with it.
snips: Can I ask you a thing? He is a pair, is he not? The Emperor. He is a pair, like me. Only big.
? Yes. He is.
- You are nothing like him.
  snips: But how do you KNOW? I bet he had round tips once. Everybody starts with round tips.
- What are you thinking?
  snips: I am thinking, what if we get there, and I look at him, and I... what if I like him?
snips: He tried bellows. I keep thinking about it. He sat there, with bellows.
* Snips turns the paper over.
snips: I have never cut anything nice. I was made for snowflakes, and nobody ever let me. I was going to do one for Pip. It is his birthday. Was. I heard. I hear everything, I have not got any ears, it all just goes in.
? What do you say?
- Then do it.
  * It takes a long time. Fold, and fold, and fold, and then one cut, so small that you hardly hear it. Snips opens it out. It has got eight points, and one of them is longer than the rest.
- It does not have to be perfect.
  * Fold, and fold, and fold, and one cut. Snips opens it out. It has got eight points, and one of them is longer than the rest. "That is the one he will like," says Snips.
snips: It is a STAR. It is not a snowflake, it came out a star! Well. There are none up there. So.
@set gn.3
@count goodnights
=== c4.nightb3
snips: I gave it to him. He said that it was wonky. He put it inside his HAT.
=== c4.night4
* Salla is sitting under the lamp with one boot off. She has got a chart on her knee, and there is not a mark on it.
salla: I thought, I will draw this one. So that somebody has got it, after. And I sit here, and I cannot think who I would be drawing it for.
? What do you say?
- For Limpet.
  salla: Limpet. Yes. "Here is a thing your aunt did not sell." It would want a frame.
- What was she like? Tansy?
  salla: Bossy. Tall. She did my hair so tight that I could not shut my eyes. I sent her a hat, out of the second purse. She sent it back. She said, where did you get this? She KNEW. She never asked me either. We are a family of people who do not ask.
salla: If you find how to wake them. The Flats. There were nine at Eft Cove. I would like to be standing there. I do not mind if she hits me. I would just like to be standing there.
? She looks at you, sideways.
- You will be.
  salla: You say that as if you were steering. ...All right.
- I cannot promise it.
  salla: No. Good. I would not have believed you. I would have liked you less.
salla: Go and get some sleep, Sir Knight. When I ring that bell, I want you on the wheel. My hands are not quite steady, and I am not going to tell anybody but you.
@set gn.4
@count goodnights
=== c4.nightb4
salla: The wheel is there. I am here. Everything is where it ought to be, except the sky.

=== c4.noback
* Behind you is the same black as in front of you. You came to see what it was.
=== c4.tide1
* There is no wind. The ship goes on just the same. In, and she slides forward. Out, and she slides back a little less.
* In front of you the sea is as round as a plate, and as black as ink, and in the middle of the plate something is standing on the water with its wings shut.
salla: Nobody talk.
=== c4.octavo1
@song none
@cam octavo
* It opens its wings. They go on opening. They are the blue that the sky is just before it is black, and they are full of small holes, thousands of them. There ought to be light coming through. Somebody has sewn them up. Every one, with a stitch of red.
@sound horn
salla: Those are the... Oh, no. Oh, they never. Those are the STARS.
* Eight threads go down from him into the water, as tight as anchor ropes. Every time that the sea breathes in, he pulls. He is trying not to.
octavo: Please... stand back... it goes with me... when I pull... and I cannot remember... how it goes...
* He is humming. It is four notes, and then it stops, and then it begins again.
@cam me
=== c4.octavo2
@sound snap
@heal
@cam octavofree
* The last stitch goes. For a moment there is nothing. Then, low down, over the edge of the sea, there is one star. Then there are two.
* Then there is all of it.
octavo: There. There. Oh, that is better. I had got so many eyes shut.
? What do you say?
- They are beautiful.
  octavo: Do you know what they are? I will tell you. Nobody ever asks. Everybody thinks that somebody must have lit them.
- What was it that you were humming?
  octavo: They always hummed it, when they were working. The one with the hands. Four notes. I had it from them, on the fourth night, in the dark. I will show you.
octavo: It was all black, on the fourth day. I was one big sheet of black. And the hands stopped, and the hands said: it wants light. And there was somebody sitting on the edge of the table. Small, and bright, and quick. And he said: let me! Let me do it!
octavo: And he took his point, and he pricked. One, and one, and one. All night. So carefully. Not one of them is torn. Every star that you ever saw is a hole that he made, because he was asked to. And the hands held me up to the lamp, and they said: LOOK what you did.
* It is very quiet.
snips: Who? Who was it? Who was on the table?
octavo: Why, Scissors. He was so proud. He kept on asking them to hold me up again.
@song none
* Brindle has her hand over her mouth. She is humming, behind it. It is four notes. It is the same four.
brindle: That is... we sing that. When we wrap the hill. We have sung that for a thousand years. I thought that it was OURS.
@shake 2
@sound growl
octavo: Oh. Listen. It has stopped breathing. It is holding its breath. He is COMING. Get away, small ones, get away! He is going to do it himself!
@goto c4.bladesgo
=== c4.bladesgo
@set blades
@cam me
@fx cut 33 17
@sound horn
@shake 3
* The sea on both sides of you stands up. It is steel. Two blades, a mile long, come up out of the water with the stars running down them. They are open. They have already begun not to be.
salla: BOTH sides! Hard over! East, there is a gap, where they cross! We go THROUGH it! Now, now, NOW!
@race blades 11 44 17
=== race.blades
@if race.blades.win
@goto c4.shipcut
@else
@count bladetries
@if c:bladetries>1
* A great dark wing comes down behind the ship, and pushes.
octavo: Go! GO!
@goto c4.shipcut
@else
* A wave picks the ship up, turns her round, and puts her back where she was. The blades are closer. You can hear them breathing in.
salla: AGAIN! She will do it! She is only shy!
@warp tideheart 26 17 e
@goto c4.bladesgo
@end
@end
=== c4.shipcut
@song none
@fade white
@picture blades
@fade in
* You are in the gap, where the one blade goes over the other. There is steel on the left, and there is steel on the right, and there is about a hand between them and the paint.
salla: ...We are through. We could be through. One more length, and we are out the other side.
* She has not let go of the wheel. She is looking back over her shoulder, at the round black water, and it is holding its breath.
salla: And then they shut.
? She looks at you.
- What does a blade do, if there is something in the way?
  salla: It gets a notch in it. And it never closes right again. Ask any scissor.
  snips: That is TRUE. That is my very worst dream.
- It is your ship, Captain.
  salla: Yes. It is, is it not? I paid for her with my own money. She is the only thing that I ever did.
salla: She is oak, and she is forty years old, and there are nine thousand iron nails in her, and I know that because I counted. Sixty to the yard. Paid in full.
* She takes the rope off the hook, and she lashes the wheel. She ties a good knot. She pats it.
salla: Everybody off. Mr. Splice, the small boat. That is an order. I say jump.
pip: How far?
salla: As far as you CAN!
@sound bigcut
@shake 3
@wait 1.2
* You have heard it twice. It is not loud. It is two blades as long as a road, closing, and they do not hurry.
* Snip.
* No.
* It does not say snip. It says something that it has never said before. It says CRUNCH.
@shake 3
@picture broken
@song seanight
* The Good Faith is standing on end between the blades, in two halves, with every nail that she has got. The steel screams. It tries again. It shakes from one end to the other, and a piece falls out of the edge, as big as a door, and goes into the sea hissing.
* And then very slowly, for the first time since the first morning, the great shears open again, and they have got nothing.
* The sea breathes out.
* It is a long breath. It goes on, and on. It has got you in it.
@fade black
@picture farroom
@fade in
* A long way away, in the mountains, there is a room with one lamp. Somebody very large sits there with a pair of cold hands. He is turning a new notch round and round, in the light.
farvoice: Who was on that ship?
* Nobody says anything. There are a good many people in the room, and they are all looking at the carpet.
farvoice: I asked a question.
* "Nobody, Sire. Some frogs, Sire. A newt. And... there was a pair of scissors, Sire. A small one. With round tips."
* The lamp ticks. The big hands have stopped.
farvoice: ...Say that again.
@fade black
@picture none
@unset nightsail
@unset blades
@set shipcut
@heal
@warp ashbeach 12 15 e
@fade in
@song ashshore
* Something is licking your face. It is the sea. It is quite warm, and it seems to be sorry.

=== c4.shore2
@cam salla
* Salla is sitting on a plank with her feet in the water. She has got half a nameplate on her knee. Everybody is here. You have counted them three times.
salla: Four, and me. And that soup-maker rowed the other way, with the front half in tow. He shouted something. I think that it was "mm".
? What do you say?
- I am sorry about your ship.
  salla: Do not be. She was called The Good Faith for forty years, and last night was the first time that she was.
- You stopped him. Nobody ever has.
  salla: A door stopped him. I only left it in the way.
snips: I SWAM. Did anybody see? I was all steel and I was in the sea and I swam! I held on to Pip, but I was SWIMMING while I held on!
pip: I am thirteen. I just want everybody to know that. I was in a shipwreck when I was thirteen.
* Out over the water it is getting light. There is one star left, low down. While you look at it, it goes out, and on again, twice. Somebody up there has got the hang of winking.
@give starfold
* In your pocket there is a small, folded, dark blue thing, that was not there before. If you hold it to your ear, somebody is humming.
brindle: Four notes. Light, and sky, and land, and now that one. Three to go. And then we can wake him. Croakley. And your sister, dear. And all of them.
* Salla does not say anything. She turns the plate over, and over. FAITH, it says, on the one side, and nothing on the other.
salla: So where is this? I will tell you where. There is ash in the sand, and it is hot, and it is not eight o'clock. That is Ashfold. I drew the outside of it once, and I did not go in.
salla: Your Queen is in there. She has got two days on us, and no shoes.
snips: We have got her shoes. I tied them.
@give nameboard
@cam me
@done fourthday
@set ch4done
@picture shore4
* They found the ship's biscuits, and one kettle. They sat in a row on the edge of a new country, and looked back at the sea, which went in, and out, and in, and out, and nobody had cut it.
* On the inside of a tinkerer's hat there was a paper star with eight points, one longer than the rest. It was soaked through. He had put it on a stone to dry.
@picture none
@end ch4
@quest hotsand

=== c4.bollard
bollard: Harbour is open. Reason: open. I have been saying it all day. Open. Open.
=== c4.bollardafter
bollard: Half a ship came in on Tuesday, backwards, with Splice sitting on it. He tied her up. He said "mm". Then he went to bed for a week.
bollard: Caulk took one look at her and began to cry, and then he began to saw. The other half is new. We call her what it says on the front. THE GOOD. I think that it suits her.
=== c4.caulkafter
caulk: There she is! Front half oak, back half a chapel door, two carts and somebody's piano! She will go! She will go in a slightly different KEY!
caulk: Do you know what I pulled out of her? One steel splinter as long as my arm. I have it over the mantelpiece. I say good morning to it. I say: CRUNCH!
=== c4.caulk
caulk: Tar! That is the secret! People say, what is wrong with it, and I say, not enough TAR!
? Caulk hits something, for joy.
- Can I use the forge?
  caulk: You can use the forge! You can use the hammer! If you hit your thumb you can use the BUCKET!
- What are you building?
  caulk: A boat! I do not know which one yet! You have to hit it for a bit, until it says!
=== c4.brine
brine: What will you have? There is dry, and there is very dry. It is a dry house. It is the only thing in this town that is.
? Ask about the sign?
- Why The Dry Newt?
  brine: My great-grandfather won it off a newt at cards. She said that she would be back for it when she had dried out. We keep a chair for her.
- Nothing, thank you.
  brine: One nothing. That will be nothing. I have regulars who drink it all day.
=== c4.brineafter
brine: He came in on Sunday. The Admiral. He stood on the mat for half an hour, and I said, are you coming in? And he said: is it dry? And I said, read the SIGN.
=== c4.newtpic
* A painting of a newt with very good cheekbones, and a hand of cards. On the frame it says: BACK SOON.
=== c4.tinland
tinland: They have given me a chair with four legs and a floor under all of them. I sat in it for two days. Then I found that I was looking out of the window.
? How is it, on dry land?
- Do you miss it?
  tinland: One, two, three, and a small one. I was out on the pier this morning. Only as far as the third plank. An old lady held my elbow.
- What will you do now?
  tinland: There is a boy with a crab who says that he can teach me to paddle. I have ordered a second ring. The first one is going to stay on the wall.
=== c4.halfpenny
halfpenny: My cousin Tuppence sells everything for a penny less than it is worth, and look at her! I take off a halfpenny, and I SLEEP.
@shop halfpenny
=== c4.quaykid
quaykid: This is Gerald. He goes sideways. If you want him to go forwards you have to stand THERE.
=== c4.tock
tock: The sea. Is very. Quick. I do not. Approve. I have got. A boat. For the letters. It leaves. When it is. Ready. It has never. Been late. Nobody knows. When it goes.
=== c4.tockferry
tock: The other shore? I go. There. With the post. There is nobody. To post to. Yet. But you. Never know.
? Go with Tock?
- Yes, please.
  tock: Then sit. Down. It takes. As long. As it takes.
  @fade black
  @warp ashbeach 21 16 n
  @fade in
  * It takes as long as it takes.
- Not today.
  tock: I shall be. Here. I am. Generally. Here.
=== c4.tockback
tock: Hot. I do not. Mind it. I have got. My own. Shade.
? Go back to Saltwhistle with the post?
- Yes, please.
  @fade black
  @warp saltwhistle 20 29 s
  @fade in
  tock: There. I told you. I am never. Late.
- Not yet.
  tock: No. You look. Busy.
=== c4.halfname
* A plank, stuck upright in the sand. There are two nails in it, and nothing on them. The name is in your bag.
@if d:fourthday
* Somebody has scratched some words with a point. It is very neat, for a first try. SHE WAS A GOOD SHIP. SHE WAS IN THE WAY.
@end

=== c4.crabs1
crabjudge: ORDER! Order! The court of the South Beach is in session! Bring in the accused!
* You look behind you. There is nobody there. A lot of small black eyes on sticks are looking at you.
crabclerk: That on the morning of today, on a public beach, in front of children, the accused did walk FORWARDS!
@sound growl
* There is a shocked clicking, all along the sand.
? How do you plead?
- Not guilty. I was going somewhere.
  crabjudge: They all say that! Nobody was ever going somewhere! One goes ALONG!
- Guilty. I have done it for years.
  crabjudge: YEARS! ...The court thanks the accused for being honest. The court is going to need to sit down.
brindle: With respect, my lord, every frog walks forwards.
crabjudge: Then where are their witnesses? I must have TWO. The law says so. I am the law. I say so. Somebody who has seen you go sideways, or backwards, or not at all!
snips: There was that gull! And the sign! We walked right past the sign, and it did not say a thing!
@quest crabs
=== c4.crabswait
crabjudge: Two witnesses! Two! One for each claw! Low tide will not wait! Well, it will. It will be back at six.
=== c4.crabclerk
crabclerk: I write it all down. Then the tide comes in. It is a very clean record.
=== c4.wit1
gullwit: Mine.
? Will you speak up for us in court?
- Did you see me walk sideways?
  gullwit: Mine.
  pip: He says yes. I think.
- There is a sandwich in it.
  gullwit: ...Mine?
  * He has never said it as a question before. You can see that it moves him.
@set wit.1
@count witness
* He agrees to appear. He will be along as soon as he has eaten the evidence.
=== c4.wit2
@if q:crabs=0
@if wit.2
* The sign still says what it said. It is a very reliable witness.
@else
* A wooden sign. It says: KEEP LEFT.
snips: That is it! That is IT! If you keep left then you are going SIDEWAYS! It is the LAW! It is on a STICK!
@set wit.2
@count witness
@end
@else
* A wooden sign. It says: KEEP LEFT. It does not say of what.
@end
=== c4.crabs3
crabjudge: Call the first witness!
gullwit: Mine!
crabjudge: The witness says that he saw the accused, that they were his, and that they went sideways. Call the second!
* The sign is read out. It takes some time, because the clerk goes from right to left.
crabjudge: "Keep left." I see. I see! Then it was not walking forwards at all! It was walking sideways, and FACING THE WRONG WAY! It is a very easy mistake to make! NOT GUILTY!
@sound heal
* A great clicking breaks out along the beach. It might be applause. Two of the jury get married.
@if beat.s1
crabclerk: And the court would like to say, about the string. There were some who had string on them, and could not go sideways any more. They have come home. The court has got nine legs left, and it lifts one of them to you.
@else
crabclerk: The court would like to add, about the string. Some of us have got string on, and it makes us stand in the way. If you should meet one, please be so kind.
@end
@done crabs
=== c4.crabsafter
crabjudge: Ah! The one who faces the wrong way! Carry on! Mind your step! All of them!

=== c4.dipper
dipper: Chowder! Hot! Hundred years old, and never been cold!
=== c4.chowder1
dipper: You are looking at the pot. They all do. My gran lit that fire, and it has not been out since. You take a bowl out, you put something in. So it is never empty, and it is never the same, and it is always the first one.
? What is in it?
- What is actually in it?
  dipper: Well, there you have got me. I know what I put in. I do not know what she put in, and it is all still in there. Somewhere.
- It smells very good.
  dipper: That is Thursday. You want to come back on a Thursday.
dipper: Trouble is, they came round, the ones with the points. They had nine bowls each, and put nothing in. It is down to the bottom. I have not seen the bottom since I was six. I do not like it. It looks back.
dipper: Samphire, five good bunches. And five lumps of grey salt, from the pans. Then we shall see.
@quest chowder
=== c4.chowderwait
dipper: Samphire, off the beach. Salt, from the squares. I am stirring very, very slowly.
=== c4.chowder2
@take samphire 5
@take seasalt 5
* It goes in, a handful at a time. The pot thinks about it. Then it begins to say blop.
dipper: There. Now you have a look, while it is still thin. Go on. I never dared.
? You look down into the pot.
- What is at the bottom?
  * There is a spoon. It is stuck to the bottom, and it must have been there for a hundred years. It has a name on it: ELSIE.
- Shut your eyes, and use the ladle.
  * The ladle goes clink. Up comes a spoon, black with age. There is a name on it: ELSIE.
dipper: That is gran. That is my gran's own SPOON. She used to say, there is a bit of me in every bowl. We all thought that it was just a thing that she said!
* Dipper looks at the spoon for a while. Then Dipper wipes it, and puts it back in the pot.
dipper: Best leave it. It would not taste the same.
@done chowder
@if n:thursday
* You have a bowl each. It tastes of smoke, and the sea, and somebody who was pleased to see you.
@end
=== c4.chowderafter
dipper: Blop, it says. Listen to that. That is a happy pot.

=== c4.knot1
* Over the bar hangs a knot. It is as big as a cabbage, and as black as a boot. There are a good many fingerprints on it.
brine: Undo it, and you drink free for life. It is on a card. My great-grandfather wrote the card.
? How long has it been there?
- Has nobody ever done it?
  brine: Sailors. Professors. A gentleman with a hammer. There was a lady who sat with it for a week, and then she married the gentleman with the hammer.
- Can Snips cut it?
  snips: I could! I am right here!
  brine: Cut, it says on the card, does not count. He thought of everything, except who tied it.
brine: The old ones know something. Mrs. Cockle, on the quay. That old pilot. Caulk. Each of them tells it differently, and then they all go and look out of the window.
@quest knot
=== c4.kn1
cockle: That knot? My mother put a turn in that. So did hers. You did it on the day that they sailed. One turn, and you pulled it tight, and you did not cry until you were outside.
@set kn.1
@count knotasks
=== c4.kn2
pilot: It is not a knot, it is a rope! One rope! Every boat that went out left a yard of its own line there, spliced on at the end. I put mine in when I was fourteen. I came back, so I was supposed to take it out again. I went to do it. I could not find which one was me.
@set kn.2
@count knotasks
=== c4.kn3
caulk: The knot! Ha! You know what is holding up that beam? Have you LOOKED at that beam? It is rotten right through! I said to Brine, I said, it is only the KNOT!
@set kn.3
@count knotasks
=== c4.bigknot
@if d:knot
* There is a new knot over the bar. It is quite small. It has got one turn in it, and it is yours.
@else
@if q:knot=1
* You stand on a chair. Close to, it is not black at all. It is a hundred different ropes, thin and thick, blue and brown and white. Every one goes in, and not one comes out.
? What do you do?
- Pull it.
  * It gets a little tighter. Behind you, very quietly, the whole inn breathes in.
  @goto c4.knotlast
- Ask Snips to cut it.
  snips: I do not want to. I just looked at it, and I do not want to. It would go snip, and then it would only be string.
  @goto c4.knotlast
- Leave it as it is.
  @goto c4.knotlast
@else
* A knot, as big as a cabbage. The longer you look, the more ends it has not got.
@end
@end
=== c4.knotlast
pip: It is not a knot. I mean, it is not a puzzle. Everybody in it is somebody that somebody was waiting for.
@if with:salla
salla: There is a green bit, there, on the left. That is me. Fourteen years old. I pulled it so tight that my mother laughed.
@end
? You have got a piece of rope in your pocket. You have had it since Reedwick.
- Tie it on.
  * One turn. You pull it tight. Nobody in the inn is looking at you. They are all looking out of the window.
  brine: ...Well, that is not undoing it. That is the opposite. I shall have to charge you.
- Not yet. I am not leaving.
  * Pip looks at you, and then he ties his own on, and pulls it tight. "One of us is," says Pip.
  brine: That is not undoing it. That is the opposite.
* Brine reaches up behind the beam, and takes down another one. It is small and hard and very old, like a walnut.
brine: This was my great-grandmother's. She made it to practise on. She used to say that a knot is only a way of holding on to something with nobody's hands. You had better have it. You are always going off somewhere.
@done knot

=== c4.cockle
cockle: Straight back! Kick from the hip! I taught this whole town to swim, and I will teach you, if you stand still.
=== c4.swim1
cockle: You. With the points. You have walked round my nets three times, and each time you went a bit further from the water.
snips: I was looking at the... nets. They have got such good holes.
cockle: How deep is it, you said to my nephew. In a general sort of way. And then you said: and what happens to steel?
* Snips has gone rather small.
snips: It goes down. I know that it goes down. I dropped a spoon in the moat once. It did not come back up. I have been thinking about that spoon.
? What do you say?
- Why did you not tell us?
  snips: Because then you would not take me! You would say, it is too wet for Snips, and you would go on without... and you would be RIGHT!
- We are not going without you.
  snips: But what if I fall IN?
  pip: Then I jump in after you. Obviously.
cockle: Nobody goes in after anybody. Everybody in this town swims. Six good bits of driftwood, dry ones, with a bit of cork in them. And we shall see about what steel does.
@quest swim
=== c4.swimwait
@if q:swim=0
cockle: Six bits of driftwood! Dry ones! It is lying all over the beach, it is only a matter of bending down!
@else
cockle: The post is on the south beach, and the flat rock is out past it. Go beside them. Not in front, and not holding on. BESIDE. That is the whole of teaching.
@end
=== c4.swim2
@take driftwood 6
* Mrs. Cockle ties the driftwood round Snips, with a good deal of string. Snips looks like a very small raft with a worried expression.
cockle: In.
snips: But...
cockle: In.
@sound splash
* There is a splash. There is a long moment with nobody in it. Then up comes a handle. Then up comes the other one.
snips: I AM ON TOP OF IT! I am on top of the SEA! It is holding me UP! Why is it holding me UP?
cockle: It holds everybody up. You only have to stop fighting it. Took me nine years to teach that to my husband, and he was a cork merchant.
cockle: Now. The tide is out at the flats. There is a post, and there is a flat rock with some water in between. Your friend swims it. You wade next to them. Be there before it turns.
@set swimlesson
=== c4.swimpost
@if q:swim=2
? A post, with a rope on it. Out there is a flat rock, and the sun is on it. Snips is already in up to the ears that they have not got.
- Go.
  snips: Do not go in front! Do not hold on! Do not... all right. All right. NOW!
  @race float 12 92 66
- Not yet.
  snips: Good. Good! I was not ready either! I was only LOOKING ready!
@else
* A post for tying a rope to. Somebody has cut a row of marks in it, very low down. They are the heights of children.
@end
=== race.float
@if race.float.win
* You get there together. That is the whole point of it. Snips lies flat on the warm rock with their handles out, and laughs until they hiccup.
snips: I did not touch the bottom. I did not touch it ONCE. I want to do it again. I want to live here!
@else
* The tide turns, and the water comes up to your chin. Snips has to tow you back. They will be telling people about that for years.
@end
=== c4.swim4
cockle: Well?
snips: I went ALL the way! I went over the deep bit! I looked down into it, and it was so far, and I thought of my spoon, and I waved!
cockle: Hm. Your kick is a disgrace.
* She ties a cork on a string, and hangs it round Snips, and does it up twice. Then she turns round, and has something the matter with her nets for a while.
@done swim

=== c4.twill
twill: Needle, thread, needle, thread. You have to sing it, or it goes crooked.
=== c4.red1
@cam twill
* The loft is as long as a ship. At the far end hangs a sail as red as a cut. It is moving, a little. All of the windows are shut.
twill: Do not touch it. ...It holds on.
twill: They brought their own thread, you know. They said, use ours. It ran so smoothly. I did forty sails in a month. I had never been so quick. I used to dream about it, going in and out, in and out. It says something, if you listen.
? We know what it says.
- What happened to the boats?
  twill: Six went from here, under my sails. My cousin was on one. They went out, and they could not come about. The wind changed, and the sails did not. They just went on. It says stay, but it does not say where.
- You did not know.
  twill: I knew that I had never sewn anything that wanted so much not to be unpicked. I am a sailmaker, love. That is what knowing IS.
twill: There are three of mine still up along the coast. They have got them on poles, for flags. I cannot go near them. I start sewing. If somebody would cut them down... And if you had six lengths of honest cloth, then I would make them again. With my own thread. As slowly as I like.
@cam me
@quest redsails
=== c4.redwait
twill: Three red ones, on the coast road. And six lengths of plain. I have threaded my needle nine times today. I keep taking it out again.
=== c4.loftsail
* It is very soft. When you take your hand away it comes with you, a little.
=== c4.redsail1
@set rs.1
@goto c4.redsailcut
=== c4.redsail2
@set rs.2
@goto c4.redsailcut
=== c4.redsail3
@set rs.3
@goto c4.redsailcut
=== c4.redsailcut
* A red sail on a pole, by the side of the road. There is no wind, and it is as full as if there was.
? The edge of it turns towards you.
- Snips cuts the rope.
  snips: There! Go on! You can go now!
  * It lets out its breath. All at once it is only a big sheet, and it is not even very red.
- Unpick it. One stitch at a time.
  * It takes a while. At every stitch it pulls a bit less. At the last one it turns over in the grass, like somebody in bed.
@sound snap
@count sailscut
=== c4.red3
@take sailcloth 6
twill: You have got them down? All three? Then I will do this one now. You had better hold the other end.
* She takes the red sail out of the frame. She has a very small pair of scissors on a ribbon round her neck. She has to begin four times.
* It takes until dark. When the last red thread comes out she drops it in the stove. It goes off like a match.
twill: There were eleven thousand stitches in that. I remember every one. I thought, if I can take them out again, one at a time, then that is... It does not bring them back.
? What do you say?
- No. But the next ones will turn round.
  twill: Yes. Yes. They will come about like swans.
- What will you sew next?
  twill: A sail for a very little boat. Two people. I shall go as far as the wind does, and see if I can shout.
twill: Here is the pattern for a coat. It was a sail once. It is a very good thing, to have been something bad, and to be warm now.
@done redsails

=== c4.lightshut
keeper: Not up there! Sorry. Not up there. It has only just stopped looking this way.
=== c4.wick
keeper: Did you see anything? When you came past. Did it... turn?
=== c4.light1
* He is thin and pale, and has not slept. He is standing with his back against the lighthouse, like somebody holding a door shut.
keeper: You go up, and you light it. You wind it, and you come down. Twenty years. Then on the ninth I went up, and it was lit.
? By whom?
- Who lit it?
  keeper: It was looking out to sea. Then it heard me on the stairs, and it turned ROUND.
- Perhaps the wind did it.
  keeper: I said that. I went on saying that for a week. Then I moved into the shed.
keeper: Two boats have gone on to the rocks since. They steered for the light. You do, you know. You have to. You look at it, and you feel that somebody is... It LOOKS at you, that is all. A light is not supposed to look at you.
@quest light
=== c4.lightwait
keeper: A hundred and twelve stairs. The ninth one creaks. Do not tread on it. It LISTENS.
=== c4.lamproom
* A hundred and twelve stairs, and you trod on the ninth one. The room at the top is all glass. In the middle, where the lamp should be, there is a slow yellow light, and it is going round.
=== c4.glim1
@cam glim
* The light goes over the wall. It goes over Pip. It goes a little way on, and it stops, and then it comes back.
@sound growl
* Behind the light there is a face. It fills up the whole of the lamp. It has a great many teeth, and the light hangs in front of them on a string, and round the string there is some red.
pip: That is a FISH. They have put a FISH in the LAMP!
@cam me
=== c4.glim2
@sound snap
* The big fish blinks. The light in front of him goes low, and warm.
@cam glimfree
glimfree: Are there still... some down there? In the dark? I was told: turn it. I was told: bring them here. I said, but there are rocks. It said, stay.
? What do you say?
- You can go home now.
  glimfree: It is very black, at home. That is why I have got this. You sit quite still, and hold it up, and they come. The little ones. They only want to see where they are. I have never in my life put it out while somebody was looking.
- Did you mean to look at them?
  glimfree: I was trying to say NO. With my eyes. I have only got the one light.
* He looks out over the water. It is getting dark, and far out there is one small boat, looking for the way in.
glimfree: ...Is somebody going to see to that?
@cam me
=== c4.glimchat
glimfree: On, and round. On, and round. That one is Mrs. Cockle's nephew. He always comes in too wide.
=== c4.lamplook
* The glass has been polished. There is a bucket of sea in the lamp now, with steps up to it, and a cushion.
=== c4.light3
keeper: You are alive. It has turned off! No. It is on. It is... it is a different sort of on.
? Tell him about Old Glim.
- He is a fish, and he is very sorry.
  keeper: A FISH? ...And he wants to STAY?
- You have got a new assistant.
  keeper: I have never had an assistant. I have never had anybody. It is a hundred and twelve stairs.
* He looks up. The light comes round, over the harbour, and over the town. When it gets to Wick, it dips, very politely, like a hat.
keeper: ...Does he take milk?
@done light

=== c4.nell
nell: How am I? That is two people this week. I am very well, my love. My knees are bad, and I am very well.
=== c4.thurs1
* Old Nell has got the teapot between her hands. There are two cups.
nell: You have been in the caves. You smell of it. They say that there are sailors in there, that sit in rows.
? What do you tell her?
- The crew of the Thursday Boat.
  * She does not say anything for a while. She turns one of the cups the right way round.
- Who are you waiting for, Nell?
  * She turns one of the cups the right way round.
nell: He went out for a loaf. There is no baker on this side, there never has been, you go across on the Thursday boat. I said get a brown one. He said, I will be back before that tea is cold. And there was a wind.
nell: I am not a silly woman. I know what forty years is. I only thought, somebody ought to keep it warm. So that it was not him who was wrong.
nell: If there was a big one, with them. With his hat in his lap. You might ask him if he knows what day it is. He never did know what day it was.
@quest thursday
=== c4.thurswait
@if q:thursday=0
nell: He is a big man. You could not miss him. He used to have to come in at our door sideways.
@else
nell: The Thursday Boat had a green stripe. I painted it. I got it on my good skirt.
@end
=== c4.thurs2
bosunfree: Is it Thursday?
? What do you tell him?
- Nell would like to know if you know what day it is.
  bosunfree: Nell.
- Brown bread. You went out for a loaf.
  bosunfree: Brown. It was brown. She said... Nell said...
* It comes up slowly, from a long way down, like something on a rope. You can see it come up through him. When it gets to his face he has to sit.
bosunfree: She will have let it go cold. She will be so cross. How long is it? No. Do not say. She was twenty-six.
bosunfree: I cannot go to her like this. Look at me. I am all wet. I am mostly water. I cannot come up on the dry, I would only run away between the boards. And she would see.
bosunfree: There was my pipe. My father's. I piped it every night, when I came round the point. One long, two short. It means: come home, your tea is ready. Only I did it the other way about. I did it to say that I was coming. If she heard that, then she would know that it was only me.
@set bosunasked
=== c4.thursboat
@if q:thursday=1
* She lies on her side with her keel in the sand. She was only small. There is a stripe along her, and under the weed it is still green.
* In the locker by the tiller there is a loaf tin. It is shut tight. There is no bread in it any more, but there is a silver pipe, wrapped in a clean handkerchief, to keep it dry.
* He got the loaf. He had been on his way back.
@set gotpipe
@sound quest
@else
* A small boat with a green stripe, on her side in the sand. She looks as if she had only lain down for a minute.
@end
=== c4.thurs3
* You put the pipe in her hand. She knows what it is before she opens the handkerchief. She feels along it with her thumb, to where there is a dent.
nell: I did that. I threw it at him. I missed.
? Tell her?
- He remembers. He says that you will be cross.
  nell: I AM cross. I have been cross for forty years. I have got very good at it.
- He got the loaf, Nell. He was on his way back.
  * She nods, and goes on nodding for a bit.
nell: And he will not come up, because he is all wet, and I might see. The great lump. I have been married to him for forty-two years, and he was here for two of them. As if I minded about WET.
nell: What is today?
pip: It is... I think that it is Thursday.
* She picks up the teapot. She puts it back in its sock. She picks up both of the cups, and holds out her elbow, and Pip takes it.
nell: There is a stone on the south beach. The tide goes out past it, at six. It is not the land there, and it is not the sea. It is about halfway. I should think that a person could manage halfway.
@set nellknows
@set nellgone
=== c4.tidestone
@if q:thursday=3
@bring nella 51 63 s nell
@cam nella
* The tide is a long way out. Old Nell is standing by the stone, up to her ankles, with her skirt tucked up. She has brought the pot, and the two cups. She has brushed her hair.
* She blows the pipe. One long, and two short.
* Nothing happens. The little waves come in, and go out. Pip has got hold of your sleeve.
@wait 0.8
* Then something answers. It is not a pipe. It is somebody whistling through his fingers, not very well, because they are wet.
@bring bosuna 53 64 w bosun*
bosunbeach: Nell. I got held up.
nella: So I see.
bosunbeach: Do not look at me.
nella: I have come all the way down here to look at you. Stand still. ...You have got thin.
bosunbeach: You have got...
nella: Mind.
bosunbeach: ...the pot. I was going to say, you have got the pot.
* She pours it out. It is still hot. She has always known how to keep it hot. She holds out the cup, and he takes it. Some of the sea runs down his sleeve and into the saucer. Neither of them says anything about it.
? What do you do?
- Go away, quietly.
  * You go away, quietly. Brindle has something in her eye, and Snips has something in both of theirs. When you look back from the road there are two people sitting on a stone. The tide is coming in all round them, and they have not noticed.
- Stay a moment longer.
  bosunbeach: It is brown. I got a brown one.
  nella: I should think so.
  * Then you go away, quietly.
@away nella
@away bosuna
@cam me
@done thursday
@else
@if d:thursday
* Two cups are standing on the stone, upside down, to dry.
@else
* A stone in the shallows, as high as your chest. It has a green line round it. Twice a day it is on the land, and twice a day it is in the sea.
@end
@end
=== c4.nellbeach
nell: Every day, now, at six. And at six in the morning, if I am up. I am up. How are YOU, my love?
=== c4.bosunbeach
bosunbeach: I know what day it is. It is today.

=== c4.limpet
limpet: I am eleven, but I am nearly twelve. I can tie nine knots. I can hold my breath for as long as you like. I am not LOST, I live here.
? Limpet has got a coat on that is much too big for her. It has brass buttons.
- That is a good coat.
  limpet: It is my aunt's. She thinks that she lost it.
- Who looks after you?
  limpet: Brine does. And Mrs. Cockle, and Dipper, and all of them. It is like having two hundred mothers. I had one good one, before.
=== c4.nearly1
* This is a barrel for salt fish. It has got an air hole in it, and a cushion. It sneezes.
? You knock on the lid.
- Is there somebody in there?
  limpet: ...No. This is fish.
- What a big barrel of fish.
  limpet: Yes. We are all fish in here. Please go away.
@cam me
@bring limpeta 22 12 e limpet
* Out comes a hat, and then a coat with one button too many, and in the middle of them there is Limpet.
salla: LIMPET!
limpeta: I am nearly TWELVE! I can tie nine knots! You were just going to GO again! You always go, and you say it is only till Friday, and I am always the one who is standing there!
* Salla opens her mouth. Nothing comes out of it. It is probably the first time.
limpeta: I will not be any trouble. I will eat hardly anything. I want to hit an Admiral.
? Pip is looking at Limpet. He is looking at the coat, and the hat, and the much too big boots.
- Pip? You are very quiet.
  pip: That is me. That is what I looked LIKE. In the cart. ...Did you all just LET me?
- She is a bit like somebody.
  pip: Do not. I know. I KNOW. Oh, that is horrible. I was so SMALL.
brindle: You were nearly thirteen, dear. You told us several times.
pip: She has to go home. I know how that sounds. I would have bitten somebody who said that. But she has to. And somebody has to give her a thing to do, or she will only be in a different barrel by Friday.
@away limpeta
@quest nearly
=== c4.nearly2
bollard: She was where? In the fish?
pip: She needs a job. A real one. Not a "you be a good girl and mind the pier" one. She can tell. You can ALWAYS tell.
bollard: Hm. I have got a chain down, and a harbour that has been shut for two months, and forty boats that all want to go out at once. And they took my book.
* She takes the pencil from behind her left ear. She looks at it. She holds it out to Pip.
bollard: Every boat out. Every boat in. Name, time, who is on it. If it is not in the book, it is not there. If it does not come back, she rings the bell, and I go and get it. Can she write?
pip: She can write on a BARREL, from the INSIDE.
@set limpetjob
=== c4.nearly3
@cam limpet
limpet: I am not talking to you.
* Pip sits down on a crate, next to her. He does not say anything for a bit. Then he holds out the pencil.
pip: I went in a cart. When I was twelve. Everybody was looking after me, and I hated it. I thought, if I go, then I can stop the thing from having happened.
limpet: Did it?
pip: No. It is still... no. But I am all right. I have got them. And you have got two hundred people, and they are going to go out there tomorrow, in forty boats, and nobody is writing down who.
pip: If you had been standing there. That day. With a book. You would have known who was missing before it was dark. That is what I would want. I would want somebody to have it written DOWN.
* Limpet looks at the pencil. She takes it. She puts it behind her ear, and it falls out, and she puts it back.
limpet: Is she on it? My aunt? Do I write her down as well?
? What does Pip say?
- First page.
  pip: First page. The Good Faith. And then you leave a gap, for when we come in.
- Ask her yourself.
  salla: Mander, S. Out on the morning tide. Back... Put a question mark. No. Put Friday. And I will tell you if it is not. I will WRITE it to you, if it is not.
@cam me
@done nearly
=== c4.limpetafter
limpet: Out, nineteen. In, nineteen. I have not had to ring it yet. I polish it, though.
@if d:fourthday
limpet: The Good Faith came in on Tuesday. Half of it. I did not know what to put. I put: "Front."
@end

=== c4.turtle1
bollard: I have got an island that is not where I left it.
? Say that again?
- Islands do not move.
  bollard: That is what I put in the book. Monday, eleven o'clock: island, north of the lane. Tuesday, eleven o'clock: same island, different place. It has got the same trees on. I counted.
- Perhaps the chart is wrong.
  salla: It is NOT wrong. I drew that chart.
bollard: I cannot have it. People steer by those. Go and have a look at it. If it is an island, tell it to stop. If it is not, find out what I ought to write.
@quest turtle
=== c4.turtlewait
bollard: This morning it was off the wrecks, going north. An ISLAND. Going NORTH. I have had to buy a rubber.
=== c4.turtleisle
* It is a very nice island. It has got five trees, and a beach. It is also, very slowly, going up and down.
pip: I do not want to worry anybody, but I dropped a stone in that hole over there, and it said "ow".
=== c4.shellcrack
* The rock is split into big, even pieces, like a floor that somebody laid. Every piece has got rings in it. You count up to nine hundred, and then you lose your place.
=== c4.shell1
@cam shellback
* At the north end of the island there is a big wet hill. It has got two holes in it, and warm air comes out of them. It opens an eye.
@sound growl
shellback: Oh. There is somebody on me. I am so sorry. I have to go under now. It says to. I have to go under whenever anybody is on.
? Round its neck, as thick as a ship's rope, there is red thread.
- Hold on, everybody!
  shellback: Yes. Do. Oh dear.
- We can get that off you.
  shellback: Could you? I cannot reach. I have never been able to reach.
@cam me
=== c4.shell2
@sound snap
@heal
@cam shellfree
shellfree: Aaah. That was on my itchy bit.
shellfree: I had an elephant tree, you know. That is a real one, there. I had a family of goats. They came on a raft, and they were so pleased, and they said, look, an island! And then the thread came, and it said: go under. I went so SLOWLY. I kept saying, please could you all go and stand on the raft.
? What happened to the goats?
- Did they?
  shellfree: They thought that it was the tide. They were quite cross with it. They are on the Long Sand now. They wave.
- What would you like to do now?
  shellfree: Oh, I should like to be an island. I am good at it. I only used to move a very little, at night, when they were asleep, so that they would wake up in the sun.
@cam me
=== c4.shellchat
shellfree: You may stay as long as you like. If you hang your washing on the elephant tree, I shall turn round to the wind.
=== c4.turtle4
bollard: Well? What do I write?
? What does she write?
- "Turtle. Large. Please knock."
  bollard: Please... knock. Right.
- "Island. Friendly. Moves a bit at night, so that people wake up in the sun."
  * Bollard writes it all down. She has got very square handwriting. At the word sun she stops, and looks out of the window for a moment.
bollard: That has been on the chart for three hundred years, that island. My gran learned to walk on it. He might have SAID something.
@done turtle

=== c4.gull1
racegull: Mine.
? What is?
- This buoy?
  racegull: Mine.
- All of it?
  racegull: Mine.
pip: I think that he means the sea. The whole thing. He looks as if he does.
* The gull looks at the ship. He looks at a red buoy, a long way off to the south-east. He looks at the ship again. He puts up one foot, like somebody at a starting line.
salla: Is that bird challenging me?
racegull: ...MINE!
@quest gullrace
@goto c4.gull2
=== c4.gull2
? The gull is waiting. He has got one foot up.
- Go!
  salla: Everything that she has got, Mr. Splice!
  @race gull 13 78 60
- Not now.
  racegull: Mine, mine, mine, mine, mine.
  salla: He is laughing. That is a laugh. I will not be laughed at by lunch.
=== race.gull
@if race.gull.win
* The bow goes past the buoy with a gull's beak right behind it. There is a silence. He flies round the mast three times, and he does not say a word.
salla: HAH! Whose? Whose is it NOW?
@else
* He is sitting on the buoy when you get there. He has had time to do his feathers.
racegull: Mine.
@end
=== c4.gull3
* The gull looks at you. He looks at the sea, all of it, from one end to the other. You can see that it is very hard for him.
racegull: ...Yours.
? What do you say?
- Ours.
  racegull: Ours? ...Ours. Ours! OURS!
  * He tries it on the buoy. He tries it on a cloud. He flies off to try it on the others.
- You can look after it for me.
  * He stands up very straight. Then he puts something down in front of you. It is shiny, and it is certainly not his.
@done gullrace
=== c4.gullafter
racegull: Ours. Ours. Ours. ...Not that one. That one is mine.

=== c4.north1
@cam me
* A small iron box, under the bench at the stern. It is not locked. There are four purses in it, and they are all full, and every one still has the seal on.
salla: You were not supposed to find that. ...No. That is not true. I left it where you would fall over it.
salla: One for each map. The marsh. The wood. The plains. And the coast. I never opened one. I used to tell myself that this was the same as not having taken them.
? What does she want to do?
- Give them back?
  salla: To him? He has got plenty. No. I want to give them to whoever had a house in the way.
- What are they for, then?
  salla: I have worked out whose they are. It took me a year. I am good at finding out where things are. I ought to have been this good at it before.
salla: It is a long way round. Reedwick, and Canopy, and that poor half of a city. And one more, that I know the way to. I would like somebody to come with me. And I would like nobody to be nice about it.
snips: I can be horrible! Shall I be horrible?
salla: That is very kind.
@give purses
@quest truenorth
=== c4.north2
homeless1: We had the end cottage. By the willows, on the far side of the water. I was in the village, for eggs. I went back, and there was a gate, and there was no... I had the eggs in my hand.
* Salla has got the purse out. She does not hold it out straight away.
salla: I drew the map. For the ones who did it. I put your willows in. I put them in very nicely.
* Mrs. Sallow looks at her for a long time.
? What do you do?
- Say nothing. It is not yours to say.
  * You say nothing. It is one of the hardest things that you have done with a sword on.
- Move a little closer to Salla.
  * You move over. It is only half a step. She notices.
homeless1: Were they pretty? In the map?
salla: Yes.
homeless1: Have you still got it?
* Salla takes out a pencil. She sits down on the step, and draws it again, from memory. Two willows, and a cottage. A bucket by the door. It takes an hour. Mrs. Sallow says: the bucket was on the other side.
* She takes the drawing. In the end, she takes the purse too.
@set purse.1
=== c4.north2b
homeless1: I have hung it over the bed. I say good morning to the bucket.
=== c4.north3
homeless2: Twigg. Third branch, north side. We were at the harvest supper. We came home, and there was no home, there was not a north side. The children thought that we had got the wrong tree.
salla: I...
homeless2: You are her. You are the one with the boat. You came up here with a notebook, last spring, and my wife gave you soup.
salla: Yes. It had nutmeg in it.
? He is a small frog, and his hands are shaking.
- Stand still.
  * You stand still. So does Salla. She does not even put up her hands.
- Say his name.
  * You say: Mr. Twigg. He looks round, as though he had forgotten that there were people here.
homeless2: I had such a lot of things to say to you. I used to say them at night. I had one that was very good. And now that you are here, I cannot remember how it goes.
* He takes the purse. He weighs it in his hand. He gives it to a boy, and tells him: that is for the school. Then he goes in, and comes out again with a bowl.
homeless2: She says that you are to eat it while it is hot. She says that you are too thin. She says do not come next year. She says come the year after.
@set purse.2
=== c4.north3b
homeless2: The school has got a new roof. It is rather a good one. We are not telling people where it came from. We are saying: the sea.
=== c4.north4
ratty: You want to give me money. Because I have lost my view. My dear lady, I have got nothing BUT view.
salla: It is for the east side. For all of them. I drew the plains, and the wells, and the road that they came in by.
ratty: Did you. I had a bank, over there. I have turned away people with better manners than yours, for less.
* He looks at the purse. He looks out over the edge, where somebody very small is sewing.
ratty: Do you know who came over the bridge last? That night? It was me. I had gone back for my hat. There was a girl holding the gate for me. She had been holding it for an hour, with four thousand people going past her. She said: take your time, sir. I did not know her. I said, one ought to be able to get STAFF for that.
? Go on?
- That was the Queen.
  ratty: Yes. I worked that out, later on. I was in a tent at the time.
- You did not know.
  ratty: No. It appears that nobody ever does.
ratty: I shall see to it that everybody gets their part. To the button. I was a dreadful man, but I could always count.
@set purse.3
=== c4.north4b
ratty: Four thousand, two hundred and eleven parts. It came to two buttons each, and one over. I put the one over in the wall. For the next person who goes back for a hat.
=== c4.eftdoor
@if q:truenorth=3
@cam eftdoor
* A green door. It is standing by itself in its frame, at the edge of the paper. There is a step in front of it, and a boot scraper. There is nothing behind it at all.
* Salla has got the last purse in her hand. She has stopped a good way off.
salla: She used to leave it on the latch.
? What do you do?
- Go with her.
  * You walk the last bit next to her. She does not say that you may, and she does not say that you may not.
- Wait here.
  * You wait. She goes the last bit by herself. It is about twenty steps, and it takes a long time.
* She knocks.
@wait 0.8
* It is a very quiet sort of a sound, a knock with no house behind it.
salla: Tansy. It is me. I am late.
salla: I sold them the road. I asked how much. I should have liked you to hear it from me. I thought that you would open the door, and that you would be so angry, and I had got it all ready, what I was going to say when you were angry.
* The wind blows. The door moves a little, on its latch.
snips: It says something. Down there. On the wood.
* Near the bottom, where a child would write it, there are some lines, and some letters. S. T. S. T. And one L. And at the very top, quite fresh, as high as somebody can reach who is standing on her toes: "S. IF YOU ARE READING THIS, YOU ARE BACK. THE KETTLE IS ON THE LEFT."
* Salla puts her forehead against the door. You all look at the sea for a while. It is a very interesting sea.
salla: This one is Limpet's. When she is grown. She can buy a ship with it. Or a house, or a hat. I will tell her where it comes from. All of it. She can throw it at me, if she likes.
* She takes one coin out of the purse, and looks at it, on both sides, and gives it to you.
salla: You keep that. If I ever tell you that I do not need to know what a thing is for, then you put that on the table.
@take purses 1
@cam me
@done truenorth
@else
@if d:truenorth
* The green door. There is a jar on the step, with thrift in it. The water is fresh.
@else
* A green door, in its frame, with a step and a boot scraper. There is no wall on either side of it. Behind it the world just stops.
@if with:salla
* Salla is looking at something else. She is looking at it very hard.
@end
@end
@end

=== c4.pilot
pilot: Fifty years on that water. I have been wrong about it every single day, and I have never once been bored.
=== c4.pilot2
pilot: Blue as a plate, she was. I had my hand on her. I had my HAND on her. Then I had half a hand on her, and then I let go. You will see! And you will tell them all in there that I was not drunk! Only a bit!
=== c4.castaway
castaway: Do not rescue me! I beg you! I have been here for two years, and nobody has asked me for ANYTHING!
? Are you all right?
- Is there anything that you need?
  castaway: That is just how it begins!
- Good bye, then.
  castaway: ...You could come back on Sunday. If you happened to be passing. I do a sort of a crab thing.

=== c4.rare
@sound snap
* The thread goes. It looks you over, once, from top to bottom, as if it was going to have to describe you to somebody. Then it sinks, very slowly, with its eyes open.
pip: Nobody is ever going to believe us. They are going to say that it was a LOG.
=== c4.kraken
@sound snap
@heal
* Eight arms let go of eight things. One of them was the ship. It goes back in the water with a slap, and everybody sits down.
* An eye comes up beside the rail. It is as big as a cartwheel, and rather shy.
krakenfree: I am so sorry. Did I hold on too hard? They put one on every arm. I have never been able to hold on to just ONE thing.
? The eye blinks.
- What do you usually hold on to?
  krakenfree: Down there? Myself, mostly. It is a very big sea, and there is only the one of me.
- You have got a good grip.
  krakenfree: Do you think so? Nobody has ever stayed long enough to say.
@if with:snips
* Snips leans out over the rail, and puts out one round handle. After a moment the very tip of an arm comes up, and takes hold of it, and shakes it, very, very gently.
@end
krakenfree: Oh. Is that how you do it. Oh, that is NICE.
=== c4.krakenchat
krakenfree: Hello! I have been practising! Look! I am only holding on with ONE!
=== c4.bladelook
* It is as high as a church, and the stars are running down it.
=== c4.octavochat
octavo: One, and one, and one. I am counting them. Somebody ought to know if there is one missing.
`);
