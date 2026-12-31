/* Frog Knight, prologue and chapter 1: the words. How to read this: see the top of tale.js. */
'use strict';
globalThis.FK.addScenes(String.raw`
// ======================= PROLOGUE: THE LONGEST MORNING =======================
=== p.wake
@picture sheet
* Before there was a morning, there was a sheet of paper.
@picture fold
* Somebody folded it. A crease became a river. A corner became a hill. And from the small pieces near the pond, because they were smiling when they did it, the Folder made frogs.
@picture hands
* That is the oldest story in Frogland. Everybody knows how it starts. Nobody agrees on how it ends.
@picture none
@title The Longest Morning
croakley: Up. Up, up, up. The sun has been at work for an hour and you are still a lump in a blanket.
croakley: Do you know what day it is, {me}?
? What day is it?
- Lily Day!
  croakley(happy): Lily Day! So there is somebody in there.
- The day I sleep until noon.
  croakley: That was yesterday. And the day before. I kept count.
- Your birthday?
  croakley: I am too old for birthdays. They come round so fast, I get dizzy.
croakley: Lanterns this evening. Wishes, singing, too much pie. But first the yard. A squire who skips a morning soon skips two.
croakley: Bring your stick. And drink something. You have a face like a dropped towel.
@set p.up
@toast Walk out through the door at the bottom of the room.

=== p.croak
@if q:lanterns=0
croakley: Lanterns first. Marl, Mrs. Buttonby and Old Bulrush. They will pretend they do not care about wishes. Do not believe them.
@else
croakley: Pip is north of the pond, last I heard a bang.
@end

=== p.yard
croakley: There you are. Now. This is Sir Straw. He is a squire like you, but he complains less.
croakley: Everything in this world was made by three hands. Stone, Paper and Scissors. You will find one of them in every living thing, and in every blow.
croakley: Rock blunts Scissors. Scissors cut Paper. Paper wraps Rock. Hit a thing with what it fears, and it opens up like a letter.
croakley: And listen for the moment. A blow is a door. Knock just as it closes. Watch the ring, and tap when it meets the mark.
@duel dummy 1
@if tapped
croakley(happy): Hm! Hm. I will say this only once, so remember it. That was good.
@else
croakley: You hit him. He was very surprised. Now next time tap when the ring meets the mark, and he will be surprised twice.
@end
croakley: When something hits you, it is the same: tap as it lands and your shield does the work. Most of being a knight is that second part.
? Ask something
- When do I get a real sword?
  croakley: When you stop asking. A sword is a thing you carry for other people. It gets heavier, not lighter.
- What is the hardest part?
  croakley: Standing still. Anyone can run at a thing. Try staying where you are, between it and somebody small.
croakley: Now, work. Four lanterns, still warm from the folding table. Marl, Mrs. Buttonby and Old Bulrush get theirs first. Everyone writes a wish and nobody reads it.
croakley: The last one is for Pip. And tonight, at the pond, you and I will talk about something. It is nothing bad. Go on.
@give lantern 4
@set p.trained
@quest lanterns

=== p.marl
marl: Mind the sparks. Is that a lantern? Put it over there, where it will not catch fire. On second thoughts, hold it.
marl: What does a blacksmith wish for? A quiet week. Good iron. Teasel wants red boots.
marl: Red. I make swords and hinges and the finest pan in the marsh, and my daughter wants red boots.
? What will you wish for?
- Red boots, then?
  marl(happy): Do not tell her. They are under the bench. Well, one of them is.
- You are not supposed to tell me.
  marl: Then you did not hear it. And if she asks you about boots, you know nothing about boots.
@take lantern 1
@set lan.marl
@count lanterns

=== p.marl2
marl: If you see Teasel, tell her to come down from that swing by supper. She will say five more minutes. She always says five more minutes.

=== p.teasel
teasel: Watch this! Watch! You are not watching. NOW watch!
* She swings so high that for a moment she is only two feet and a laugh against the sky.
teasel: From the very top you can see all the way to the edge of the marsh. There is a shiny line there. It was not there yesterday.
@if !tealine
@set tealine
teasel: Dad says it is the sun on the water. It is not on the water, though.
@else
teasel: When I am big I will have red boots and I will walk there and look. Five more minutes!
@end

=== p.buttonby
buttonby: A lantern! For me? You should not have. You are late, though, I have been standing here since nine looking surprised.
buttonby: Now, my wish. My wish is that people would pay for things. No, wait. That is a complaint. Let me think.
buttonby: Ah. Yes. I have it. No, I will not tell you. But it is a good one, and it is not even about buttons.
@take lantern 1
@set lan.buttonby
@count lanterns

=== p.buttonby2
buttonby: Buttons are the only honest money, dear. Round, useful, and they hold things together. You try doing up a coat with a coin.

=== p.bulrush
bulrush: Eh? What? A lamp? It is ten in the morning.
bulrush: Oh. A lantern. Is it Lily Day again? I had eighty-one of those. They have stopped being different, and I have started liking that.
bulrush: I always wish for the same thing. That tomorrow is like today. People laugh. But look round you, squire. Would you change it?
@take lantern 1
@set lan.bulrush
@count lanterns

=== p.bulrush2
bulrush: When the bell in the Old Mill rang, you could hear it all over the marsh. It meant: it is safe, come home. I still listen for it, about this time of day.

=== p.sedge
sedge: Hands off the pie. That is evening pie.
sedge: Go on, then. One corner. If anybody asks, it was the heron.
@if !sedgepie
@set sedgepie
@give pondpie 1
@end

=== p.fern
fern: We painted the house blue for Lily Day. My brother says it was blue already. This is a DIFFERENT blue.

=== p.dill
dill: I am going to be a knight as well. I have got a pan.
@if dillpan
dill: It is a very good pan.
@end
@set dillpan

=== p.pip
pip: Do not step there! Or there. There is fine. Actually, no.
* Something under your foot goes click. Then, after thinking about it, it goes quack.
pip(happy): It works! It is a duck alarm. It tells you when someone steps on the duck alarm.
? What do you say?
- That is brilliant.
  pip(happy): I KNOW. Nobody ever says so!
- Why would anyone need that?
  pip: You needed one just now. You would never have known.
pip: Is that my lantern? Oh, you folded the corners in. Nice. Mine always fall over.
pip: Everyone thinks I wish for tools. I have tools. I am going to wish for somebody to build things WITH.
pip: You did not hear that. The duck alarm did not hear that. I have to test something at Heron Stone before it gets dark. If you hear a bang, it is the good kind!
@take lantern 1
@next lanterns
@toast The sun is going down. Sir Croakley is waiting at the lily pond.

=== p.pip2
pip: If it quacks, step off. If it ticks, run.

=== p.halllocked
* From inside come whispering, giggling, and the sound of a cake being hidden.
=== p.forgelocked
marl: Not in there! There is a, there is nothing in there. Nothing red.
=== p.kettlelocked
sedge: I can hear you breathing on my door. It is not ready.
=== p.north
* The road to Lilymarsh. Sir Croakley said to stay in the village today, and he says things only once.
=== p.pond
* Lily buds, tight as fists. They open only on this evening of the year.

=== p.dusk
@song dusk
croakley: Sit down, {me}. No, on the log. The grass is for people with younger knees.
* All round the pond, frogs are setting lanterns on the water. One by one, the lilies open to look.
croakley: I was one of the Lily Guard, you know. Forty of us stood round old Queen Fennimore's throne. I am what is left.
croakley: They always want to hear about the battles. Nobody asks what I did on the other days.
? What did you do on the other days?
- Yes. What did you do?
  croakley(happy): I stood at a door. Eleven years. Rain, snow, one very determined goose. And behind that door a little girl grew up, and learned to read, and never once knew there was anything to be afraid of.
- Did you win the battles?
  croakley: Some. I hardly remember the ones we won. I remember a door I stood at for eleven years, and the little girl behind it who never once knew there was anything to be afraid of.
croakley: That is what a knight is for. A knight stands between. All the rest is polish.
croakley: She is Queen now. Lilavere. I have written her a letter. I had hoped to carry it myself, but it is a long road, and my legs have been discussing it without me.
croakley: So I thought that you
@sound horn
@shake 1
@wait 0.8
croakley(alarm): Quiet. Listen.
* The singing stops. In the reeds something goes snip. Then something else goes snip. Then the whole marsh does.
@song empire
@bring n1 30 29 s nipper
@bring n2 32 30 s nipper
@bring n3 23 29 s nipper
@wait 0.6
nipper: Snip!
croakley: Behind me. No. Beside me. You are ready, and if you are not, you are what we have.
@away n1
@away n2
croakley: Two for me, one for you. That is only manners.
@duel nipper 1
@sound horn
* There is a tall one behind them. He does not hurry. He has a ruler in one hand and a sheet of paper in the other, and he is reading it.
@bring nick 27 28 s nick
@walk nick 27 30 s
nick: Village of Reedwick. East side. From the blue house to the pond, along the line. It says so here.
nick: Please stand clear of the line. We do not enjoy untidy edges.
? What do you do?
- Stand clear of what line?
  nick: That one.
- Step in front of him.
  nick: You are on it. People always are.
* It runs through the grass, bright and thin, as if somebody had ruled it with light. It goes past the forge. It goes under the swing.
@duel nick0 9 lose
@pose me down
* You did not see him move. You are on the ground, and the sky has a crease in it.
nick: Nothing personal. It is only that you are in the way, and I have a drawing.
@bring croakley 25 30 e croakley
@walk croakley 26 30 e
croakley: Then you will have to go through me. I should warn you. I have done this for eleven years.
nick: Lily Guard. I thought there were none of you left.
croakley(happy): There is one. And there is one on the ground behind me who asks too many questions. That makes two.
@sound cut
@shake 2
@fx cut 26 30
@pose croakley flat
@wait 1.2
* It is a very quiet sound. Like a page being turned.
* Sir Oswin Croakley does not fall. He just stops being round. He comes down slowly, this way and that, like a leaf, and he lies in the grass as flat as a picture, with his arms still out.
nick: Finish the line.
@song none
@sound bigcut
@shake 3
@fade white
* And the east side of Reedwick, with the blue house, and the swing, and somebody saying five more minutes, is lifted away.
@picture cutaway
* Where it was there is nothing. Not a hole. Not darkness. White.
@picture none
@done lanterns
@set p.dusk
@chapter 1
@warp cottage 8 5 s
@pose me none
@heal
@fade in
@title The Edge of the Marsh
* You are in your own bed. Somebody has put a blanket over you and left a cup of tea, and the tea is cold.
* The other bed is made. He always made it himself, with the corners folded under.
* In your hand there is a letter. You do not remember picking it up. For Queen Lilavere of Lilyhold, it says. By hand.
@give oldletter 1
@quest carry

// ======================= CHAPTER 1: REEDWICK =======================
=== c1.morning
@song village
* Reedwick looks the same, if you look to the west. So that is where everybody is looking.
dill: You are up! Granny Sedge says to come to the hall. She says walk, not run. She says she has got him somewhere dry.

=== c1.northlocked
* Not yet. Granny Sedge is waiting in the village hall.

=== c1.swing
@if q:boots=0
* This is where the swing was. The path goes up to it, and stops, as if it had forgotten what it was going to say.
* You put the red boots down side by side, with the toes pointing home.
@take boots 1
@if with:brindle
brindle: We have a prayer for lost things. It is very short. It goes: we are still looking.
@else
pip: She can have my duck alarm. Then we will know when she is back.
@end
@next boots
@else
* One post is left. The rope is cut so cleanly that it has not even begun to fray. On the other side there is only white. No wind comes from it.
@end

=== c1.armour
* His armour. There is a dent in it, just over the heart. You always meant to ask about that.
=== c1.hisbed
* You could sleep in this one now. It has the better pillow. You do not.

=== c1.sedge0
sedge: Eat something, {me}.

=== c1.sedge1
sedge: Come in. Shut the door, the draught lifts them.
* Two shapes are lying by the fire on clean linen. They are thin as paper, and very well painted. One of them has his arms out.
sedge: He is not dead. Get that out of your head before it settles. Look there, along the fold. See it?
* A line of light, faint as the last bit of a sunset, runs down the middle of him. It is not moving. But it is there.
sedge: Crease-light. Everyone has it. It is what the Folder left in us. His has gone to sleep, that is all. We call it a Flat.
? Ask her
- Can we wake him?
  sedge: I can wake a small tear with warm hands and good soup. This is a cut from Empire steel. That needs somebody who knows more than I do, and I know everything.
- Who was that with the ruler?
  sedge: The Scissor Empire. They come over the Tin Mountains and take pieces. A field here, an island there. Nobody knows what for. They bring their own drawing.
sedge: The Queen has the old books. If there is a way to unfold a Flat, it is in Lilyhold. And he wrote her a letter.
sedge: I know. You are thinking you are only a squire. Do you know what that stubborn old frog said to me, the day you came? He said: that one stands still.
@gear lilybrooch 1
sedge: This was on his coat. It should be on somebody.
@equipbest fenn
sedge: The road goes north, through Lilymarsh. It is full of Nippers now. And if you find a small green person with a bag bigger than they are, bring them along. Pip never came home last night.
@give lilytea 2
@set roadopen
@next carry
@toast New quest step: go north into Lilymarsh.

=== c1.sedgechat
sedge: I read to him in the evenings. The almanac, mostly. If that does not wake him, nothing will.

=== c1.sedge2
sedge: Listen.
* You listen. Outside, there are voices. Not many. But more than yesterday.
sedge: Rushlight is back. And Fern, from the blue house. She was at her aunt's when it happened, and she sat in a tree for two days until she heard the bell.
sedge: That bell has not said come home in thirty years, and they came home. You did that, the three of you.
brindle: We hung a piece of metal on a hook, Granny.
sedge: That is all anybody ever does, dear.
@done bell
pip: And the animals, Granny! They have all got red thread on, and when it breaks they go nice again.
* Granny Sedge puts down her spoon. She does not often put down her spoon.
sedge: Red thread. A tailor's first stitches are red, and big, and ugly, because they are not meant to stay. They hold a thing where you want it until you have finished with it.
sedge: My grandmother had a story about a reel of red thread that never ran out. Whatever you tied it to could not leave you. She said it was the saddest thing that anyone ever made. I always thought that she meant the thread.
brindle: Then we ought to cut it.
sedge: What do you think you have been doing all week, dear? They get up and they go home. That is not fighting. That is untying knots with a stick.
sedge: Now the rest, and it is not good. Rushlight came by the east path. There is a camp. And there are steel pegs in the ground, all through the marsh, with string between them.
pip: Like when you mark out a shed.
sedge: Like when you mark out a shed. They are not finished with us. They mean to take the whole marsh.
pip: Then we pull the pegs out! They measure everything. If the pegs are gone, they cannot draw the line, and if there is no line, they cannot cut. They never cut crooked. They would rather not cut at all.
brindle: That is either very foolish or very good.
pip(happy): It is usually both!
@quest dotted

=== c1.sedge3
@song edge
sedge: There is a dragon lying round my village hall.
pip: She was cold.
sedge: I did not say take it away. I said there is a dragon. Dill is sitting on her foot. I shall want the big needle, and the good paste.
* She looks at the three of you for a while.
sedge: You are walking like people who have won something and do not feel like it.
? What do you tell her?
- We stopped the cut. The marsh is safe.
  sedge: It is. I heard them go. I have not heard a quiet like that since I was a girl.
- He was only following a drawing.
  sedge: Aye. The ones who follow drawings do most of the cutting. But he stopped to think, you say. Well. That is a crack, and light gets into cracks.
* You put the cutting order on the table. It is a map of the marsh, with a shape drawn on it: a long, soft curve.
sedge: That is not a border. Who draws a border like that?
brindle: It looks like a pattern. For a coat.
pip: Or a shoulder.
* Nobody says anything for a while. The fire ticks.
sedge: Keep the pieces, it says. Do not crease. So they are not throwing anything away. Marl should hear that. Marl should hear that tonight.
@done dotted
@set knowpieces
sedge: Lilyhold, then. You will have to go through Mossgrove, and Mossgrove is a strange old wood. It talks. Lately it has been talking less.
sedge: He would be proud. He would not say so. He would say: that was adequate, and then he would go outside and blow his nose.
@picture road
* The next morning, before the mist was gone, three frogs walked out of Reedwick with a letter. An old mill bell rang behind them, and a dragon with a patched wing lay across the road like a gate, and lifted her tail to let them through.
* The bell kept ringing until they could not hear it any more.
@picture none
@set ch1done
@end ch1

=== c1.sedge4
sedge: Still here? Good. There is always something that needs doing before a long road. When you are ready, Mossgrove will wait. It is trees. They are good at it.

=== c1.flats
* Sir Croakley and Old Bulrush. Somebody has dusted them.
@if d:bell
* You tell him about the bell. You are nearly sure that the light in the fold got a little warmer. Nearly.
@else
* You tell him about the road, and what you are going to do. It helps, and you do not know which of you it helps.
@end

=== c1.bulson
dill: Grandpa always wished that tomorrow would be like today.
@if d:bell
dill: He would have liked today, though. I am going to tell him all of it when he is round again.
@else
dill: I am staying here so that somebody is.
@end

=== c1.dill
@if d:dotted
dill: Is it true you hit him with a BELL? No? I am going to tell it like that.
@else
dill: I have still got the pan. If they come back I am going to do the standing between.
@end

=== c1.buttonby
buttonby: Everything must go, dear! No, not like that. Oh, that was a bad choice of words. Have a look. Half of it is dry.
@shop buttonby

=== c1.hollow1
buttonby: Knight! Squire! Whatever you are now. I have been robbed!
buttonby: A whole crate of my best buttons. The brass ones. I heard a noise in the night, and I looked out, and the crate was walking away. By itself. On legs!
pip: Crates do not have legs.
buttonby: This one had four, and moss on it. It went west, and down into Firefly Hollow, and I am not going in there. I sell to people who go in there.
@quest hollow

=== c1.hollow2
buttonby: My buttons! And there is moss on them. And they are, dear me, they are polished.
pip: He is very old. He is a tortoise. He was making a nest for the fireflies. He thought they were little suns, and the fireflies like to sit on them.
buttonby: Well. Well! I cannot sell buttons that have been a nest. That would not be right.
buttonby: Take him back the brass ones when you go past. And tell him to KNOCK. I open at nine.
@done hollow

=== c1.hum0
hum: No, no, no. We cannot sing. There is nobody to sing WITH.
=== c1.hum1
hum: Do you hear that? No. Nobody does. That is the Reedwick Chorus, and it is silent, because three quarters of it ran into the marsh.
hum: Alto Tom. Mezzo May. Big Bass Bo. And I am left with one conductor and a triangle!
hum: People laugh at a chorus. But a village that sings in the evening is a village that has decided to stay. Find them for me.
@quest chorus
=== c1.hum2
hum: Tom! May! BO! You are all flat. No! No, forgive me. Not like that. You are all very round and very welcome.
hum: From the top. The old one. The one about the lilies.
@song chorus
* They are not in tune. It is the most beautiful thing you have heard since Lily Day, and all down the lane, doors are opening.
@done chorus
=== c1.hum3
hum: We are practising for the day he wakes up. He always complained that the basses were too loud. So we are making them louder.
=== c1.sing
* La, la. La LA la. BOMMM.

=== c1.rushlight
rushlight: I was on the east path when it rang. I had decided to walk until the marsh stopped. And then: bong. And I thought, well, it is nearly supper.
=== c1.fernhome
fern: Our house is gone. The blue one. Mrs. Buttonby says I can have the room over the shop, and I can paint it.
fern: I am going to do it the same blue. Exactly the same. So they know which one is ours when they come back.
=== c1.tockhome
tock: Resting. I did four doors this week. FOUR. I may have pulled something.

=== board
@board reedwick

// ----------------------- Marl -----------------------
=== c1.marl1
* The forge is cold. You have never seen it cold.
marl: We are shut.
marl: She was on the swing. I told her to come in for supper. She said five more minutes, and I said all right.
? What do you say?
- Nothing. Sit down beside him.
  * You sit. After a while he moves over a little, so there is more room.
- Marl, I need a sword.
  marl: Everybody needs something.
  * He looks at your stick for a long time.
marl: That is a stick.
marl: Oswin sent you out against the Empire with a stick. He would be ashamed. No. He would be flat. He IS flat. Hah.
* It is not a laugh. But it is in the place where a laugh would be.
marl: Bring me reeds. Good long ones from the marsh, five of them. I will show you how to fold a blade. My hands know how, even if I do not.
@quest fire
=== c1.marlwait
@if q:fire=2
marl: The anvil is there. Tap when the mark is in the bright part. Not before. Everybody goes before.
@else
marl: Five reeds. Long ones. They grow where your feet get wet.
@end
=== c1.marl2
@if has:reed*5
marl: These will do. Stand here. No, HERE, where it is hot.
* He takes a long breath, and he lights the forge. The whole room turns gold, and for a moment he cannot see it, because he is looking at the bench. There is one small red boot under it.
@set forgelit
@sound forge
marl: Reed, folded nine times. It bends, so it does not break. That is all I know about anything.
@recipe reedblade reedmail
@give scrap 2
marl: And two bits of their steel, for the spine. I like that part. Now you do it.
@next fire
@else
marl: I said five.
@end
=== c1.marl3
marl: Let me see. Hm. The edge wanders. The balance is off by a hair. You held your breath the whole time, too.
marl: I have been a smith for thirty years, and my first one was worse.
marl: Come by when you find bog iron. I will keep it lit. I had forgotten how it sounds.
@done fire
=== c1.marlchat
@if d:boots
marl: I have started on a shield. No reason. Somebody always needs a shield.
@else
marl: It is lit. Use it. Do not talk to me about the weather.
@end
=== c1.boots1
marl: I heard the bell. I went outside. I thought, if she can hear it
marl: It does not work like that. I know it does not work like that.
* He puts something on the anvil, very carefully. Two red boots. They are much too big for her.
marl: You buy them two sizes up. For growing into.
marl: Would you put them there? Where it was. I have walked to the end of that path three times, and it is not a long path.
@give boots 1
@quest boots
=== c1.bootswait
marl: By the swing. Where the path stops.
=== c1.boots3
marl: Toes pointing home?
? Tell him
- Toes pointing home.
  marl: Good. That is good. She always put them the wrong way round.
- [knowpieces] Marl, the Empire keeps the pieces. All of them.
  marl: Say that again.
  * You say it again. Do not crease. Wanted whole. He has to hold on to the anvil.
  marl: Then she is not gone. Then she is only a long way off, on a swing. And I have work to do.
- We are going to find her.
  marl: Do not promise me that. But do not NOT promise it, either.
marl: Here. I made these drawings years ago for the Lily Guard. Bog iron, folded like reed. Nobody has asked for them since. Take them, and make something that stands between.
@done boots
=== c1.marlend
@if !marltold
@set marltold
marl: Granny told me. Keep the pieces, it said. Do not crease.
* The forge is so hot that you cannot stand near it. He has not looked this tired, or this alive, since Lily Day.
marl: You go and find out where they put them. I will be here. I am going to make her a better swing.
@else
marl: Oak seat, this time. Good chain.
@end

// ----------------------- the kettle house -----------------------
=== c1.soup1
sedge: Nobody in this village has eaten a hot meal since Lily Day. They say they are not hungry. Nobody is hungry. That is not what soup is for.
sedge: I want four mudroots and three ink caps. The roots like wet feet, and the caps like shade. And none of the spotted ones, unless you wish to meet your great-grandmother.
@quest soup
=== c1.soup2
@if has:mudroot*4 has:inkcap*3
sedge: Ugly roots. Good. The pretty ones are all water.
@take mudroot 4
@take inkcap 3
sedge: This kettle is older than the hall. Anybody may use it, as long as they wash it. Put in what you have, and tap when it sings. If you listen, it tells you when.
@recipe lilytea
@give mudroot 2
@give lilypetal 2
@next soup
@else
sedge: Four roots and three caps, I said. Did you eat them? I would not blame you. Well, I would.
@end
=== c1.soup3
sedge: Let me taste. Hm! There is hope in that. There is also a bit of a leaf in that.
sedge: I sent Dill round with the bowls. Marl sent his back empty. Do not say anything to him about it.
@done soup
=== c1.foldtable
sedge: A sister of the Folded Lily, in my kitchen! And thin as a rake. Sit.
brindle: Is that a folding table? With the old brass edge? May I?
sedge: It has had a leg missing since before you were an egg. But it folds.
@set learned.fold
@recipe papercrane
brindle: Charms are only wishes with corners. You find the middle, you tell the truth, and you press. I will show you a crane. Everybody begins with a crane.
=== c1.soupchat
@if d:soup
sedge: Kettle is hot. Wash it after.
@else
sedge: Roots and caps, dear.
@end

// ======================= LILYMARSH =======================
=== c1.marsh
@song marsh
* Lilymarsh. Forty kinds of green, and all of them wet. You learned to swim here. You learned to fall in here, too, and that came first.
* Something small and shiny runs across the path ahead. It has not seen you.
@toast Touch foes from behind for a head start. The gold arrow shows your quest.

=== c1.pip1
@song marsh
pip: Quack!
pip: Sorry. I thought you were a Nipper. I have been sitting here for two days with a duck alarm, and it has been a very long two days.
pip: I saw it. From up here. The light went along the ground, and then there was just a white bit. Is it, did everyone
? Tell Pip
- The east side is gone. And Croakley is a Flat.
  pip: Oh.
  pip: He fixed my kite once. He did it wrong. I never told him.
- Come home. Granny Sedge is worried.
  pip: That means it is bad. She is only worried out loud when it is bad.
pip: I can fix it. I can! I only have to find out how it works. Everything works SOMEHOW.
pip: Listen. Do you know the bell in the Old Mill? Everyone in the marsh knows it. If it rings, it is safe to come home. There are people hiding in the reeds all over. I heard them. They will not come out, because nothing tells them to.
pip: So we ring it! And I cannot do it alone, because there are Nippers in the mill. I went and counted. I counted a lot.
? Take Pip along?
- Two is better than one.
  pip(happy): YES. I mean, good. I will bring the marbles.
- It is dangerous.
  pip: I am nearly thirteen. And I have bombs.
@join pip 2
@set metpip
@done carry
@quest bell
pip: The mill is west and up the hill. Scissors hate marbles, by the way. Rock beats scissors. I have been waiting my whole life to have that be useful.

=== c1.millshut
* The door is stuck, and something inside is laughing in small metal voices. You would like somebody next to you when you open it.
=== c1.hollowshut
* A hole in the hill, breathing out cool air and small green lights. You have no reason to go in. Yet.
=== c1.chapelshut
* The Sunken Chapel. The door is under water up to the handle, and it is singing to itself. Not today.
=== c1.campshut
corporal: Halt! Nobody comes in while we are measuring. If the measuring goes wrong, it is everybody's holiday!
* If the pegs in the marsh were gone, they would all come running out to look for them.
=== c1.roadshut
@if d:dotted
* The road to Mossgrove. The trees lean together over it as if they were telling a secret. It goes on in Chapter 2.
@else
* The road to Mossgrove. The marsh needs you first.
@end
=== c1.cutlook
* This is where Frogland stops. The grass goes up to the edge and leans away from it.
* You drop a pebble over. You do not hear it land. After a while you understand that you are not going to.
@if with:brindle
brindle: It is not empty. I know how that sounds. But empty has a feeling, and this has a different one. It feels like a page.
@end

=== thread1
* Something snaps. It is a very small sound, for what it does.
* A red thread drops into the grass. One end was tied round the creature's neck. The other end goes up and away over the trees, as thin as a hair, towards the east.
* The creature looks at its feet, as if it had just been given them back. It looks at you. Then it goes home, very fast.
@if with:pip
pip: Did you see that? It was not angry at all. It was TIED. Somebody was doing the being angry FOR it.
@else
* So that is how they do it. It was never angry with you. It was on a string.
@end
@set sawthread
@toast Beat a creature on a red thread, and you set it free.

=== c1.rare
@toast A rare one! They come back after a while, and so does what they carry.
=== c1.grumble
* Old Grumblegill sinks, grumbling, to the bottom of his lake. One eye stays open. There is a steel hook lying on the shore with a red thread through it, and for the first time this summer nobody is fishing for him.
* He looks almost pleased. Nobody has bothered to fight him properly in years.
=== c1.troll
* The thread snaps. The troll sits down on his own bridge and looks at the sign in his hand.
troll: Toll?
? Well?
- Here. One button.
  * He holds it up to his lamp for a long time. Then he gives you three back. You do not think that he has understood tolls.
- There is no toll. You are free.
  troll: Free.
  * He turns the sign round, finds a bit of chalk behind his ear, and writes on the back: TOLL, FREE. He is very pleased with it.
pip: What were you even guarding? There is no river here!
troll: Was a river. Under my bridge. They cut it out. Bridge was left, so I took the bridge.
troll: Then thread. Thread says, stand. I stand. Thread says, hit. I hit.
troll: Thread never says, sit.
* He sits. He does it slowly, and with his whole heart.
=== c1.trollchat
troll: Sit. It is good. You try.
@if with:brindle
brindle: I have been told to sit still my whole life, and nobody ever made it sound like that.
@end

// ----------------------- side stories -----------------------
=== c1.tock1
tock: Good. Morning. I am. Late.
tock: Tock. Marsh post. I have carried the mail for fifty-two years, and I have never lost a letter. Until Tuesday.
tock: Something shiny ran at me, and I went into my shell. A person does. When I came out again, the bag was open, and there were letters all over the marsh.
tock: Five of them. I found one of the puddles they were in. That took me. Until now.
pip: We could look for them! We are faster. No offence.
tock: None. Taken. It is a matter of fact.
@quest mail
=== c1.tockwait
tock: I have looked behind this post. They are not. Behind this post.
=== c1.tock2
tock: One. Two. Three. Four. Five.
tock: You did not read them.
? Did you?
- No.
  tock: Good. That is the whole job. You carry it, and you do not know. It is heavier than people think.
- One was a bit open.
  tock: Then you know. That Mrs. Buttonby writes to her sister every week, and that the sister has not written back in nine years. And you will never say so. That is the job, too.
tock: I hear you have a letter of your own. For the Queen. By hand.
tock: The trick is not speed. The trick is that you do not stop. I will see you. On the road. You will be surprised how often.
@take mailbag 5
@done mail
=== c1.tockchat
tock: On my way. As you can see. By the blur.
=== c1.mail1
@set mail1
@give mailbag 1
* A letter, face down in the mud. The stamp has a snail on it, looking very determined.
=== c1.mail2
@set mail2
@give mailbag 1
* This one smells of lavender. It says: to my sister, again.
=== c1.mail3
@set mail3
@give mailbag 1
* A drawing falls out, of a house. Blue. You fold it back in, along the same line.
=== c1.mail4
@set mail4
@give mailbag 1
* It is a bill. Even in the marsh, even now, there are bills.
=== c1.mail5
@set mail5
@give mailbag 1
* For Pip, Heron Stone, the marsh. From the Tinkers' Guild of Lilyhold.
@if with:pip
pip: Oh. No. Give it here. It is nothing.
pip: They always say when you are older. I write to them every month, and every month I AM older.
@end

=== c1.shelby1
farmer: Have you seen three snails? About so high. One is called Thunder.
farmer: They ran away on Lily Day, when the noise started. They have been running ever since. Thunder could be a hundred steps from here by now!
farmer: I walked behind them for a bit, but it was very sad, so I came home and made up their beds. Would you look?
@quest snails
=== c1.shelbywait
farmer: You have to be patient with them. You cannot call a snail. Well, you can. It is just a long afternoon.
=== c1.snail1
* This one has reached the top of a small stone. It looks at you with both eyes, one after the other.
@set snail1
@count snails
@toast Bolt is on the way home. It should be there by Thursday.
=== c1.snail2
* It is going round and round the same tree, and it has left a beautiful silver ring. You point it south.
@set snail2
@count snails
@toast Flash is on the way home.
=== c1.snail3
* THUNDER. It says so on the shell, in a child's paint. He is standing between the path and a very small snail that is not on Shelby's list.
@set snail3
@count snails
@toast Thunder is on the way home, and he is bringing a friend.
=== c1.shelby2
farmer: They are back! Well, I can see them. They will be back by tomorrow.
farmer: And there are FOUR of them. Look at that. You lose three, and you get four. That is not how it usually goes, is it?
farmer: Here. Old shells. They grow out of them and leave them by the door, all in a row. Given, never taken, that is the rule.
@done snails
=== c1.loose1
farmer: You have seen it too, then. The red thread.
farmer: There was a wolf who used to sit by my gate in the evening. Not for the snails. For the company. She walked past yesterday with a string on her neck, and she did not know me.
farmer: They have done it to all of them. The boars, the birds. There are things out there with threads on that I thought were only in stories. My gran used to frighten me with that troll!
? What can we do?
- When we beat them, it snaps.
  farmer: Then beat them kindly. If there is a way to do that. I think that there is, and I think you do it.
- Who is holding the other end?
  farmer: Somebody who is a long way off and never lets go. That is all I know about string.
@quest loose
=== c1.loosewait
farmer: I leave the gate open now. In case.
=== c1.loose2
farmer: Shh. Do not turn round. Do it slowly.
@bring wolfie 24 81 w wolf*
@cam wolfie
@emote wolfie heart
* There is a wolf by the gate. She has a bald ring round her neck where something was tied. She is sitting exactly where a wolf would sit if she had sat there every evening for years.
@cam me
farmer: There you are. There you are, old girl. You are late.
* Shelby is not crying. It is only that the wind is in the wrong direction, and that there is no wind.
farmer: I found this in her fur. I do not want it in the house. But you might make something better of it than they did.
@done loose
=== c1.wolfie
* The wolf puts her chin on your boot. It seems that this is your job now.
=== c1.ravenhome
* The raven has a button in its beak. It puts the button down on your foot, and looks at you as if to say: we are even.
=== c1.shelbychat
farmer: I named the little one {me}. It is the slowest of the lot, but it does not stop.

=== c1.skim1
skim: Stop right there, land legs. Do you know who I am? I am Skim. Fastest thing on the lake. Fastest thing NEAR the lake. Ask anybody.
pip: Fast at what?
skim: At THIS. Over the lily pads to the far shore, before I have counted to eighteen. I have six legs, and I have never been beaten. I have also never been challenged. It is very lonely at the top.
@quest skate
@goto c1.skim2
=== c1.skim2
skim: Across the pads to the north-east shore, before I count to eighteen. Ready?
? Ready?
- Go!
  @place me 31 71 e
  skim: Steady... GO!
  @race pads 18 48 61
- Not now.
  skim: I understand. I would be scared of me as well.
=== race.pads
@if race.pads.win
skim(alarm): SEVENTEEN! You, but I, what? With TWO legs?
skim: Come back over and talk to me. I have to sit down. I have never sat down before. How do you do it?
@else
skim: Eighteen! Hah! Do not be sad. You were nearly nearly there. Come back and try again, any time. Please.
@end
=== c1.skim3
skim: All right. You are the fastest thing on the lake. I am the second fastest. That means there are two of us.
skim: That is much better, actually.
skim: Take some silk. My cousins spin it. If you ask a strider for silk, you get a thread. If you beat one in a race, you get a coat.
@done skate
=== c1.skimchat
skim: Again? Not for the title. Just because.

=== c1.stitch1
* Someone is crying behind the rock. It is a small, scratchy, metal kind of crying.
stitch: Go away! I am very fierce! Snip! Snip, snip!
* It is a Nipper. It comes up to about your knee.
? What do you do?
- Put your sword down in the grass.
  stitch: Is that a trick?
  * You sit down as well. After a while it peeps out.
- "You do not look fierce."
  stitch: I KNOW. That is the whole PROBLEM.
stitch: I am Stitch. I was supposed to cut a flower. For practice. One flower. And I looked at it, and it was so good at being a flower.
stitch: So I hid. And now they have marched on without me. If I go back, I have to cut the flower, and if I stay here, everyone hates me.
pip: They cut away Teasel's swing.
stitch: I know. I heard somebody laughing. And then I did not hear it any more.
* Pip looks at his sling for a long moment, and puts it back in the bag.
pip: You can walk between us. Then nobody will see how small you are.
stitch: There is a flat stone at the edge, by the gate. My cousin does the washing there. She is nice. She will take me home, to where there is no marching.
@quest stitch
=== c1.stitch2
* The flat stone is warm from the sun. Somebody has hung very small socks on a string.
@bring stitch 106 66 s stitch
stitch: This is it. Thank you for walking slowly.
stitch: Everybody at home thinks you are monsters. They tell us that frogs are holes in the pattern. I am going to say that you are not.
stitch: It will probably not help. I am very small.
? What do you say?
- It is how everything starts.
  stitch: Small?
  * Small, you say. He thinks about that very seriously.
- You did not cut the flower. That is not small.
  stitch: No. No, it is not, is it?
stitch: You can have this. It fell out of the sky when they made the big cut. I was going to be a hero and hand it in.
@away stitch
@set stitchgone
@done stitch
=== c1.stitchbye
stitch: My cousin says two more days, and then there is a cart. I kept the flower. I mean, I kept it where it was. I just look at it.

=== c1.alto
alto: Shh! I am a log.
? You are Alto Tom.
- Maestro Hum needs you.
  alto: Does he? He told me last week that I sing like a gate.
  alto: He needs a gate? All right. All right, I am coming.
- Logs do not shiver.
  alto: This one has been here for three days. It is a cold log.
@set sing.alto
@count singers
=== c1.mezzo
mezzo: I have been singing the whole time, so that I would not be scared. Very quietly. The same line, over and over. I have forgotten how it goes on.
? The next line is...
- "...and in the evening we come home."
  mezzo: Yes! Oh, that is it. That is how it goes on.
- I do not know it either.
  mezzo: Then we had better go and ask the Maestro.
@set sing.mezzo
@count singers
=== c1.bass
bass: BOMMM.
pip: Hello, Bo.
bass: I AM HIDING.
pip: We heard. From the lake.
bass: I CAN ONLY DO LOUD. EVERYBODY ELSE RAN AWAY QUIETLY. I WAS THE REASON THEY WERE FOUND, I THINK.
? Tell Bo
- The chorus is no good without its floor.
  bass: ITS FLOOR. That is nice. I am the floor.
- Hum misses you.
  bass: HE DOES? He does?
@set sing.bass
@count singers

// ======================= THE OLD MILL =======================
=== c1.mill1
* Dust, flour and moonlight. The great wheel stands still. Somewhere above you small metal feet stop, listen, and go on.
pip: So there are levers. There are always levers. A mill is just a big clock that makes bread.
=== c1.levera
@sound gears
pip: Did you hear that? That was the door in the middle. I love levers.
=== reset
? A handle that pulls the blocks back to where they were. Pull it?
- Pull it.
  @unpush
- Leave it.
  * You leave it.
=== c1.jackin
@cam snipjack
@song boss
* It has made itself a nest of belts, wheels and stolen scissors. It turns round slowly, all of it, and at the end of the turning there is a face.
nipper: Snip. JACK.
pip: That is my winch! That is MY winch. He has built himself out of my winch!
@cam me
@battle snipjack
=== c1.snipjack
@song mill
* Snipjack falls apart into a great many small things that run away in a great many directions.
pip(happy): Got my winch back! And look. There she is. Go on. You do it.
=== c1.bell
@if q:bell=1
* The bell of the Old Mill. It is as tall as you are, and green with age. Round the rim somebody has written: WHEN I SING, COME HOME.
* You put both hands on the rope and pull.
@sound thud
* Nothing. A creak. A bat gives you a look.
pip: There is no tongue! The clapper, the bit in the middle that makes the noise. Somebody has taken it out. And left a note. Who steals a thing and leaves a NOTE?
* The note is folded into the shape of a lily. It says: Borrowed for blessing. Back by Lily Day. The Sisters of the Folded Lily, at the Chapel. Then a date. It is thirty years old.
pip: So that is why it stopped. Nobody broke it. Somebody was just late.
pip: The chapel is east, over the water. It sank. Everything that is late for thirty years sinks a bit.
@next bell
@else
@if q:bell=3
* You hang the tongue on its hook. It fits with a small click, like the last word of a sentence.
brindle: Thirty years late. I would like to apologise on behalf of my order.
pip: Together. All three. It is tradition.
brindle: Is it?
pip: It is now!
@tune bell 1231
@sound bell
@shake 1
@song bellsong
* The sound goes out over the marsh like a ring on water. Over the farm. Over the lake. Over the white place, where it does not come back.
@if tune.bell.win
* It is the old tune, every note of it. All over the marsh, someone remembers the words.
@else
* It is nearly the old tune. All over the marsh somebody smiles, and hums it the right way.
@end
@picture bellring
* And then, between the reeds, there is a light. And another. Lanterns, very small and very far away. They all begin to move in the same direction.
@picture none
pip: They are coming home. Look at them. They are all coming HOME.
* Pip is not crying. It is dusty up here.
@set rang
@take clapper 1
@next bell
@else
@if d:bell
* It is still humming, very low, long after you have let go.
@else
* WHEN I SING, COME HOME. But it cannot sing without its tongue.
@end
@end
@end

// ======================= THE SUNKEN CHAPEL =======================
=== c1.chapel
* The floor is under water, and the water is full of stars. When you look up, there is only a ceiling.
@if with:pip
pip: Hello? Hello. Hello? It says it back, but sadder.
@end
=== c1.brindle1
@song chapel
brindle: If you are here to pray, the dry bench is on the left. If you are here to steal, everything worth stealing is wet.
brindle: Oh. You are children.
pip: I am nearly thirteen!
brindle: I beg your pardon. You are children with weapons. I am Sister Brindle, of the Folded Lily. I came down from the Wrapped Hill to close up this chapel, and it does not wish to be closed.
? What do you tell her?
- We need the tongue of the mill bell.
  brindle: THAT is what that is? It is on a shelf downstairs, with a label. I took it for a very ugly candlestick.
- Did your order borrow something thirty years ago?
  brindle: My order borrows things and then prays about it. Something ugly, made of iron? It is downstairs, on a shelf.
brindle: The trouble is what is sitting next to it. There is something in the water. It has been weeping since before I came. I have sung to it, I have scolded it, and I have read it the rules.
brindle: You have a very fine dent in that brooch, by the way. Lily Guard. Whose was it?
* You tell her. She listens with her whole face.
brindle: A Flat. Yes. I have seen those.
* She looks as if she were going to say something more. She folds her hands instead.
brindle: Well. I am tired of being sung at by a puddle. My healing is good, my temper is short, and I would sooner walk with you than sit here being right. Shall we?
@join brindle 3
@set learned.brindle
brindle: There is a lever behind the east wall that brings up the stepping stones. The founders believed in humility and wet feet.

=== c1.page1
@set page1
@give diary 1
* "The others left today. Mother Superior says the chapel is sinking, and that it is only a building. I said I would lock up and follow. I will follow tomorrow. Hazel."
@if n:diary
brindle: Hazel. I know that hand. It is in all our hymn books. May we look for the rest?
@quest diary
@end
=== c1.page2
@set page2
@give diary 1
* "Nobody has come for the bell tongue. I polish it on Mondays. If they come and find it dusty, they will think we forgot."
@if n:diary
brindle: That is Sister Hazel's hand. May we look for the rest?
@quest diary
@end
=== c1.page3
@set page3
@give diary 1
* "The water is on the second step. I have folded the doors shut. I sing in the evening, both parts. It is not the same, when you are both parts."
@if n:diary
brindle: That is Sister Hazel's hand. May we look for the rest?
@quest diary
@end
=== c1.page4
@set page4
@give diary 1
* "I asked Mother Superior once what is under the Hill. She said that good sisters do not ask. I think of that often now. I think I should have asked again."
@if n:diary
brindle: That is Sister Hazel's hand. May we look for the rest?
@quest diary
@end
* Brindle reads it twice. Then she folds it very small.

=== c1.stairshut
* Cold air comes up the stairs. Under it, very quietly, somebody is crying.
pip: Not to be a baby about it. But is there a grown-up?
* You remember the singing you heard in the big room.
=== c1.damp1
@cam damp
@song boss
* The water stands up. It is nearly the shape of somebody. It has its arms round something, and it is rocking.
damp: They said they would send someone.
brindle: Oh, my dear.
damp: They SAID they would send SOMEONE.
@cam me
brindle: Paper, both of us, and I have no scissors. {me}, that will have to be you. Do not be cruel. Only be quick.
@battle damp
=== c1.damp2
@song chapel
* The water comes down like rain. In the middle of it there is a small, wet, ordinary light.
* A red thread floats on the water, snapped. Somebody had wound it round and round her wrist, the way you tie up a boat.
brindle: Sister Hazel. I am Brindle, of the Hill. I am sorry it took so long. I was sent.
hazel: You are late.
brindle: Thirty years.
hazel: I kept it polished.
brindle: I can see that. It is beautiful. You can go off duty now, Sister. We have the door.
* The light looks at her for as long as it takes to be sure. Then it goes up through the ceiling, quite slowly, like someone climbing the stairs after a long day.
* There is a chest on the shelf. The label says: Mill bell. Please return.
pip: She waited. The whole time. Because nobody told her she could stop.
brindle: And then they found her down here, the saddest thing in the marsh, and they put a string on it. They did not even have to make her cry.
brindle: Yes. We are a very obedient order.
@set d.damp
=== c1.diaryread
* You sit by the pond at Heron Stone, and Brindle reads the pages aloud, in order. It does not take long. It is thirty years, and it does not take long.
brindle: They tell us about her, you know. In lessons. Hazel the Faithful. She stayed at her post. We are all supposed to want to be her.
brindle: Nobody ever said that they simply forgot to go back.
? What do you say?
- What is under the Hill?
  brindle: Good sisters do not ask.
  * She has gone the colour of paper. She looks at the water for a long time.
  brindle: Ask me again. Not today. But do ask me again.
- You went back.
  brindle: I was sent to lock up. I was sent to forget her properly.
  brindle: But yes. I suppose I did.
* She folds the four pages into a boat, puts it on the pond, and gives it a small push.
@take diary 4
@done diary

// ======================= THE DOTTED LINE =======================
=== c1.peg1
@set peg1
@give peg 1
* It comes out with a squeak. Somewhere a string goes slack, and somebody who likes tidy things feels unhappy without knowing why.
=== c1.peg2
@set peg2
@give peg 1
pip: One for my collection! I did not have a collection. I do now.
=== c1.peg3
@set peg3
@give peg 1
* It is so cold that it burns. There is a number on it. All of them are numbered. Somebody has thought about this very carefully, for a very long time.
=== c1.peg4
@set peg4
@give peg 1
brindle: It is strange. I expected them to be cruel. This is only neat.

=== c1.camp
@song empire
* Every tent is the same distance from the next. Every rope is tied with the same knot. A guard is running from place to place with a very long ruler, saying: oh no, oh no, oh no.
* Behind the tents there is a pen. Wolves, boars, a thing with too many wings. None of them makes a sound. A red thread goes up from every neck into the evening, and all the threads go the same way.
pip: Told you.
brindle: There are cages. {me}, those are our people.
=== c1.edgeshut
* The way to the edge. There are still people in those cages. A knight stands between, and does not walk past.
=== c1.cage1
@set cage1
@count freed
@sound open
* Two old frogs and a kettle. They held on to the kettle the whole time. They would like it to be known that it is a GOOD kettle.
@toast Freed!
=== c1.cage2
@set cage2
@count freed
@sound open
* A family from the lake road. The smallest one asks you if it is morning. You say yes. It is nearly evening, but you say yes.
@toast Freed!
=== c1.cage3
@set cage3
@count freed
@sound open
* There is nobody in this one but a Nipper with a note pinned on him: ASKED WHY. He looks at the open door, and at you, and then he runs, very fast, towards home.
brindle: They lock up their own.
@toast Opened!
=== c1.orders
@set readorders
* CUTTING ORDER, LILYMARSH. Handle with care. Do not crease. All pieces are wanted WHOLE. Pack flat, keep dry, send to Shearhold. By order of E. S.
@if with:brindle
brindle: Wanted whole. You do not write that about something you mean to throw away.
@end

=== c1.nick
@song edge
@cam nick
nick: Fourteen pegs. I had fourteen pegs. I have been doing this for twenty-six years, and I have never lost a peg.
@cam me
nick: You. From the pond. You were on my line.
? Say something
- You cut my teacher.
  nick: The old guardsman. Yes. He would not move. I asked him very clearly.
- There was a child on that swing.
  nick: It was
  nick: It was on the line.
pip: What is it FOR? What do you want all the pieces for?
nick: That is not a question for a sergeant.
brindle: Did you never ask it?
* For a moment the point of his blade goes down. He looks at the paper in his hand, at the long, soft curve on it, as if he had never noticed that it was a curve.
nick: I cut along the line. If there is no line, there is only cutting. Do you understand? I am not that. I have the ORDER.
nick: Stand aside.
? A knight stands between.
- Stand still.
  * You stand still. It is the hardest thing you have ever done. Then there is somebody on your left, and somebody on your right.
  pip: Yeah. No.
- "No."
  * It is a small word. Pip says it too. Brindle says it like a door closing.
@battle nick
=== c1.nickend
@song edge
@bring nick 15 11 s nick
@cam nick
* Sergeant Nick sits down in the grass. One of his blades hangs loose. The cutting order is lying between you in two pieces.
nick: It is torn. Look at that. It is not even straight.
nick: I heard her, you know. The one on the swing. She was counting. I waited for her to finish. I thought that was, I thought it was correct of me.
* He gets up. He does it slowly, in the proper order, one part after the other. He takes off his badge and looks for somewhere to put it. In the end he gives it to you.
@song none
* Behind him, in the white, where there is nothing at all, something red goes tight.
@sound snap
@shake 1
nick: No. That is not, no. I have not asked for that. I have not filled in the form for that!
nick: Get behind me. That is an order. That is a, please. Get behind me.
@sound unfold
@picture quire
* It comes out of the white like a letter out of an envelope. Flat, at first. Then it unfolds. And it goes on unfolding.
* She is older than the marsh. The Folder made her on the first morning, to find out if paper could fly. There is writing all over her, very small, in a hand that nobody can read any more.
* There is a steel needle through her harness, and a red thread through the needle, and nobody at all is holding the other end.
@picture none
@set quirehere
@sound growl
@shake 2
@song boss
nick: That is a Quire. A first-day dragon! There are seven of them, they are in all the books. They are not for this. They are not FOR anything.
brindle: Look at her eyes. She is not angry. She is asking.
pip: She is as big as the HALL.
nick: Never mind the dragon. The thread. Cut the thread!
? How?
- Along the line?
  nick: No. Crooked. As crooked as you can.
- Are you helping us?
  nick: I am standing next to you. I do not know what that is called.
  pip: It is called helping.
brindle: Breathe in, everyone. And out. There. You are all in one piece again. Now.
@heal
@battle quire
=== c1.quireagain
@song boss
* She is still there. She has not moved. The thread has not let her.
brindle: We came back. Hold on. Hold on, we came back.
@heal
@battle quire
=== c1.quireend
@song bellsong
@bring quire 18 12 s quire*
@bring nick 13 12 e nick
@cam quire
* The needle goes first. It rings like a bell when it breaks. Then the thread, all of it, runs away through the grass and back into the white, like a snake that has been found out.
* Nobody moves.
quire: What morning is it?
* It is not a loud voice. It is the sound of somebody turning to the first page.
? Tell her
- It is evening, actually.
  quire: Already? I only closed my eyes.
- I have lost count.
  quire: So have I. It is a good sign, I think. It means that there have been a lot of them.
quire: I was made on the first one. I remember the hands. They were warm, and they were not at all sure about the left wing.
* She opens the left wing. There is a long tear in it.
brindle: I can mend that. Not today. But I can.
quire: The one with the thread did not come himself. It came alone, through the dark, and it tied itself. And all the time that it pulled, it was saying something. Do you know what it said?
quire: It said: stay.
pip: That is a weird thing for a bad guy to say.
quire: Yes. I thought so too.
@cam nick
nick: There will be others after me. The Hedger is already in the wood. He does not use a line. He cuts what he thinks is pretty.
nick: I am going to walk home and ask somebody a question. I expect that I shall be put in a cage.
* He stops in front of the dragon, and salutes. She lowers her head, very gravely, until the two of them are the same height.
@send nick 11 10 n
@cam me
* He walks away along the edge, exactly one step from it, very straight.
brindle: I wanted to hate him. I had it all ready.
pip: I still do. A bit. Is that all right?
brindle: That is quite all right.
quire: I cannot carry anybody yet. But I can walk, and I can smell soup.
* She folds the smallest corner of her wing back and forth until it comes away, and puts it in your hand.
quire: When the wing is whole, find a wind, and hold that up in it. I will know the fold. I will come.
@give order1 1
@give dragonfold 1
@away nick
@toast The marsh is safe. Go home to Granny Sedge.
=== c1.quirehome
quire: Your village smells of onions and worry. I like it very much.
@if d:dotted
quire: There were seven of us, one for each day of the first week. I could hear the others, on the thread. They are all still pulling.
@else
quire: The old one has gone to find her biggest needle. She asked if I was allergic to soup.
@end

// ======================= FIREFLY HOLLOW =======================
=== c1.hollowin
* It is warm down here, and it smells of rain. Ten thousand small lights go out all at once. Then, one after another, they come back to have a look at you.
pip: There! Button! And there is another one. It is a TRAIL.
=== c1.ho
@if ho.1 ho.2
@sound open
@set ho.a
* Far away in the middle, something heavy rolls aside.
@else
* A stone clicks. That was one half of something.
@end
=== c1.mossend
@song hollow
* Mossback sits down with a bump, and pulls in his head, and a very small voice comes out of a very large shell.
damp2: Not. The. Suns.
* The red thread lies on the moss. It had been tied under his chin, in the one place where he could never have reached it.
* Behind him there is a hollow full of moss, and in the moss are Mrs. Buttonby's brass buttons, all of them, polished. On every button sits a firefly.
brindle: Oh, for goodness' sake. It is a nursery.
pip: They were cold. He made them little suns. We hit him and he was making them little SUNS.
? What now?
- Leave him the brass ones.
  * You take the plain ones and leave the shiny ones where they are. The great head comes out a bit, and gives you a slow, careful nudge. It nearly knocks you over.
- Say sorry.
  * You say it. It takes a while to arrive. Then something heavy and warm is put in your hand.
`);
globalThis.FK.addCast({ damp2: ['Mossback', 'mossback*'], troll: ['The bridge troll', 'troll*'], quire: ['Quire', 'quire*'], wolfie: ['A wolf', 'wolf*'], hazel: ['Sister Hazel', 'damp*'] });
