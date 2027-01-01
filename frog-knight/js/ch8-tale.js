/* Frog Knight, chapter 8: every word of The White, and of Gold Thread. How a scene is written is explained in tale.js. */
'use strict';
globalThis.FK.addScenes(String.raw`
=== c8.lift1
@chapter 8
@title The White
colophonfree: Did you have your supper?
? You did, more or less.
- We are ready.
  colophonfree: Mm. Nobody is, dear. But you have got your shoes on. That is the most of it.
- What if he does not want to be got?
  colophonfree: Then we will have had a nice ride. He always wants to be got. He only never knows what to do with his face.
* All seven of them are round the tower. They are being very polite about who goes first. In the end Quire puts down one wing, flat, like a gangplank, and goes pink right along the folds.
pip: I am going to be SICK. I am going to be so HAPPY, and then I am going to be sick.
* You have been up a wood, and a cliff, and a clock. You step off the last of it, on to paper. It is warm. It bends a little, and then it holds.
@sound unfold
@shake 1
@picture flight8
* There is a moment when the roof is still there. And then it is a long way down, and very small, and somebody on it is holding on to their hat.
* Below you there is the city, and the mountains, and then a neat white edge. And after that there is no below.
salla: No wind. No swell. Nothing to steer by. I have never been so frightened in my life. ...Can it go FASTER?
@wait 1
@picture none
@fade white
@next alift
@warp margin 30 33 n
@fade in
=== c8.liftback
colophonfree: Back to the Margin? Hop up. I was only resting my eyes.
? It is a short flight, now that you know how long it is.
- Yes, please.
  @fade white
  @warp margin 30 34 n
  @fade in
- Not yet.
  colophonfree: No hurry.
=== c8.margin
@title The Margin
* It is a field of thick cream-coloured paper, with faint blue lines across it. There are some marks on it, very old, where somebody has tried out a pen. And all down the left-hand side, from top to bottom, there runs one thin red line.
brindle: It is the margin. Well, of course it is. You always leave one. So that there is somewhere to hold it.
* The white has come in on every side, and it has stopped here. It has gone as far as the edge of the paper, and no further. You have the feeling that it was told.
=== c8.queen1
@face queen8 s
queen8: You made it! I came on Vellum. She laughed the whole way. I have been sick in a hat, and it was not even my hat.
* She has still got the book. There is a ribbon in it, at page forty.
queen8: Look at them all. Nobody sent for anybody. They saw seven dragons going over, and they put down whatever they had got in their hands, and they got on.
* It is true. There is Marl, and there is Cook Ladle. There is somebody from the wood, and somebody from the sea. There is a man with a rope of sausages. And there are scissors, too, with their hats off, standing a bit apart, in case anybody minds.
? Nobody seems to mind. Marl has just handed one of them a hammer.
- Where is he?
  queen8: Out there. North. You can hear it, if everybody stops. Snip. And a long wait. And snip.
- How do we get to him?
  queen8: That is the thing. We do not.
queen8: I have tried. I put my foot out, over the edge, and there was no edge, there was only no. Pip threw a potato. It did not fall. It just was not anywhere any more.
pip: It was a good potato.
brindle: It is a blank sheet, dear. That is all that it is. It is the other side. Nothing is there yet.
? Brindle has got the look that she gets.
- Then how does HE walk on it?
  brindle: I think that he has forgotten that he can not. He used to be there, you see, when there was nothing else. He will have been used to it.
- Can we make something?
  brindle: Now you are talking.
brindle: It wants a bridge. I can fold a hinge, and a boat, and I can fold a very fair swan. But I could fold until I am a hundred, and it would only ever be a bridge for me. It has to hold everybody.
queen8: So it has to be made by everybody.
brindle: Yes. That is usually how it goes. Seven, I should think. It is nearly always seven. Go and ask. They need not be good at it.
@done alift
@quest everybody
=== c8.queenwait
@if q:everybody=0
queen8: Any seven. One from each place, I thought, and then it will be like the map. Marl is by the anvil. He says that he can not fold. He has been saying so very loudly, and looking at you.
@else
queen8: Go carefully. No. Go however you like. But come back.
@end
=== c8.queenwait2
queen8: I am holding the bridge. I do not think that it needs it. But I like to have my hand on it. Every now and then it gives a little jump, and I know that that was you.
=== c8.queenwait3
queen8: Something has stood up, out there. We can all see it from here. Nobody is talking. Go. We will think of something. We are all thinking of it as hard as we can.
=== c8.bridgeshut
* The paper stops here. In front of your foot there is nothing at all, and some of a bridge. It does not look as if it would hold a duck.
=== c8.marginedge
* You can see where the paper ends. It has a soft, torn sort of edge, like good bread. Past it there is no colour, and no weather. You hold out your hand, and your hand looks very bright.
=== c8.redmargin
* It is a thin red line, ruled from top to bottom. You are a little careful of red lines by now. But this one is not pulling at anything. It only says where to begin.
=== c8.lunchlook
* Somebody has put six tables end to end. There is soup at this end, and sandwiches with no crusts at that end, and in the middle there is a plate of crusts. People from Shearhold and people from Lilyhold are sitting one and one, like teeth in a zip.
=== c8.fold1
marl8: I can not fold. I said. Look at these. They are like shovels.
? He holds up his hands. They are, rather.
- It need not be good.
  marl8: Hm. That is what I say to the apprentices. I did not think that anybody had been listening.
- What would you make, if you could?
  marl8: If I COULD? A hinge.
* He takes the sheet of paper as if it were hot. He puts his tongue out at one corner. It takes him some time, and nobody hurries him, and there is a good deal of breathing.
marl8: There. It is a hinge. It is the only thing that I know how to think in. You have got a thing that stays, and a thing that goes, and a hinge is so that the one can come back to the other.
* He turns it, open and shut, open and shut. It does not squeak.
marl8: I told her to come in for supper, and she said, five more minutes, and I said, all right. I have thought about that. I would say it again. I would say all right again. You take that, and you put it where it will get some use.
@set f8.1
@count folds8
@sound unfold
@toast A hinge
=== c8.foldchat1
marl8: You came on the yellow one? I came on the one that is mostly owls. He told me a story, all the way, and when we got here he would not land until he had got to the end.
=== c8.foldafter1
marl8: It is holding. I went and stood on mine. I jumped on it, when nobody was looking. Then I did look, and they had all been doing the same.
=== c8.gold1
marl8: They say that he is sewing it back on. The east side. With the swing. I have not sat down since I heard. I have shod a dragon. She did not need it. She was very nice about it.
=== c8.fold2
fig8: Fold? My love, I have done eighty napkins a night for thirty years. Hand it here. Do not look at my hands, look at my face, or it does not work.
* You look at her face. She is telling you about a badger who would not pay. Something white goes by, at the bottom of what you can see.
fig8: And there is your swan.
? It is a swan. You did not see one single fold.
- How did you do that?
  fig8: I have no idea! If I think about it, it comes out a potato. I think about the people. Every one of them is going to sit down, and they are going to pick this up, and for a moment they will be somebody that a swan was made for.
- Is that a swan, or a napkin?
  fig8: It is a napkin until you look at it. Then it is a swan. Then it is a napkin with some soup on. That is a full life, for a napkin.
fig8: Take care of it. It is clean.
@set f8.2
@count folds8
@sound unfold
@toast A swan
=== c8.foldchat2
fig8: I have shut the inn. I put a note on the door. "Help yourselves. The good cheese is behind the bad cheese." I have never done that before. I feel quite light.
=== c8.foldafter2
fig8: There is a small person over there who has never had pancakes. She is NINE. They do not do them, in Shearhold. They thought that it was a sort of a mistake. Sit down. There are forty.
=== c8.gold2
fig8: The wood has got its top back? All of it? Then somebody is going to have to go up there and tell it what we have all been saying. It will have missed YEARS. I had better bring cake.
=== c8.fold3
ladle8: What is it for? A bridge. What sort of a bridge? Is there butter in it?
? You say that you do not think so.
- It is paper.
  ladle8: Paper is only pastry that nobody has believed in.
- There could be.
  ladle8: There COULD. I like you. I have always said so.
* She slaps the sheet down. She flours it. She folds it in three, and turns it, and folds it in three, and she hits it with a rolling pin, and at the end of that it is a small, square, perfectly tight parcel, with a crimped edge, and a leaf on the top.
ladle8: That is a turnover. It has got twenty-seven layers in it. Anything with twenty-seven layers will hold up anything. I have sat on one.
ladle8: I used to do four hundred dinners. Half of them went out of the east door, to the barracks, and the school, and the old ladies in Lamp Street. And now I get to the east door with the tray, and I have to turn round. Every night. My feet do not know yet.
ladle8: So you build that, and you get my other half back. They will be HUNGRY.
@set f8.3
@count folds8
@sound unfold
@toast A turnover
=== c8.foldchat3
ladle8: These people have been cutting the crusts off. I asked one what he did with the crusts. He said, "We have a department." I have had to go and stand outside for a minute.
=== c8.foldafter3
ladle8: It went in between the swan and the envelope. I saw it from here. There is a footprint on it already. Quite right. What did they think that it was for, looking at?
=== c8.gold3
ladle8: Lamp Street! They are all still sitting there, do you see, with their napkins on. I am going to walk through that door. I am going to be forty nights late, and I am going to say, "Mind, it is hot."
=== c8.fold4
limpet8: I can only do a boat. Everybody can do a boat. It is not special.
? She has got a sheet of paper ready. She has had it ready for some time.
- Can you show me?
  limpet8: You do that, and that, and you open it up, and then you do it again, and pull. Mum showed me. She does the corners with her teeth.
- I can only do a hat.
  limpet8: A hat is a boat that has not been pulled yet! You were NEARLY THERE!
* It is a very good boat. It has got a name on it, in crayon. It says "TANSY".
limpet8: Aunty Salla says that she is going to fetch her. She said it on the ship, and then she went up to the front, and she stood there all night, and she had got something in her eye. She said that it was the sea. We were not MOVING.
@wait 1
limpet8: I do not know if it will hold you up. It is not a very big boat.
? What do you say?
- It is the exact size.
  limpet8: That is what Mum says. About everything. She says it about my coat.
- It has got a good name.
  limpet8: It is the best one that I have got.
@set f8.4
@count folds8
@sound unfold
@toast A boat
=== c8.foldchat4
limpet8: The big one that is like a sail let me sit on his neck. He smells of the sea. He said that he can remember the very first wave, and that it was rather small, and everybody clapped.
=== c8.foldafter4
limpet8: I am going to stand here. I can see all of the bridge from here. When she comes, she will want somebody to wave. I am going to do it with both arms.
=== c8.gold4
limpet8: You SAW her! What did she say? Did she say anything about my coat?
=== c8.fold5
pith8: Good afternoon, Sir. I have been expecting you. I saw you going round. I have got it ready.
* He has got a small flat table, and a pot of glue, and a very straight back. In front of him there is an envelope. It is quite empty.
pith8: I have handled, I should say, two million of these. I had never made one. It is only a square, Sir. You bring in the four corners, so that they meet in the middle, and then you can put something in it, and it gets there.
? He goes on looking at it.
- What is in this one?
  pith8: Nothing yet, Sir. That is what I like about it.
- Who is it to?
  pith8: I thought about that for quite a time. I have not put anybody. I thought that it might be for whoever is going across.
pith8: We burned them, Sir. I have said so to everybody now. I go round, and I say so, and most people ask me to sit down. I did not expect that. I had got my coat on, to leave.
pith8: So I would like one to get there. If it is all the same to you.
@set f8.5
@count folds8
@sound unfold
@toast An envelope
=== c8.foldchat5
pith8: There are eleven letters for Shearhold that I have been able to hand over in person, Sir. One of them was a hundred years old. She opened it in front of me. It was about a jam recipe. She cried until her hat came off.
=== c8.foldafter5
pith8: I have been across it, Sir, as far as the middle. I posted myself, in a manner of speaking. And I came back again. Return to sender. I have not laughed like that since the spring.
=== c8.gold5
pith8: The fire is going home? Then it will want a letter with it, Sir, to say where it has been. People worry. I shall write "Delayed in the post."
=== c8.fold6
tab8: Oh. Oh no. Not me. I get it wrong. Ask anybody. I have folded four thousand lilies, and Sister Crimp has unfolded all of them.
? She has got a piece of paper in her sleeve. It has been folded already.
- What is that one?
  tab8: It is not anything. I was going to do a lily, and then I thought, what if I did not. And I just went on. It has got a corner here that I do not know what it is for.
- It need not be a lily.
  tab8: Need it NOT?
* She opens her hand. It is not a lily. It is not a bird, and it is not a boat. It has five sides, and a sort of a pocket, and when you breathe on it, it turns round.
tab8: I have not finished it. I do not know what it is yet. I think that it does not know either. We have been getting on very well.
* You hold it up to the white. You are not sure, but you think that the white leans in a little, to look.
brindle: I have been folding for forty years, and I have never seen that one. Nobody has. Tab, dear, there has been nothing new since the first week.
tab8: Is that BAD?
brindle: No. Oh, no.
@set f8.6
@count folds8
@sound unfold
@toast Something that is not anything yet
=== c8.foldchat6
tab8: Mother Vesper asked me if I would like a cup of tea. She has never asked me. I said yes, and she went and MADE it. It was awful. I had two.
=== c8.foldafter6
tab8: Mine is the one that hums when you step on it. I did not do that on purpose. Sister Crimp went over it three times, and then she asked me to show her the third fold.
=== c8.gold6
tab8: I made another one. It is different. I asked it if it was a lily, in case, and it turned round twice. I do not know what that means. I am going to find OUT.
=== c8.fold7
nub8: I can not fold. I have not got the thumbs for it. I can only cut.
* It has gone rather quiet round here. Some people have looked at their shoes.
nub8: I do not want to, if it frightens people.
? Snips has come and sat down next to Nub. They do not say anything. They only sit there, with their tips crossed.
- Show me.
  nub8: You will not be cross?
- What would you cut, if you could cut anything?
  nub8: Mr. Buckram asked us that. I said, something that there is MORE of, after.
* Nub folds the paper once. Twice. It is not very straight. And then, with two round tips, very slowly, and with a great deal of thinking: snip. Snip. Snip.
* And Nub takes hold of one end, and gives the other end to you, and walks backwards.
@sound unfold
* It is a row of little people. They go on, and on. There are twelve of them. They have round heads, and big feet, and every single one of them is holding hands with the next.
@wait 1
snips: You did it with CUTTING.
nub8: If you do not cut the hands, they stay together. You only have to know where to stop.
* Nobody says anything. Right at the back somebody with a very tall hat has taken it off, and is looking into it.
nub8: There is one for everybody. I did not count. It just came out like that.
@set f8.7
@count folds8
@toast A row of people holding hands
=== c8.foldchat7
nub8: Snips says that there used to be six of us in the Box, and that the lid had a hole in it. I know about the hole. I put a ribbon in it, so that it would look nice from the other side.
=== c8.foldafter7
nub8: Everybody wants one. I have done one for the post lady, and one for the big stone man, he does not need it to be paper, he says, he will keep it in his head. My tips are quite warm.
=== c8.gold7
nub8: Tippet says that when it is all sewn up again you will see the joins. I said, GOOD.
=== c8.tippet
tippet8: I cut a fringe. It is for the edge. An edge is not so sharp when it has got a fringe on.
=== c8.blunt
blunt8: I do not cut anything. I hold the paper still for Nub. Somebody has to. Mr. Buckram said that that was a real job, and he wrote it down, and now it is one.
=== c8.queen2
queen8: That is seven. Look! Look at it!
* One after another they have gone out on to nothing, and each of them has lain down next to the last one, as if they had always been meant to. There is a hinge, and a boat, and a swan. They are not the same size. They are not even the same colour.
* It is the least straight bridge that you have ever seen in your life.
cobble: I know about ground. That is not ground. But I would stand on it.
queen8: I wrote a speech. I have lost it. I think that I was sick in it. So I will only say: that one is Marl's, and that one is Fig's, and you have got all of us under you, the whole way. You can not fall off us. We would notice.
? What do you say?
- We will come back.
  queen8: I know. You always do. I have got used to it. Do not change now.
- Is there any message for him?
  queen8: Tell him that I said Thursday. ...It is Thursday. I have asked Tock. Tell him that I am not late, HE is.
@give sevenfolds
@next everybody
=== c8.colophon
colophon8: I am minding the bag with the sandwiches in it. And also I am asleep. Did you want to go back to the city for something?
? The roof of the Clock Tower is a short flight away.
- Yes, please.
  @fade white
  @warp clocktop2 22 16 s
  @fade in
- Not now.
  colophon8: Mm. No hurry. I will be here. I am very good at it.
=== c8.quire
@if d:eighth
quire8: Did you see her go? Did you SEE? She went right round, TWICE, and she only hit one of us!
@else
quire8: I was the first one. I was made on the Monday. They had never made anything before. My knees do not match. You would think that somebody would have told me! I only found out because of YOU.
* She lifts up one wing. In the fold of it somebody has written a small number one, and a circle round it, and then, very small: "Yes!"
@end
=== c8.folio
folio8: I have just come to the part where everybody is on the edge of a page. I have read on, a little way. I know that one should not. It gets very white. ...I thought it best to come back and be with you.
=== c8.quarto
quarto8: Snow is water that has been folded. I keep telling people. That out there is not snow. It has not got any edges in it. It makes my teeth cold.
=== c8.octavo
octavo8: The small one sat on my neck, and shouted at clouds. There were none. She shouted at where they would be. I have not been so happy since the tide came in for the first time.
=== c8.vellum
vellum8: I am half fish and half hen, and the Folder laughed so much that they had to lie down. Did you know? They had to LIE DOWN. I have been thinking that I ought to go and remind him of it. I mean the cross one. He was there. He laughed as well. It went "eek, eek, eek," like a gate.
=== c8.deckle
deckle8: Everybody has got hands. I have been looking at them, all day. Look at them, all of them, passing each other the salt. He counted those fingers twice. He got every one of them right.
=== c8.ravel
ravel8: You can use the anvil. It is only a big one. Marl and I have been arguing since breakfast about how hot a thing ought to be. I have not enjoyed myself so much in years. He is WRONG, mind you.
=== c8.bobbin
bobbin8: I have only brought what I could carry, my dear. And what Mr. Hinge could carry. And the horse. What would you like?
@shop bobbin8
=== c8.hook
hook8: I said to him, we can not go. Who will do the breakfasts? And he said, out loud, in front of everybody, "My love, they can do their own." My LOVE. I had to sit down on a dragon.
=== c8.eye
eye8: I have been married for thirty-two years, if you count the two that we did not say anything. I do count them. We were still both there. It is only that it was very quiet.
=== c8.hum
hum8: It wants a tune. Something has gone and left four notes lying about, and nobody has picked them up. Hmm, hmm, hmm, hmm. And then it stops! It is like a chair with three legs!
=== c8.humgold
hum8: There is a FIFTH NOTE. I have been trying to find it since I was a tadpole. It is not high, and it is not low. It is when somebody else joins in.
=== c8.sedge
sedge8: I came to see that everybody is warm enough. I have brought the blankets. They laughed at me, for bringing blankets to the end of the world. And who has got a blanket round them now? All of them.
=== c8.sedgewoke
sedge8: He is over there, by her tent. Look at him. He thinks that he is standing up straight. He has been out of bed for two days. I have told him to sit, and he says, "Presently." I have put a stool behind him. He will back into it sooner or later.
=== c8.badger
badger8: I was a statue for eleven years, and I had a cold the whole time, and I could not even sniff. Now I sniff whenever I like. Listen.
=== c8.crumb
crumb8: Have you seen how WHITE it is?
=== c8.dill
dill8: I went off the edge a bit. Only with one toe. It was not cold. It was like when you are about to say something, and then you do not.
=== c8.poet
poet8: I am composing. Do not speak to me. It is about everything, and it is all one line.
=== c8.poetafter
poet8: It has got commas in it. I put in rather a lot. There is a place, in the third verse, where you have a whole breath, and you can look out of the window. They clapped there. In the GAP.
=== c8.tock
tock8: Mr. Pith and I are going halves on a postbag. He does the sorting. I do the running. Nobody has a number here, and nobody has got a street, so I just shout. It works just as well.
=== c8.nick
nick8: Some of the lads from the camp are here, sir, and some of the ones from the Lily Guard that they were shooting at. I had put myself down to keep them apart. They are playing skittles. I am holding the coats.
=== c8.nickgold
nick8: I asked which line we cut along, sir. He sent for me. He did, himself. He said, "Sergeant, I do not know. I am so sorry. I had hoped that you did." ...I have been given a needle. I have never been so proud.
=== c8.vesper
vesper8: I kept a secret for forty years, and it was not even mine. I find that I have nothing whatever to do with my evenings. Yesterday I played cards. I LOST. It was extraordinary.
=== c8.vespergold
vesper8: You told him. And he was not angry? No. Well. I was, rather. On his behalf. It is gone now. I put it down somewhere, and I can not think where.
=== c8.rust
rust8: They asked me to make a bolt. For the bridge. I said, what size? And the little newt one said, "How big is your hand?" So it is that big. Nobody has ever let me make a thing the right size before. I have cried on it. It may rust.
=== c8.trim
trim8: I have been asked to peel a potato. I have peeled it. It came out as a perfect cube. I do not think that that is what they wanted. They were very kind about it. They have given me another one.
=== c8.trimgold
trim8: He came and found me. I had got a list ready, of what I did wrong, in order of size. He did not read it. He said, "You were lonely too, I think." I had not got that on the list.
=== c8.croakwait
croakley8: I am only standing. Pay no attention.
=== c8.tent1
croakley8: You will be wanting to go on. Do not let me keep you. I am only standing outside.
? He is standing outside a tent. It is the Queen's.
- Does she know that you are here?
  croakley8: She has a great deal to do. I thought that I would just be here. In case it should be useful.
- Have you told her?
  croakley8: I have been meaning to cough.
croakley8: I was away, you see. When she was in that place. I ought to have been outside the door, and I was on a table in the village hall, with a lily on me. I do not know what one says.
* He straightens his brooch. Then he remembers that he has not got one. It is on you.
@quest outsidetent
=== c8.tent2
@face queen8 s
queen8: Who is outside? WHERE?
* She has not waited for you to finish. She has gone to the flap of the tent, and she has looked through the gap. And then she has sat down on a box, rather suddenly.
queen8: He is standing up straight.
? She has got hold of your sleeve.
- He is nearly always standing up straight.
  queen8: I know. I KNOW he is.
- He has been trying to cough.
  queen8: Since WHEN?
queen8: When I was four, I used to wake up, and I used to think, what if there is something outside the tent? And then I would think, there IS. It is Sir Croakley. And I would go back to sleep. I have not slept properly since... Nobody said. They said, he stood between. They said it as if that was the end of it.
@wait 1
* She has gone to her bag. She has got out a drawing. It has been folded up small for a good while, and there is a bit of sandwich on it.
queen8: I did this for him. I was going to give it to him myself, and now I can not, because I shall cry, and then HE will, and he will think that it is bad for discipline. You take it. And tell him... no. Just say, "Good night, Sir Croakley." He will know.
@next outsidetent
=== c8.tent3
croakley8: Ah. Yes? Is there something that she needs?
? You give him the drawing.
- She made this for you.
  croakley8: For... I see. I see. It is a tent.
- Good night, Sir Croakley.
  * He does not say anything for quite some time. Something has happened to his chin.
  croakley8: It is not night.
  croakley8: ...Good night, Your Majesty.
* He has unfolded it. There is a tent, and there is a moon with a face on. And outside the tent there is a very tall green person, with a brooch as big as a dinner plate. And there is an arrow, and it says: "SIR CROAKLEY. HE IS THERE."
@wait 1
* From inside the tent, rather muffled, somebody says: "I CAN SEE YOUR FEET."
croakley8: Can you? I do beg your pardon.
queen8: DO NOT MOVE THEM.
croakley8: No, Ma'am. I was not going to.
* He blows his nose. It sounds like a bugle. And then he puts the drawing into your hand, and shuts your hand over it.
croakley8: You had better have it. You are going to be standing in front of something, out there, and I shall not be. I know what it looks like. I have got it by heart.
@done outsidetent
=== c8.croakafter
croakley8: She came out, and she stood on my foot, and she put her arms round as much of me as there was. I said, "This is most irregular." She said, "Yes."
=== c8.croakgold
croakley8: I hear that you stood in front of the biggest thing that there has ever been, and that when it was over you gave it a hand up. ...No. I have nothing to add. I did have a speech. I find that it was only ever that.
=== c8.comma1
poet8: The morning came and with it came the birds and after them the light and then a cow and then another cow and then the sea...
* He has gone a sort of mauve.
? He shows no sign of stopping.
- Breathe!
  poet8: ...I can not there is nowhere in it that one could I looked and looked and there is not a place...
- It is very good.
  poet8: ...thank you so much I do not think that I can feel my feet...
nub8: His comma has got out. I saw it go. It is about so big, and it has got a tail. It went over the bridge. I think that it was upset.
@quest thecomma
=== c8.commawait
poet8: ...and then a gate and then a hat and then a boy who had a stick and then...
nub8: I am fanning him.
=== c8.cm1
* There is a small black mark, on the ground. It is like a tadpole. There is another one a little further on, and then there is a gap, as if somebody had stopped there, for a moment, to look at something nice.
@set cm.1
@count commas8
=== c8.cm2
* Another one. And here it has sat down. You can see the place. You find that you have sat down as well. It is a very good place to sit down.
@set cm.2
@count commas8
=== c8.cm3
* The marks go round this tree, twice, and then off to the east, rather slowly, and with a great many stops.
@set cm.3
@count commas8
=== c8.comma0
comma8: Oh, hello, I am, not really, anywhere.
=== c8.comma3
comma8: Oh, hello, you have been following me, have you, well, that is, rather nice.
? It is black, and round at one end, and it has got a tail. It bobs when it talks.
- The Poet Royal is turning blue.
  comma8: He said, he said that I was, slowing him down.
- Why did you go?
  comma8: He said, that he could do it, in one go, if it were not for me.
comma8: I do not say anything, you know. I never have. I am only where you, breathe in. People do not notice, they look at the words, on each side. And I thought, well, if I am not wanted, I will just, go, and sit, in a field.
? It has a very small sniff, and then a pause, and then another one.
- He can not do it without you.
  comma8: Can he, not?
- I noticed you.
  comma8: You did, did you not? You stopped, at every one. I watched you, from up here.
cobble: I am a pebble. I am mostly in between things. It is a good job. If you took out all of the in between, everything would be in the same place.
comma8: That is, the kindest thing, that anybody, oh, now I have run on.
* It hops up on to your shoulder. It weighs about as much as a breath.
@next thecomma
=== c8.comma4
poet8: ...and then a shoe and then a bell and then a...
* The Comma gets down off your shoulder. It walks along the line. It thinks about it. It sits down between the bell and the shoe.
poet8: ...a bell,
@wait 2
* He breathes in. It goes on for so long that three hats come off.
poet8: ,
poet8: Oh, that is GOOD. Oh, listen to that. You could put a whole afternoon in there.
comma8: I was only, in a field.
poet8: My dear fellow. I called you a small black nothing. I have been thinking about it, when I could think at all. I had got every word in the world, and no room to put down my cup. Do you think that you could ever, possibly,
@wait 1
comma8: Oh, go on, then.
@done thecomma
=== c8.snow1
@face crumb8 s
crumb8: It has SNOWED.
? You look. It is paper.
- I think that it is paper, Crumb.
  crumb8: It is white, and it is everywhere, and nobody has walked on it, and there is no school. What would YOU call it?
- So it has!
  crumb8: I KNEW you would see it. I told Dill. I said, the knight will see it.
crumb8: They all go about with their faces like this. "The end of the world." I never HAD a snow day. In Lilyhold it turns brown by nine o'clock. And now there is a whole world of it, and nobody is drawing on it!
dill8: We have not got anything to draw with.
crumb8: There are pencil bits, over the bridge. I have seen them on people's shoes. Will you? You are tall. And then you have to draw the first ones, because if a grown-up does it first, then it is allowed.
@quest snowday
=== c8.snowwait
crumb8: Five will do. The long curly ones are the best.
=== c8.snowwait2
crumb8: There are four really good places. I have put a stone in the corners, so that nobody treads on them. You can draw ANYTHING. You can not do it wrong. I have checked.
=== c8.draw1
? It is a clean place, about as big as a cart. You have got a very short pencil. What do you draw?
- A snowman.
  @set dr.1a
- A tree, with a door in it.
  @set dr.1b
- A duck. A very large duck.
  @set dr.1c
@set dr.1
@count drawn8
@sound unfold
* You put in the last line, and you stand back. And it stands up, and brushes the crumbs off, and looks round.
pip: It is THERE! It is really there! You drew it, and it is THERE!
=== c8.draw2
? A second place. Somebody small is breathing on your elbow. What do you draw?
- A snowman, with a hat.
  @set dr.2a
- A tree that you could live in.
  @set dr.2b
- Another duck. It is the same duck. It has followed you.
  @set dr.2c
@set dr.2
@count drawn8
@sound unfold
dill8: Do its feet! You have forgotten its FEET! ...Oh. It likes it like that.
=== c8.draw3
? The third place is right in front of the anvil. Two blacksmiths have stopped arguing, to watch. What do you draw?
- A snowman with very large arms.
  @set dr.3a
- A tree with one lemon.
  @set dr.3b
- The duck, from behind.
  @set dr.3c
@set dr.3
@count drawn8
@sound unfold
* Ravel has asked if he may have a go. Marl says that he is holding it wrong. There is going to be a great deal of this.
=== c8.draw4
? The last place. There is hardly any pencil left. There is quite a crowd. What do you draw?
- A snowman who is looking the other way.
  @set dr.4a
- A tree, and somebody asleep under it.
  @set dr.4b
- The duck's mother.
  @set dr.4c
@set dr.4
@count drawn8
@sound unfold
* You turn round, to give the pencil back. There is a queue. It goes right round the tables. Baron Trim is in it. He is pretending that he is only standing there.
=== c8.drawna
* It is a snowman. It is made of three circles, and it looks extremely pleased. Nobody has told it that it is paper.
=== c8.drawnb
* It is a tree. It is not like any tree that you have ever seen, and there is already a bird in it. Nobody drew the bird.
=== c8.drawnc
* It is a duck. It looks at you. It has got a good deal to say, and it is saving it up.
=== c8.snow3
crumb8: LOOK at it! It was only white, and now it is a PLACE!
* It is, rather. There is not much clean paper left. There are suns, and there are cats with six legs. There is a house with smoke, and the smoke is going up. There is a very straight line, with a very small flower at the end of it, and Baron Trim is standing next to it, quite red.
crumb8: Everybody was frightened of it. And it was only waiting for somebody to start.
? He gives you a sheet of paper. There is nothing on it.
- What is it?
  crumb8: It is a drawing of SNOW! We all signed it!
- It is the best one.
  crumb8: I KNOW! It took eleven of us!
brindle: I have read nine hundred books about what there was before the First Sheet. And none of them said that.
@done snowday
=== c8.snowafter
crumb8: The duck ate the lemon. We did not draw it eating the lemon. It just DID it.
=== c8.hj1
marl8: A hand? I could do with six. I have got the tongs in this one, and the hammer in that one, and my nose itches. It has been itching since Tuesday.
* The hand thinks about it. It goes up his arm, very politely, and it scratches his nose.
marl8: ...Oh. Oh, that is... a little to the left. Is it looking for a place? It can start now.
@set hj.1
@count handjobs
=== c8.hj2
ladle8: Can it crimp? Show me. Two fingers, and push. TWO fingers. No. ...Yes. YES. Look at that! It has got a feeling for it! Where have you BEEN?
* The hand has gone pink, all the way down to the wrist.
@set hj.2
@count handjobs
=== c8.hj3
hum8: I have got two hands, and the piano has got eighty-eight keys! It is not a fair fight! Here. Middle C. That is you. Only that one. Hit it whenever you feel like it.
* Plink, says the hand. And it waits. And then, as if it could not help it: plink, plink.
hum8: A NATURAL.
@set hj.3
@count handjobs
=== c8.hj4
sedge8: My wool keeps on rolling off. I do not want anything done. I only want it held.
* The hand sits down on her knee, and it holds the wool. It is the left one that has got a thumb on both sides. It turns out to be exactly what you want, for wool.
sedge8: There. Is that not nice? You need not talk.
@set hj.4
@count handjobs
=== c8.hj5
badger8: I was only wondering if it would hold mine. It is for when I go to the toilet tent. It is round the back, and it is dark. I am not frightened. It is for IT.
* It is a very small paw. The hand shuts round it, as carefully as if somebody had told it how.
@set hj.5
@count handjobs
=== c8.hand0
* It is a hand. It is sitting on the floor of the tent, on its fingertips. It backs away a little when you look at it.
=== c8.hand1
* A hand is sitting under the bed. It has put two fingers out, and taken them in again.
* There are others, behind it. One of them has six fingers. One of them has got the nails on the inside. They have all got a small card tied to them, and every card says the same thing. "No."
? You sit down on the floor.
- Hello.
  * It thinks about it. It waves. It has clearly never done it before. It waves with the whole of itself, and falls over.
- I think that you are very good hands.
  * It goes quite still. And then it puts itself over its own eyes. It has not got any eyes.
cobble: They have never held anything. Somebody made them, and looked at them, and put them down. I know how that is. I was a draught excluder.
snips: We could find them something! There are people out there with FAR too much to carry!
* They have all come out from under the bed. They are standing in a row. One of them is holding on to your bootlace.
@quest handswork
=== c8.handwait
* Four of them are practising on a cup. The fifth one is clapping. It is not easy, by yourself.
=== c8.hand2
* There is only the one left in the tent. It has been packing. It has got a button, and a bit of thread, and the card that says "No".
* You tell it that they are all at work. The one with six fingers is holding wool. The little one is holding a badger.
@wait 1
* It thinks. Then it turns the card over, and it finds a pencil, and it writes something on the back. The writing is terrible. It has only ever been on the other end of it.
* "YES," it says.
* It gives you its hand to shake. It is all that there is of it, so it gives you everything. There is paint on it. It leaves a print.
@done handswork
=== c8.handafter
* It waves at you. It has got a good deal better at it. It does it with only the fingers now, like somebody on a train.

=== c8.drafts
@title The First Drafts
* You step off the last fold of the bridge, and there is not any colour.
* There are trees, and there is a path, and there is a hill. They are all there. But somebody has done them in pencil. There are little lines for the shadows, and you can see where they pressed too hard.
pip: My hand! Look at my hand! I am ORANGE!
* And where you have put down your foot, there is some green. It goes out round you, like something spilt, and there is a daisy in it, and the daisy is yellow.
@wait 1
brindle: It was not finished. It was only waiting for somebody to come and stand in it.
@if q:everybody
@done everybody
@quest began
@end
=== c8.crosslook
* "HILLS," it says, and it has been crossed out. Under it: "Hills?" And under that, with a line beneath it, twice: "HILLS!"
=== c8.tryhill
* The hill goes up, very nicely, and then it stops. Somebody has drawn an arrow, and written next to it, small and quick: "And then what? Ask S."
* There is another hand below it. It is large, and careful. "Down," it says.
snips: S. That is HIM. They asked him. They used to ASK him.
=== c8.tryhouse
* It is a house with the door on the roof. There is a ladder, and then there is a note. "S. says: what about when it rains? He is right. He is always right. It is very annoying. What would I do without him?"
=== c8.sunlook
* There are four suns in a row. One of them is square. One of them has got a face on. One is blue, and it says "no, but nice." Under the last one it says: "This one. But S. says, not ALL the time. So: night."
=== c8.moonlook
* These are moons. They have tried nine. You can see that they nearly went with the one that was shaped like a boot.
=== c8.treelook
* It is the same tree. It is the same one, over and over, all the way through the wood. In this one the leaves go up. In that one they go down. In this one there is a small person, sitting up at the top, with their feet hanging, and round spectacles on.
* "That is me," somebody has written. "S. says that I can not go in the picture, because I am drawing it. We shall SEE."
@wait 1
brindle: "We shall see."
* She says it twice more, very quietly, on the way down the hill.
=== c8.pondlook
* This is the first pond that there ever was. It is rather square. In the middle there is one lily pad, and a very great number of arrows, and a drawing of a splash.
* There are three names. They have been written in three different ways. One is very round, and it takes up half the bank. One is so light that you have to hold it to the sun. And one of them is so neat that it could have been printed. There is a fourth one, at the side, in pencil. "I am only keeping the score."
=== c8.pencillook
* There is a pencil, stuck in a hill. It is as tall as a tree. It has been sharpened at both ends, and then somebody has thought better of it, and chewed one.
=== c8.giantview
@if beat.handsboss
@picture giant8
* There is no more land after this. There is only the white. And somebody is lying in it.
* They are lying on their back, with one arm out, as you would lie in a field. They are as long as a country. There is a hand made out of a wood. There is a sleeve that is all marsh. You can see a wind go over it. There is a place on the chest that goes up, and down, and it is the sea.
* And the face is a city, at night, with all of its lamps lit.
@wait 2
* On the cheek, just where a smile would begin, there is somebody very small and very tall, with a needle.
@picture none
salla: That is my beach. He has made the breath out of my BEACH.
? Nobody says anything for a while.
- It is beautiful.
  brindle: Yes. That is what is so dreadful about it.
- How do we get over there?
  pip: We have got no more folds. We have got no more BRIDGE.
@else
* There is something out there, in the white, lying down. It is too far off to see what it is. You find that you do not want to call out.
@end
=== c8.ride1
quire8b: There you are! I came over by myself. I wanted to look at the sky. There is something the matter with it. Come and see!
* She is standing on the very last hill, with her neck stretched out. She has gone rather pale, all along the folds.
quire8b: I counted. I am Monday, and there is Folio, and there is Quarto, and that is all of us down there, eating sandwiches. That is seven. And there is somebody flying out THERE.
? You look where she is looking.
- There are only seven.
  quire8b: I know! I was the first! I would have been TOLD!
- Perhaps it is a cloud.
  quire8b: It fell over. Clouds do not fall over. It fell right over, in the air, and it said a word.
quire8b: Get on. I will take you across. You hold on, and you lean the way that you want to go, and if you see something coming you can go round it. Or through it! I have got TEETH now! Somebody untied them!
@fade white
@warp whitesky 32 55 n
@fade in
=== c8.ride2
quire8b: Up? Out there? There is such a lot of it!
? She has already put her wing down.
- Up!
  @fade white
  @warp whitesky 32 55 n
  @fade in
- In a minute.
  quire8b: I will practise. Watch this. ...Do not watch that. Watch THIS.
=== c8.skystep
* You whistle. It is only a small whistle, and there is a great deal of nothing. And then there is a flap, and then a flap that is the wrong way up, and two dragons have landed on one another.
? Everybody is being polite about whose turn it is.
- Out to the Picture!
  @fade white
  @warp whitesky 32 55 n
  @fade in
- Only saying hello.
  * They are extremely pleased. They both say hello at the same time, and have to start again.
=== c8.tentshut
* It is a tent, and it is also a coat. It is hanging over two poles as tall as pines. The pocket has got a flap, and the flap has been pinned shut, and something is standing behind you, on its fingertips.
=== c8.hands1
@cam handsboss
* They are lying on the top of the hill, side by side, palms up, as if somebody had taken off their gloves. They are as big as two boats.
* They have been sewn out of everything that was soft. There is some blanket in them, and the ear of a toy rabbit. And there is a card. "Eleventh pair. The left one is nearly. It is no use. They do not look as if they had ever held mine."
? The fingers have begun to move.
- He just left them here?
  brindle: He has only ever shown them what was the matter with them.
- They are tied.
  pip: To each OTHER. He has tied them to each other. So that neither of them could go and look for him.
* They feel about, on the grass. They find your foot. They both stop. And then they get up, on their fingertips, all ten, and the thread between them goes tight.
@cam me
@battle handsboss
=== c8.hands2
@heal
@sound snap
* The thread goes. They both fall over backwards.
* For a moment they only lie there, and open and shut, and open and shut. And then the left one puts out one finger, and it touches the right one, and they both jump.
@wait 1
cobble: They did not know that there were two of them.
* They take hold of each other. And then they get up, and they go off down the hill, hand in hand, over the pencil grass. It goes green behind them.
* The flap of the pocket has come undone.
=== c8.sewroom
@title Inside the Coat
* It is warm in here. It smells of wool, and candles, and cold tea. It is lined with silk, and the lining has been mended, over and over, so carefully that you would never see it, if you did not know that he would have wanted you not to.
=== c8.coldcup
* There is a cup of tea, as big as a bath, and quite cold. There is a small cup next to it, on a saucer. It has never been used. It has been washed today.
=== c8.tentlist
* It is a list. It is in the large careful hand. "What I remember. 1. They hummed. 2. They got ink on their nose. 3. They said 'We shall see.' 4. They lost their spectacles, and they were ON them. 5. When they laughed, they put their hand on my"
* That is where it stops. He has tried to write the next word a good many times. You can tell from the holes.
=== c8.smiledesk
@if q:began=2
* There is an easel. On it there is the same face that was in the tower. He has got further with it. He has got the nose, and the ears, and there is ink on the cheek, in just the right place. There are two round lamps for the eyes.
* It has not got a mouth.
* You look down. You are standing in them. They go right up the wall. There are thirty, and every one of them is a smile, and every one of them has been rubbed out. "NO." "NO." "That is a mouth." "They did it with their eyes, as well, and I do not know how."
@wait 1
@give smilesheet
snips: He can do anything. He can do a wood so that you can hear it. And he can not do that.
? Snips is holding one of the smiles.
- Why not?
  snips: Because he is trying to do it off by HEART. And it was not ever just a mouth. It was them looking at HIM.
- Maybe he has forgotten it.
  snips: I do not think that you forget it. I think that you only get it when somebody does it BACK.
pip: There is a hole in the back of the tent. You can see right out. Oh. Oh, come and look. Come up on the hill and LOOK.
@done began
@quest eighth
@else
* There is an easel, and there is a face on it. It has not got a mouth. He has taken the needle with him.
@end
=== c8.horse1
front8: Good afternoon! Am I going anywhere?
* It is a horse, as far as the middle. It has been done very well. You can see every hair on its nose. And then the line goes on a little way, and wavers, and somebody has written: "Supper!"
? It turns to look at the rest of itself. This takes some doing.
- You are very well drawn.
  front8: Am I? Nobody has ever said. I thought that I must be, from the feeling in my nose.
- There is only half of you.
  front8: I KNOW. I have been wondering for a thousand years what I was going to be! It is rather exciting! But it does get breezy.
front8: There are some other halves lying about. I have seen them from here. I can not go and look. I have only got the legs that stop. Would you? And tell me HONESTLY.
@quest halfahorse
=== c8.horsewait
front8: I am not fussy. I have always thought that there ought to be a tail of some kind.
=== c8.half1
* It is the back half of a fish. It is silver, and there is a great deal of it, and it ends in a tail like a fan. It flips, when you go near. It looks as if it would be very good at left.
@if q:halfahorse=0 !hv.1
@set hv.1
@count halves8
@end
=== c8.half2
* It is a cart. It is the back end of one, with two fine red wheels, and a lamp, and a small step. Somebody has drawn a cushion in it.
@if q:halfahorse=0 !hv.2
@set hv.2
@count halves8
@end
=== c8.half3
* It is the back half of a horse. It is not as good as the front. It was done by somebody else, in a great hurry, with their tongue out. One leg is longer than the others. It is kicking at a butterfly, and missing, and having a lovely time.
@if q:halfahorse=0 !hv.3
@set hv.3
@count halves8
@end
=== c8.horse2
front8: Well? WELL? Do not spare me!
? It has shut its eyes.
- There is a fish. It is very shiny.
  front8: A FISH! I could go and see what is at the bottom of things! I have always wanted to know if it was wet all the way down!
  @set half.fish
- There is a cart, with a cushion.
  front8: I could take people WITH me! Nobody would ever have to walk behind! And there is a LAMP, you said?
  @set half.cart
- There is half of a horse. It is not a very good one.
  front8: It is not very... what is it doing?
  * It is kicking at a butterfly.
  front8: Oh! Oh, that is the one! I have always been so careful! I think that I should like to have a back end that was not careful at ALL!
  @set half.horse
* It takes a run at it. There is a flash, and a smell of pencils, and a noise like a zip.
@sound unfold
@shake 0.6
* And then it goes round you three times, so fast that the grass does not have the time to go green, and it stops, and it looks at all of itself, from one end to the other. That takes rather longer than it used to.
front8: There is such a LOT of me!
@done halfahorse
=== c8.horseafter
@if half.fish
front8fish: I have been to the bottom of the pond! It is wet ALL the way down! I asked!
@end
@if half.cart
front8cart: I have taken four dogs, and a hand, and something that I think was an idea for a goat! They all wanted to sit at the front!
@end
@if half.horse
front8horse: My back half went off after a butterfly, and I had to go too. We were gone all day. I have not got the least idea where we WENT!
@end
=== c8.deadline1
@cam deadline
* It is a line. It is red, and quite thin, and it goes all the way from the one side to the other. It is some way off.
* You look away. You look back. It is not so far off.
salla: It did not move. I had my eye on it. It did not MOVE.
pip: It is nearer, though.
* Something is hanging from the middle of it. It is long, and thin, and very polite, and it has got a watch.
@cam me
@battle deadline
=== c8.deadline2
@heal
@sound snap
* It snaps, right across the middle, and the two ends go whirring away over the hills, like tape.
* The watch lies there in the grass. It ticks. And then, as nobody is looking at it, it has a bit of a rest.
pip: What WAS it a deadline for?
* Nobody knows. You look for quite a time, but there is nothing on it. There is not even a date.
=== c8.sky1
@title The White Sky
* There is nothing above you, and nothing under you, and nothing on any side. And then Quire beats her wings, and you lean a little to the left, and it goes BLUE.
* It comes in behind her, like the wake behind a ship. There is a cloud in it. It looks quite surprised.
pip: We are doing the SKY! We are COLOURING IN THE SKY!
=== c8.skypost
@if q:b82
* You lean right out, and Quire leans the other way, and you have got it! It is addressed to "Anybody." It is from a lighthouse.
@if !sp.1
@set sp.1
@else
@if !sp.2
@set sp.2
@else
@if !sp.3
@set sp.3
@else
@if !sp.4
@set sp.4
@else
@if !sp.5
@set sp.5
@else
@set sp.6
@end
@end
@end
@end
@end
@count skypost
@end
=== c8.skyview
* From up here you can see it all at once. There is the Margin, like a raft, with a hundred small lamps on it. And there are the drawings, with one long wobbling green line going through them. That was you.
* And in the north there is the hand. It is open. It is lying there on nothing, as if it were waiting for something to be put into it.
=== c8.handshut
quire8b: I can not! I can not land there, it is all WIRES! There are threads all over it, and I can feel them from here, and they all say the same thing! We want somebody who can fly BADLY!
=== c8.lawn
@title The Old Lawn
* It is a bit of grass, all by itself, in the middle of the sky. It is not drawn. It is quite real. It has been here the whole time. You can hear bees.
@if !d:lilyday
* Nobody says anything. It is like coming into a room where somebody was, a moment ago.
@end
=== c8.lawnseats
* There are three places in the grass, round the edge of the water. One is very deep, and round. One is hardly there at all, as if a sheet had been laid down. And one of them is two small deep holes, side by side, where somebody always sat on the very edge, ready to jump up.
@wait 1
* You find that you can not sit down in any of them. It is not that it is not allowed. It is only that they are taken.
=== c8.lawnpeg
* It is a low peg, on a post. It is just at the right height for somebody quite ordinary, to hang up a hat.
=== c8.lawnscore
* Somebody has kept the score, on the trunk of a tree, for a very long time. There are three rows. They are all exactly the same length.
* Somebody has been cheating, so that they would be. You can see where.
=== c8.lawnpad
* There is one lily pad. There is a dent in the middle of it, in the shape of two very large feet.
=== c8.nest
@title A Nest of Pages
* It is a nest, and it is made of paper. It is all the wrong paper: letters that stop in the middle, sums that did not come out, a birthday card with the wrong name. It has been built with great care, by somebody who has never seen a nest.
=== c8.crosspages
* "How to fold a dragon," it says, in the large careful hand. "1. Do not cut." And it has been cut. It has been cut all the way down that side, and then somebody has stuck it together again. There are a good many spots on it, where something has dripped.
=== c8.thursdaycard
* There is a card, with a hole in it, where a thread went through. "Thursday. I have made one myself. I did it just as they did. It took me a hundred years. I thought that then there would be somebody." And below it: "One wing is on upside down. I have spoilt it. I have put it where it will not be seen."
@wait 1
snips: HE made her.
=== c8.errata1
@cam errata
* There is a dragon in the nest. She has got her back to you.
errata8: Go away. I am not ready.
* She is red, and gold, and a sort of brown where somebody ran out of gold. Her neck goes round the wrong way, and there is a good deal of glue on her. One of her wings is as beautiful as anything that you have ever seen. She has pulled something over the other one. It is a tablecloth.
pip: There are EIGHT!
errata8: There are NOT. There are seven, and there is a mistake. I have read about them. I have got it here. There was light, and there was sky, and then there were five more, and they were all VERY GOOD. It does not say anything about a Thursday afternoon!
? She still has not turned round.
- Who made you?
  errata8: He did. All by himself. He can not fold. He is not built for it. He held me up to the lamp, and he said...
  errata8: He said, "Oh."
- What is under the tablecloth?
  errata8: NOTHING is under it! It is a perfectly ordinary TABLECLOTH!
* There is a red thread round her neck. It does not go anywhere. She has tied it on herself.
errata8: He tied all the others. He came past with them, all seven, on a string. He did not tie ME.
* The wind gets under the tablecloth.
@cam me
@battle errata
=== c8.errata2
@heal
@sound snap
* She has stopped. She is lying on her side, in the sums, and she is breathing very hard. The tablecloth has come off.
* It is on upside down. It is quite true. The long feathers are on the top, and the short ones are at the bottom, and there is a thumb where there ought not to be a thumb.
errata8: There. Now you have all SEEN it.
@wait 1
=== c8.errata3
@face erratafree s
erratafree: You can go now. I know what it looks like.
? What do you say?
- It is upside down.
  erratafree: YES. THANK you. I had NOTICED.
  * But it is still holding you up. You have only just seen it. You are standing on it. You have been standing on it since the floor gave way.
- You flew.
  erratafree: I fell over, in a forwards direction.
  pip: For three HUNDRED YEARS? That is not falling! That is the longest anybody has ever been up!
* Snips has gone over to the card, and picked it up, and turned it round. They have got a pencil, out of the tent.
snips: I was a mistake. I have got round tips. I was in a box with a lid on. And everybody said, there is no use for that. And then there was this.
* They show her. It is the letter with the star on it. It has eight points, and one of them is longer.
snips: He measured it. He wrote and told me. He measured it, and he did not put it right. He did not know how to put it RIGHT. So he kept it on the wall.
erratafree: He KEEPS things that are wrong?
snips: I do not think that he knows what wrong IS. I think that somebody always used to tell him, "Yes." And then nobody did.
@wait 1
brindle: Dear. When did anybody last tell you that you were finished?
* She looks at Brindle. Her mouth opens, and it shuts. It is not very straight.
erratafree: Nobody. Nobody ever has. I thought that I had to WAIT.
? They are all looking at you. You are the knight.
- You are finished.
  erratafree: ...Am I?
- Nobody is finished. You are just as much so as anybody.
  erratafree: Nobody? Not even the... not even the BLUE one?
* You take the card, and the pencil. You cross out "spoilt". You have to lean on her wing to do it. You write "Yes!", and you draw a circle round it. It is what it says on the others.
@sound unfold
@shake 1
* She reads it. She reads it again. And then she stands up, and she shakes herself, and she looks at that wing, all the way from the one end to the other, as you might look at somebody that you had only ever seen from behind.
erratafree: It has got a THUMB on it.
erratafree: I can land on ANYTHING. Did you know? I have landed on weather. I have landed on a smell. It is because I never know which way up I am going to be! You want to get on to that thing down there? With all of the wires?
@give oddfold
erratafree: Get ON!
@done eighth
@quest greatpicture
=== c8.errataafter
erratafree: They asked me to their lunch! The BLUE one moved over! She said, "There you are, dear, we wondered." ...They had got a place laid. They had had it laid the whole TIME.
=== c8.picture1
@title The Hand and the Sleeve
* You are standing in the palm of a hand. It is a wood. You know it. You have walked here, under these trees, when there was a city at the top of them.
* Every branch is just where it was. He has been so careful. There is a nest, and the eggs are still in it, and somebody has put a small cushion under it, so that they would not roll.
* And there is a red stitch round the foot of every tree.
salla: No birds.
* No. There is no wind, either. It is all holding its breath.
=== c8.label1
* A label, as big as a door. "ONE HAND. It was hard to find a hand. This is where the trees lean in to listen, and I thought, that is how they held a cup. With thanks, and with apologies to the squirrels. E. S."
=== c8.woodhand
* This is where the fingers go in between each other. There is a hollow here, where you could put something, if you wanted to keep it safe. It is exactly as big as a hand.
=== c8.knota
* It is a knot, as big as a pony. It has been done beautifully. It has been done with a good deal more love than most jumpers.
brindle: Never pull at a knot, dear. Ask it how it was done, and then say it backwards.
@sound snap
* You find the end. It comes out as sweetly as anything. And a long way up, somewhere in the sleeve, something lets go.
=== c8.knot1
* This is one of the great ones. The whole of the shoulder is hanging from it.
pip: If we undo it, does the arm come OFF?
salla: It is a seam. You do not cut it. You ease it. Same as a sail.
@sound snap
@shake 1
* You ease it. The marsh gives a long sigh, and it slides a little on the chest, like somebody who has been holding up a parcel, and who has been told that they can put it down.
@count unpicked
=== c8.swing
* There is a blue house. There is a path, and a fence, and a swing. And on the swing there is a Flat. She is leaning right back, with both her feet in the air.
* You know her. She told you that it would only be five more minutes.
? There are seven folds in the palm of your hand. It has gone warm.
- Put out your hand.
  * You put it on her shoulder, and you think of light, and sky, and land, and sea. You think of stars, and of beasts. And you think of Sunday, and you wait.
- Say her name.
  * "Teasel," you say. It is the first thing that anybody has said aloud, in this place. You put your hand on her shoulder, and you wait.
@wait 1
@sound unfold
@set teaselup
* And the swing comes DOWN.
teasel8: ...MINUTES! I said five more min...
* She has stopped. She is looking at the sky. There is not one.
teasel8: Did I go too high?
? What do you tell her?
- A bit. We have come to fetch you down.
  teasel8: I KNEW it. I knew that you could do it, if you leaned.
- You have been asleep.
  teasel8: I have NOT. I had my eyes open the whole time.
teasel8: You have got old. You have got a SWORD. Did I miss supper?
* You say that it is being kept warm. Pip has turned round, and is looking very hard at a tree.
teasel8: I am going to stay here till it gets home. It is my house. Somebody ought to be in.
=== c8.teasel2
teasel8: I have been all round it. There is red string everywhere. I have undone the cat.
=== c8.picture2
@title The Chest
* It is a waistcoat. It goes away on both sides, as far as you can see. It has got buttons, like round tables, and somebody has polished them.
* And it goes up. It stops. And then it goes down. There is a sea sewn into it, over there on the one side, and it breathes out, and the whole of the ground goes with it, and your knees do not know what to do.
* It is exactly like lying with your head on somebody.
@wait 1
pip: I do not like it that it is NICE.
=== c8.label2
* "ONE BREATH. I listened to eleven seas. This is the only one that sounds like somebody who is asleep in the next room. ONE WARM PLACE. I do not know how you make a person warm. I have put it under the coat. E. S."
=== c8.breath
* In. And a wait, so long that you think that it has stopped. And out. All along the edge of it there are red stitches, so that it should not go away.
=== c8.heartplace
* It is a place. It is quite empty. It has been cut out very neatly, and hemmed, and there is a card in it. "HEART. It goes on the left."
* He has crossed something out, underneath. And then he has written it again. "I have not got one. I have asked everywhere. There was a hill that had something in it that went on by itself. I would have liked that one. I said good morning to it."
@wait 1
cobble: He did not know who it was. He picked him out of the whole world, and he did not know who it WAS.
=== c8.knotb
* There is an anchor here, and it is holding down the whole of the tide. The knot goes round it nine times. He does not know about boats. He has done it as you would tie up a parcel for somebody that you liked.
@sound snap
* Salla does it. It takes her about as long as it takes to say so. And over on the other side something warm lets out its breath, and a thread comes down.
=== c8.knot2
* It is in the ash, right in the middle of the warm place. It is too hot to touch for long. You do it between you, one pull each, and you blow on your fingers, and you pass it on.
@sound snap
@shake 1
* It goes. All down the front of the waistcoat, one after another, the buttons come undone.
@count unpicked
=== c8.tansydoor
* You know this step. You have stood on it, with no house behind it. There is a house behind it now. There is a light in the window. It has got a red stitch round the frame.
* Salla has come. She has come all the way across the chest, and she has stopped about twenty steps away.
salla: It is a lot easier when there is nobody IN.
? She has gone the colour of a sail.
- I will do it with you.
  * You go up the path together. She has got hold of your sleeve. She does not know that she has.
- You have had a good deal of practice.
  salla: I have had nine years of it, in front of every mirror in every port. And now it has all gone. All I can think of is that I ought to have brought a FISH.
* She knocks.
@wait 1
* It is not a quiet sound, this time. It goes right through the house, and you hear a cup jump on a hook.
* The door is on the latch. It swings open. And just inside it there is a Flat, very tall, with her sleeves rolled up. She has got a pen in one hand. She has just put the lid back on it.
* Salla does not ask you. She only looks. And you put out your hand.
@sound unfold
@wait 1
@set tansyup
tansy8: ...and if she thinks that she can come back here after...
* She stops. She has seen who it is.
@wait 2
tansy8: You have got THIN.
salla: Tansy. I sold them the...
tansy8: I know what you did. I have known since you sent me that HAT.
salla: I asked how much. I should have asked what for. I wanted you to hear it from...
tansy8: I was going to be so angry. I had it all ready. I have been saying it to the saucepans. I had got a bit about our mother.
* She is standing on the step. She is on her toes. She does not need to be.
@wait 1
tansy8: And then I thought, she will be hungry.
salla: You can hit me. I do not mind. I said that I would just like to be standing there.
* Tansy does hit her. She hits her on the arm, quite hard, with a tea towel. And then she gets hold of her round the neck, and neither of them lets go. It looks as if somebody is going to have to cut them apart, and nobody is going to.
@wait 2
salla: ...The kettle is on the left.
tansy8: Well, where ELSE would it be?
? It is a very interesting sea. You all look at it for some time.
- Limpet made you a boat.
  tansy8: Did she do the corners with her teeth? ...Good girl.
- We ought to go on.
  tansy8: You ought to have some TEA. Sit down. No, not there. That is the cat's.
salla: I am going up there with them. And then I am coming back. I am telling you beforehand. I have not done that before.
tansy8: I will believe it when I see it. ...I will put out two cups.
=== c8.tansy2
tansy8: I have unpicked the curtains, and I have done the step. Whoever he is, he does a very nice hem. I shall tell him so. I have got one or two other things to tell him as well.
=== c8.picture3
@title The Face
* It is a street. It is Lamp Street. There is the baker, and there is the school. There is the little square with the pump. And every lamp is lit.
* You have seen it go past the window of the world, on the end of a thread. It was so small then. You had forgotten that there were curtains.
snips: Those two round places. With all the lights. They are the eyes.
* You look up, and the houses go on, up over the cheek, as though the whole of the town were leaning over, to see who it was.
=== c8.label3
* "ONE FACE. I looked for a very long time. And then I saw this, from the top of a hill, with all its lights on, and I thought, yes. It is how it felt to come in. E. S."
=== c8.parasol
parasol8: Are we still a city? I was about to cross the road. I was a picture, and now I am not. A very polite hand woke me. I have got one foot down, and I do not care to put down the other until somebody has told me what on.
=== c8.ratty
ratty8: I can see the other half of the town from my attic. I could, I mean. I had a friend over there. We used to hold up a candle. I still do. It is quite silly. ...Is it?
=== c8.clover
clover8: There was a red thread round my door. I thought that it was for a parade. I gave it a bow.
=== c8.knotc
@set un.c1
* It is the biggest of the lamps, in the middle of the left eye. There is a thread round it. You let it go, and it swings, and the light goes round and round the square, and for a moment you would swear that the whole face had blinked.
@sound snap
@if un.c1 un.c2
@set un.c
* And between the eyes, at the foot of the long stair, something falls down in coils.
@end
=== c8.knotd
@set un.c2
* This is the right eye. Somebody has hung a small tin star on this lamp. It is not one of the lamps of Lilyhold. He must have thought that there ought to be a twinkle.
@sound snap
@if un.c1 un.c2
@set un.c
* And between the eyes, at the foot of the long stair, something falls down in coils.
@end
=== c8.knot3
* You have come right up the bridge of the nose. And this is the last one. This is the one that holds the face on.
* You can hear him from here. Snip. And a long wait. And a sniff.
@sound snap
* It does not make much noise. The thread comes out, a yard, and another yard. And at the other end of it, up there, just over the edge, somebody has felt it.
@wait 1
* The sniff has stopped.
@count unpicked
=== c8.smileshut
* It is sewn shut, all the way across. You can hear somebody, on the other side, counting stitches.
=== c8.smileline
* It is one thin red line of stitches. It goes along, and then it turns up, at the end. There is a gap. It is about as wide as a needle.
=== c8.smile
@title The Last Stitch
@if q:greatpicture
@done greatpicture
@quest laststitch
@end
* It is very bright up here, and very quiet. There is some white. There is a great deal of it. It is cheek.
* And there he is.
=== c8.emp1
@if empready
* He has put out his hand, flat, over the last stitch. He looks as if he would rather be almost anywhere.
emp8: I had hoped that you had gone home. I did hope so. I am so sorry.
@battle empshear
@else
@cam empshear
* He has got his back to you. He is as tall as a steeple, and a little bent, and somebody has knitted him a scarf. You think that it was him. He is holding up a needle against the light, and with his other hand he is trying to put a thread through it. His hand is shaking. He misses. He tries again.
emp8: Would somebody be so very kind? I can not see the eye.
@wait 1
* He has not turned round. He is not talking to you. He has been saying it, you think, for a long time, to nobody.
* And then Brindle goes across. She goes right up to him. She takes the needle out of his hand, and she licks the thread, and she puts it through. And she gives it back.
emp8: Thank you. That is so much... I have been at it since...
* And he looks down.
emp8: Oh.
? He is looking at you. He has got two small round rivets for eyes, and they are red at the edges.
- Good morning.
  emp8: Is it? ...Good morning.
  * He says it as you might say something in a foreign language, that you had learned from a book, and had never thought that you would need.
- We have come to get you.
  emp8: To get me what?
snips: It is me. Hello. I am S. I mean, you are S. I am the other one.
* He bends down. It takes some time. Something creaks.
emp8: You are smaller than your handwriting.
snips: You have got a cold.
emp8: I have had it since the Flood. ...I have your star on my wall. I did not put it right.
snips: I KNOW you did not.
emp8: You can not stay, you know. Any of you. I am so sorry. There is only the one stitch to do, and then they will wake up. They are going to be very cross with me. I should not like you to have to hear it. They have a way of taking off their spectacles.
salla: That is my BEACH.
emp8: It is the breath. Yes. I am... was it yours? I did wonder whose it was. It was so well looked after.
? He means it. He is holding on to the needle as if it were a railing.
- They are not going to wake up.
  emp8: They are. I have been so careful. I have got the nose.
- It is beautiful. You have to give it back.
  emp8: I will. I will, all of it. As soon as they have seen it. I will put it all back, and they will help me. They always helped me.
emp8: I was in the middle of telling them something. I looked round, and they were not there. Nobody had said anything. When people go out, they say "back in a minute." Do they not?
@wait 1
emp8: I thought that it was a game. I counted to a hundred. I have gone on counting.
@wait 1
* You have taken a step. He has seen it. And very quickly, as you would with something on a stove, he has put his hand down flat, over the last stitch.
emp8: No. Do not. I do not want to fight anybody. I have not ever WANTED to. If everybody would only...
* He looks for the word. He has not got it. You can see him look.
emp8: If everybody would only STAY there.
@set empready
@cam me
@battle empshear
@end
=== c8.emp2
@heal
* He sits down. It is like a gate coming off. He sits on the edge of the cheek, with his knees up by his ears, and he sneezes.
emp8after: You are all extremely good at that.
? He does not look like an Emperor. He looks like somebody at a bus stop.
- Are you hurt?
  emp8after: I do not think so. I have not ever been asked. How does one tell?
- It is over.
  emp8after: Yes. Yes, I expect that it is.
snips: You have got your hand behind your back.
@wait 1
* He has. He has had it there the whole time. He is very, very good with his hands.
* Snip.
emp8after: I am so sorry. It was only ONE.
@cam smileline8
@shake 1
@sound roar
@picture eyes8
* All over Lamp Street, the lamps go up. They go on going up. There are two round squares, and they are full of light. And the cheek that you are standing on draws in, very slowly, to a smile.
* It is perfect. It is the best smile that there has ever been.
@wait 2
emp8after: Hello?
* He has stood up. He has taken off his crown. He is holding it in front of him, by the edge, like a hat.
emp8after: It is me. I have kept your hat.
@wait 2
* It looks at him. It goes on smiling. It is the same smile. It has not moved at all.
emp8after: Say something cross.
@wait 2
* And the mouth opens, and there is nobody in it. And it says something, not with a voice. It says it with every red thread that he has ever tied, all of them at once.
@picture none
@shake 2
greatvoice8: STAY.
* They go tight. There is one round your foot. There is one round everybody's foot. Out there in the white a hundred small lamps swing round on the bridge. And there is one round him. It is the oldest of them all. It has been there so long that it has worn a groove.
emp8after: That is not... they would not say that. They never said that.
snips: That is not THEM! It is only what YOU said! You have been saying it for a thousand years, and it is the only thing that it has ever HEARD!
@set picwakes
@battle greatpic
=== c8.picagain
* It is sitting up. It has got a wood for a hand, and it is holding on to everything that it can reach. It is smiling.
* You can just see him, in among the threads. His eyes are shut. Snips is half way up.
snips: AGAIN! Come ON! It nearly let GO that time!
@battle greatpic
=== c8.pic2
@heal
@cam emp8after
* There is one thread left. It is the last of the red, and it goes round him.
* He tied it himself. You can see that now. It was the first one that he ever did. He had wanted to see if it would hold.
* Snips has got there. They are hanging on to it with one leg. They have never cut anything that mattered. They look down at you, and they look at their own two round tips.
? They are waiting for you.
- Go on, Snips.
  snips: What if I am not sharp enough?
  cobble: You are not sharp at all. That is why it has to be you.
- You know where to stop.
  snips: I do. I DO know. Nub told me.
@wait 1
* Snip.
@sound snap
@shake 2
* The Great Picture lies down. It does it gently, as you lie down when you have been up with somebody all night, and they have gone to sleep. The lamps go down, one after another, until they are only lamps. The sea rolls over. And there is a wind.
@wait 2
* It is a real one. It comes off the marsh, and it smells of mud, and it goes straight through his scarf.
* He has caught Snips. He did not think about it. He only put out his hand.
emp8after: There was nobody in it.
snips: No.
emp8after: I got everything right.
@cam me
@done laststitch
@quest myturn
=== c8.turnwait
emp8after: I am only sitting. I hope that that is all right.
=== c8.turn1
* He has got the end of the thread in his hand. It is not tied to anything. He does not seem to know what you do with a thing like that.
emp8after: You can all go home. I will put it back. I think that I can remember where it all goes. And then I shall stop here. I do not mind. I was here before.
? You sit down next to him. After a bit, everybody does.
- We have got a message for you.
  emp8after: For me? It will be about the trains.
- You do not have to stop here.
  emp8after: It is very kind of you. But you have all got somebody. I have seen. They came with SAUCEPANS.
* Cobble has walked round to the front. It has to look a very long way up.
cobble: It is your friend Stone. And he says, it is my turn.
@wait 2
* He does not move at all.
emp8after: What did you say?
cobble: It is your friend Stone, and he says, it is...
emp8after: He went away. He did not like it that I always want to go first.
cobble: He did not go anywhere. He was a hill. Somebody wrapped him up, and they told him that it was a game, and you have to hold still, and the one who moves has lost. So he held still. He was ever so good at it. He did it for a thousand years.
emp8after: The hill. That hill. I said good morning to it.
cobble: He heard you.
emp8after: He HEARD?
cobble: He was not allowed to say anything. He thought, that sounds just like... and he thought, no moving, I am winning. He has been so sorry about it. He says that he is sorry that he is late.
@wait 1
emp8after: And... there was another one. Who went flat.
? You look at each other.
- We are all sitting on Paper.
  pip: And it is all of US, as well. That is what we are made of! I am Paper! I am ORANGE Paper! Hello!
- Paper says: tell Scissors to shout.
  emp8after: I thought that it would be rude. I thought that if they wanted me, they would...
  pip: They were under your FEET! They were under your feet the whole TIME!
* He looks at Pip. He looks at his own two hands. They are very bright, and very sharp. You can see him begin to work it out. You would give a good deal to be able to stop him.
emp8after: I was looking for them. I looked everywhere. And everywhere that I looked, I...
@wait 1
emp8after: I cut them. I cut them ALL. It was them.
* He has put his hands over his face. It is not easy, with hands like that.
@wait 2
* It is so sad that nobody knows where to look. Salla has got something in her eye, and there is no sea. Nobody knows what to do with their hands.
cobble: He does not like it when it is sad. There was a thing that he used to do.
* It is looking at the piece of sea, over there. And then it is looking at you.
cobble: I will need somebody who is wet.
@next myturn
=== c8.turn2
@if q:myturn=1
* It has rolled off the chest, and up on to the cheek. It is about as big as a duck pond, and it goes in, and out. There is some weed in it.
? It looks extremely cold.
- Walk in.
  * You walk in. It comes up to your belt. It comes up to your brooch. It comes up to your chin, and you go on walking.
- Run in, before you can think about it.
  * You run. There is a moment when you would very much like to have thought about it.
@sound splash
@shake 0.5
* You stay under for as long as you can. And you come up with a starfish on your shoulder, and you walk back out of it, with your boots going squelch, squelch, squelch.
@set wet8
@else
* It is a piece of sea. It goes in, and it goes out. It is waiting to go home.
@end
=== c8.turnwet
* His hands are still over his face. Cobble is looking at you, and then at the water, and then at you.
=== c8.turn3
@face emp8after s
* You stand in front of him. There is a puddle, and it is getting bigger.
cobble: Stone, and Paper, and Scissors, they go out for a walk. And they come to a pond.
* One finger has moved.
cobble: And there is one lily pad on it. And Stone says: "I shall go first. Because I am the strongest." And he steps on it, and...
pip: SPLOOSH!
emp8after: ...I know this one.
cobble: And Paper says: "I shall go next. Because I am the lightest." And it is lovely, for a bit. And then...
brindle: Slup.
cobble: So there is only Scissors. And he stands there, on the edge. And he looks at the pond, and he looks at the pad, and he thinks. Because he is the clever one.
* He is looking between his fingers. He is looking at the puddle. He is looking at your boots. He is looking all the way up, at the weed, and the starfish.
cobble: And he thinks, and he thinks. And then he says...
@wait 2
? Everybody is holding their breath. Something drips off the end of your nose.
- "And that is why I am wet."
  @wait 1
- (You let it drip once more.) "And THAT is why I am wet."
  @wait 1
* There is a noise.
* You do not know what it is, to begin with. It is like a gate that nobody has opened for a thousand years. It goes: eek.
@wait 1
* It goes: eek, eek.
emp8after: Eek! Eek, eek, EEK! He... and he had thought so HARD about it!
* He is laughing. He has to hold on to the nose. His whole neck is going up and down. There are tears running down both of his blades, and he is trying to say something, and every time that he gets near to it he looks at the starfish.
emp8after: It was ME! I did it! I fell in on PURPOSE!
cobble: I know. I was under your foot.
emp8after: It had got dark early. Stone had broken a cup, and Paper was sitting there with nothing to say. And I thought, if I... and I came in, all over weed, and they LOOKED at me...
@wait 1
emp8after: They laughed so much that they got ink on their nose.
* It is going quiet again. But it is a different sort of quiet. It has got some air in it.
emp8after: I did not like it when it was sad. And then there was nobody there to fall in for.
pip: You could fall in for US.
* He wipes his eyes. He does it with the scarf, with very great care, so as not to cut it.
emp8after: I can not mend it. I would. I would begin this minute. But I have only got red. You can not mend with red. It is for stitches that are not meant to stay. That is why I had to keep on telling it to.
snips: How much is there?
emp8after: There is no end to it.
snips: Have you LOOKED?
@wait 1
emp8after: I... no. I have never liked to. You see, if there is an end, then it is... then that is all that there is.
snips: I will look. You can hold my ribbon.
@next myturn
=== c8.turnreel
emp8after: Is there one? Do not tell me. ...Is there?
=== c8.turn4
@if q:myturn=3
* It is as big as a barrel, and the wood has gone dark with being held. You take hold of the end. And everybody takes hold of you. And you pull.
* It comes, and it comes. Pip runs round and round. It lies in heaps. It is over your boots, and then it is over your knees. It is red, and red, and red.
@picture reel8
* And then Snips holds up their hands, and looks at them.
snips: It comes OFF.
* It does. It has come off on all of you. You are red up to the elbows. And the thread that is coming off the reel is not so red as it was. It is a sort of orange. It is a sort of...
brindle: It is DYE. It is only dye, dear. It has been gold all the way through. He has held it so tight that it never had the chance to run.
@wait 1
* It comes off in the light, yard after yard, and it is like pulling in the morning.
* And it goes slower. And you can see wood. And it stops.
@picture none
* There is an end.
* It is tied on with one small bow. And under the bow there is a piece of paper, folded four times. It has gone yellow along the edges. It has been there since before the reel was full.
@wait 1
snips: It has got an S on it.
@set reelend
@else
* A reel. It is quite empty, and the wood is a lighter colour there, where nobody had ever seen it.
@end
=== c8.turn5
@if asked8
emp8after: Again? You do not mind? I shall try to think of something else. I never can.
@else
* Snips holds it out to him. He looks at it. He looks at his hands, and then he looks at you.
emp8after: I would only cut it.
* So you unfold it. It wants to be unfolded. It opens as if it had been waiting to. The writing is quick, and small, and it runs uphill.
@wait 1
note8: "S. This is for mending. You will need it. It does not matter if it shows."
note8: "I have put all of me into it. There was nobody left over, to come and say so. I am sorry. You were in the middle of telling me something. I did hear it. It was very funny."
note8: "I did not go away. Look at anybody."
note8: "Go and play with the others. It is your turn."
@give mendnote
@wait 2
emp8after: It was in my HAND. I have had it in my hand the whole time.
@wait 1
* And he looks up.
* He looks at Pip. She is red to the elbows, and she has got ink on her nose. She has always got ink on her nose.
pip: Has anybody seen my goggles?
* They are on her head.
@wait 1
* He looks at Brindle. She is folding up the scarf for him. She is not thinking about it. She is humming. It is four notes. And then there is a fifth.
* He looks at Salla, and she looks at him, with one eyebrow up. "Will you be all right?" he says. It is the first thing that he has ever asked her. And she says:
salla: We shall see.
@wait 1
* And there is a light in every one of them. It goes along the folds. It always has. You have walked by it, in the dark, for the whole of the way here. It is in Cobble. It is in the grass. It is in the back of your own hand.
* And Snips has started to laugh again, about the starfish, and can not stop. And without looking, because it was the nearest thing, Snips has put a hand on his knee.
@wait 2
emp8after: ...Oh.
emp8after: THERE you are.
@wait 2
* It is some time before anybody says anything.
emp8after: "It is your turn." Is it? I do not... how does it go? I have forgotten what one does with one's hands.
cobble: One, two, three.
emp8after: Oh, no. No, I can not. I always do Scissors. I can not do anything else. And if there is nobody there to stop me, then I WIN. And look what happens.
@set asked8
@end
? Everybody is looking at you.
- Then we will have to stop you.
  cobble: It is Stone's turn. He said so.
- It is only a game.
  emp8after: It was always only a game. That is what was so good about it. ...Did he say whose turn it was?
@rps emp8after S
@if rps.win
@sound unfold
@shake 1
emp8after: I LOST!
* He is staring at your fist. He is staring at his own two fingers.
emp8after: I lost! You BEAT me! I had it, and I was going to win, and you STOPPED me! Nobody has let me lose for a thousand YEARS!
* He has got up. He is so tall, when he stands up straight. You do not think that he has, for a very long time.
emp8after: One never knows what to DO, if one has won. One only has to stand there. But if you LOSE, then you can say...
* He thinks. You can see him go back for it, a long, long way. And he has got it.
emp8after: "Have another go?"
@wait 1
* And then he looks down, over the edge. There is a wood down there, and a sea, and half of a street. There is somebody on a swing, who is late for her supper.
emp8after: But I think that I had better do some sewing first. Where shall I start?
@give mendneedle
@fade white
@done myturn
@warp margin 30 12 s
@fade in
@end ch8
@quest goldthread
@else
@if rps.draw
emp8after: The same! We have both done the same! Nobody has won! Is that not NICE? ...But it does not get us anywhere, does it? It never did. Have another go?
@else
emp8after: Snip. Oh dear. I have won. I am so sorry. I did say. It is what always happens, if nobody is being Stone.
@end
cobble: He said that it is HIS turn.
@end
=== c8.empsew1
empsew: They are all looking at me. I have counted them. There are thirty-one. What does one say?
? He has got a whole street over his shoulder, like a towel.
- "Good evening."
  empsew: Good evening. Good evening. Yes. I can do that. It is the next bit.
- You need not say anything. Sew.
  empsew: I CAN sew.
=== c8.snipssew1
snipssew: I am in charge of the knots. He says that he always does them too tight.
=== c8.seam1
@cam empsew
* The whole of Reedwick has come out. They are standing on the one side of the white, and he is standing on the other. He has got the marsh on his back, and a blue house under one arm.
* Nobody says anything. Two red boots are standing at the edge, with the toes pointing home. He has seen them. He has moved his own feet back a little, so as not to knock them over.
empsew: I have come to... I took this. It was not mine. I have brought it back.
@bring marlsew 38 24 e marl
* Marl has come through to the front. He has got his hammer. He has had it in his hand for the whole of the way here, and for some time before that.
@wait 2
* He looks at the hammer. And he puts it through his belt. And he takes hold of the edge of the street, with both hands, and he pulls it straight.
marlsew: Left a bit.
@wait 1
empsew: Like this?
marlsew: That is it. I have got it. Sew.
* He sews. It goes in, and it comes out, and the thread is gold. And from somewhere there are four notes. Nobody is singing them. You only find that you know them.
@tune sew8a 2413
@if tune.sew8a.win
* And everybody has pulled at the same moment. It lies down as flat as a tablecloth.
@else
* It goes a bit crooked there. He looks at it. He leaves it. It is rather a nice place for a path to go round.
@end
@sound unfold
@shake 1
@fade white
@picture seam8
* You can see where it was. You will always be able to. It runs right through the village, from the one side to the other, and it shines.
@wait 1
@picture none
@set sewn.marsh
@count seams8
@away marlsew
@warp reedwick 42 23 e
@fade in
@bring teaselrun 47 22 w teasel
@bring marlsew 43 24 e marl
teaselrun: I am BACK! I went really HIGH!
marlsew: ...So I see.
* He has gone down on one knee. He says that it is to look at the boots. There is something the matter with the boots, and it takes him a while, and nobody can see his face.
marlsew: These are yours. They are too big.
teaselrun: They are RED! They are RED ones! They are the best boots in the whole... I will grow! I am growing NOW!
marlsew: Your supper is on the table.
teaselrun: Five more minutes!
@wait 2
marlsew: All right.
@away teaselrun
@away marlsew
=== c8.empsew2
empsew: I know this place. I used to have it in a book. I read it at night. All the things that people had said. I used to do the voices.
=== c8.snipssew2
snipssew: He told the tree sorry. He did it twice. It did not say anything, but one of its branches went down a bit, like when you move up on a bench.
=== c8.seam2
@cam empsew
* He has brought the top of the wood. He has carried it all the way without letting one leaf drag. He holds it up against the sky, and it fits.
empsew: I do not like to. It is going to hear me. It remembers everything that anybody has ever said in it, and I said "a little to the left."
brindle: Then you had better give it something else to remember, dear.
* He threads the needle. He only has to try twice.
@tune sew8b 2413
@sound unfold
@shake 1
@fade white
@set sewn.wood
@count seams8
@warp heart 14 11 n
@fade in
@bring empw 17 10 s scissors8
* It takes. The gold goes along under the leaves, from trunk to trunk, like the path of a snail. And the wind comes into the top of the trees for the first time in nine years, and the wood wakes up, and it begins to say everything.
* It is all at once, at first. It is Linden, and it is Fig, and it is a boy who has lost a shoe. It goes back, and back. It is people that nobody knows. It is very old. It has got a bear in it.
* And then it is one voice. It is quick, and light, and it sounds as if it had ink on its nose.
woodvoice8: S.! S., come and LOOK at this!
@wait 3
* He has put out his hand, and got hold of a tree.
woodvoice8: It has got LEAVES on! Come and look! It was your idea!
@wait 2
empw: ...I am coming. I am just coming.
* It says it again. It will always say it again. It is in the wood now, for good, for anybody who wants to stop and listen.
* He does not cut it out. He does not even take out the book, to write it down. He only stands there, until it gets dark, and somebody comes and puts a lantern next to him.
@away empw
=== c8.empsew3
empsew: There are a great many people. They are not saying anything. I think that it would be better if they threw something.
=== c8.snipssew3
snipssew: One of them asked me if I was with him. I said yes. She looked at me for ages. She said, "Well, somebody ought to be."
=== c8.seam3
@cam empsew
* It is half of a city. He has put it down, at the edge of the other half. He has smoothed out the creases in Lamp Street. And all of Lilyhold is there, behind a rope, and it is so quiet that you can hear the flags.
empsew: I am...
* He has got a card. He has written it out. He looks at it. He puts it away.
empsew: I am sorry. I thought that it was beautiful, and I wanted it. I did not think that anybody was IN it. I did not ask. I do not know how one makes that right. I can only put it back.
@wait 1
* Somebody throws a bun. It hits him on the ear. He picks it up, and he dusts it off, and he looks round for somebody to give it back to.
@bring ladyline 37 35 e parasol
ladyline: I do not forgive you. My sister was in Lamp Street. I should like that to be understood.
empsew: Yes.
ladyline: I may not ever.
empsew: No. I see that. Yes.
@wait 1
ladyline: Good. Then give me that end. You are holding it all wrong.
* She has given you her parasol, and she has taken hold of the baker's shop. And then the rope is down. There are forty of them, along the edge, and then there are four hundred, all pulling, and every one of them is telling him that he is doing it wrong.
@tune sew8c 2413
@sound unfold
@shake 1
@fade white
@away ladyline
@set sewn.city
@count seams8
@warp lilyhalf 39 31 e
@fade in
* A gold line goes up the middle of the street. And on the other side of it there are people. They are sitting at long tables. They have got their napkins on.
@bring ladler 41 30 e ladle
ladler: Mind! It is HOT!
* She has gone by you, like a ship. She has got the tray. It is forty nights late.
@wait 1
* And then, just as she has got to the door, she stops. She comes all the way back. She puts something into his hand.
ladler: It is only the end one. It has caught a bit, on the corner. I suppose that you do not know what you DO with a pie?
empsew: I... does one cut it?
ladler: You BITE it, you great daft thing.
@away ladler
=== c8.empsew4
empsew: There is a very tall one. She has looked at my hems. She says that they are good hems. And then she told me several other things. I have written them down.
=== c8.snipssew4
snipssew: I can SWIM now, you know. I said that I would hold the other end, if he had to go in. He said that he would be much obliged, and could we both not.
=== c8.seam4
@cam empsew
* He is up to his knees. He has got the whole of the breathing sea bundled up in his arms, and he is trying to keep it out of the wind. He has asked everybody if they would mind going back a bit. It is going to splash.
@bring tansyn 101 60 s tansy
tansyn: Not like that. You will have it on upside down. Which side is the kettle?
empsew: The left. It is on the left. I have got that written down.
@wait 1
empsew: It was on a door. "The kettle is on the left." I thought that it was how one did it. I thought that it was about PEOPLE. There is a warm thing, and it goes on the left.
* Tansy has stopped, with her mouth open. It does not often happen.
tansyn: ...Well. It is, I suppose.
tansyn: Who has been looking after you?
empsew: I had a Baron.
tansyn: Hm.
@tune sew8d 2413
@sound splash
@shake 1
@fade white
@away tansyn
@set sewn.sea
@count seams8
@warp coast 102 62 s
@fade in
* The tide comes in. It comes in all the way, right up to the boats, and it stops there, and it waits, and it goes out. It is breathing for itself. There is a gold line under the water, and the little fish are going along it, one behind the other.
* And there are nine doors, and all nine of them are open. There is somebody small, on the end of the quay, waving with both of her arms.
=== c8.empsew5
empsew: This one is not very big. I have got it in a mitten. I have been carrying it on the inside, and do you know, my cold has gone.
=== c8.snipssew5
snipssew: Careful! It bites! It only bites if you think that you are having it. If you think that it is having YOU, it is lovely.
=== c8.seam5
@cam empsew
* It is the first fire. It is the one that they made because it had got dark. He has carried it from the other end of the world in a knitted mitten. He kneels down. He blows on it.
empsew: I wanted to know how you make somebody warm. I thought that it was something that you put IN.
? The coal goes pink. It goes red. There are three worn places in the ash, all round it.
- It is where you sit.
  empsew: It is who is on the other SIDE.
- It is the three of you.
  empsew: We used to burn the toast. Every time. Stone likes it burnt.
@tune sew8e 2413
@sound fire
@shake 0.6
@fade white
@unset coalgone
@set sewn.fire
@count seams8
@warp hearth2 18 21 n
@fade in
* He has not moved back. He is sitting there, with his hands out. You sit down as well. You can not see very much of him, with the light behind, only that he has got somebody on the other side of the fire, and that he keeps on looking up, to see if you are still there.
@wait 1
* You are.
=== c8.teaselhome
@if d:lilyday
teaselhome: I fell off the swing into the POND. It was the best one yet!
@else
teaselhome: Did you see? There is a gold line, and it goes right under my swing. If you go high enough, you can be on both sides at ONCE.
@end
=== c8.marlhome
marlhome: She wears them to bed. I have put a hinge on the gate. It was only ever a bit of string. I thought, well. People are going to want to come and go.
=== c8.swinghome
* It is going backwards and forwards, all by itself. Somebody has only this moment jumped off.
=== c8.lindenhome
linden8: I have been deaf in the top ear since the day that they cut it. And this morning I heard my own mother telling me to come down out of the big oak. I am eighty-one. I came DOWN, Sir Knight. I was half way before I thought about it.
=== c8.dothome
dot8: I said "Dot was here" to it, and it said it BACK, and then it said "Dot was here" from when I was THREE. I could not say my own name. I said DOTH.
=== c8.ladlehome
ladlecity: They had kept my chair. There is a cushion on it. I said, "How did you know that I would be coming?" And they said, "It was ten past six."
=== c8.parasolhome
parasolcity: I still do not forgive him. He came on Tuesday, to see how it was holding. I gave him a piece of my mind, and then I gave him a cup of tea. He has asked if he can come again. I said that I would think about it. ...It is going to be Tuesday.
=== c8.tansyhome
tansyhome: There is a mark on my doorpost now, twenty feet up. It says S. I said, you are not in the family. He said, no, he knew that, he only wanted to see how tall he was. I let him. He has done it very neatly.
=== c8.limpethome
limpethome: Mum says that the coat is the EXACT size! She says that she knew!
=== c8.sallahome
salla: I have told her when I am going, and I have told her when I am coming back. I wrote it on the wall. She says that it is a start. She has put out two cups, every night, for nine years. I never KNEW. ...I have got to go and look at that sea.
=== c8.cinderhome
simmer8: It rains on a Tuesday, and it is warm the rest of the week. I do not ask for more. I did use to. Look at it! It has got our kettle on. It was him who put it on. He had his sleeves rolled up.
=== c8.sparkhome
spark8: He asked me what my name was, and I said, it is Spark, and he said that that was very well cut. I think that it was a nice thing to say? He went red. He went ALL the way up.
=== c8.queen9
@face queen8 s
queen8: Tell me. All of it. I have been getting it from Tock, a bit at a time, and he leaves out the faces.
* You tell her. It takes the whole of a pot of tea. At the part with the bun she puts her hands over her eyes, and looks between her fingers.
queen8: And they pulled on the other side? The one with the parasol did?
? She has shut the book on her finger.
- She says that she has not forgiven him.
  queen8: No. She need not. I am going to tell her so. I think that you can be very cross with somebody, and hold the other end.
- He said that he was sorry.
  queen8: Out LOUD? He did not write it down? Oh, WELL done.
@wait 1
queen8: He came on Thursday. He did come! He was nine hours early, and he had walked round and round the tent so as not to bother anybody. And Sir Croakley was standing outside, and he said, "Good morning, sir, is there something?" And he said, "I do not wish to be any trouble." And Sir Croakley gave him half of his sandwich.
queen8: We have got to page sixty-one. He does all the voices.
* She looks out over the Margin. There is not much white left. There is a line of gold, a long way off, and another one behind it.
queen8: It was going to be Lily Day, do you remember? At your pond. And then there was the bell. Somebody has kept the lanterns. All the whole winter, in a box, with a label on. It said, "FOR AFTER."
queen8: Go home, {me}. I will bring everybody. I have made a list, and it is ALL of them.
@done goldthread
@quest lilyday
=== c8.queengold
queen8: I am learning to sew. I have sewn this to my own skirt. He says that everybody does, the first time. He says that he once sewed himself to a WHALE.
=== c8.word0
empbox: I hope that you do not mind. I did not like to go in by myself. They have given me a desk.
* He is sitting in the front row, with his knees round his ears. The desk is on his lap.
empbox: There is a word. I have needed it a great many times, and every time I came to it I had to go round. I have tried it with a Z. I do not think that it has got a Z.
? He is turning a pencil over and over.
- We will ask Mr. Buckram.
  empbox: Will you do it? If I put up my hand, it goes through the ceiling.
- It is nothing to be ashamed of.
  empbox: I am a thousand years old, and I have signed ten thousand orders, and not one of them ever had that word in it. I think that it IS, a little.
@quest thatword
@next thatword
=== c8.word1
empbox: Would you ask him? I will sit here. I will be very good.
=== c8.wordwait
empbox: I have sharpened all of the pencils. I hope that that was right. They are rather short now.
=== c8.word2
@face buckram s
buckram: That word? Dear me. I have been teaching for thirty years in this city, and nobody has ever asked me for that one. We had it taken out of the book.
* He goes to the cupboard. It is right at the back. He blows the dust off it.
buckram: P. L. E. A...
empbox: There is an A in it? WHY is there an A in it? Nobody SAYS it!
buckram: It is there to keep the E company.
@wait 1
* He thinks about that for a very long time. Then he writes it down. He puts his tongue out at one corner. He crosses it out, and he does it again, and the A is a bit too big, and it leans on the E.
nub: That is how I do mine!
buckram: It is spelt right. That is all that I can teach you, sir. The other half is that you have to say it to somebody, and then you have to WAIT. And they might say no.
empbox: They might say NO?
buckram: That is what it is for.
@next thatword
=== c8.word3
* He has gone to the door. There is a yard, and there are three small pairs of scissors in it, and somebody's cousin, and a dog. They have got a ball.
empbox: Would you stand next to me? You do not need to do anything. You are very good at it.
* You stand next to him. He takes a breath. You can hear something creak.
empbox: I. Hm. I was wondering. It is quite all right if you would rather not.
@wait 1
empbox: Please may I play?
@wait 2
* They look at him. They look all the way up. They put their heads together. It goes on for a dreadful long time. He has shut his eyes. And he does not say anything else. He only waits.
tippet: You can be in goal.
@wait 1
empbox: In GOAL?
blunt: You ARE the goal. You just have to stand with your legs apart.
* He stands with his legs apart. He is the best goal that there has ever been. He lets in fourteen, and he cheers for every one of them, and at the end of it they ask him if he is going to be there tomorrow.
@done thatword
=== c8.wordafter
empbox: I have used it eleven times today. Nine of them said yes. One said no! And I said, "Oh, very well," and NOTHING HAPPENED. We had a biscuit.
=== c8.spring1
@cam springgame
* They are all three there, round the water, and there is a hat on the peg.
paper8: We thought that you would come. We have kept you a place. It is a bit damp.
empday: We do not let anybody win. I should like to say so now. I have been let win. It is horrid.
stoneday: I am going to do Rock. I am only telling you. I think that it is fairer.
@cam me
@battle springgame
=== c8.spring2
@heal
* You are all lying on your backs in the grass. Nobody has got any breath left. Somebody is going "eek, eek, eek," and can not stop.
empday: You BEAT us! All three! How did you know that I was going to do Scissors?
stoneday: You always do Scissors.
empday: I was going to do something ELSE! I had it all ready!
* Paper has got a lily. It is white, and it is a little bit crooked. It is for whoever wins, and you have to give it back in the spring, and play for it.
paper8: And then there will have to be another spring. Do you see? It is how we do it.
=== c8.day1
@title Lily Day
@song lilyday
* You can hear it before you can see it. There is a fiddle, and there are spoons, and there are a great many people who do not know the words.
* It is that sort of evening. The light is coming in low, over the marsh. There is a smell of soup, and wet grass, and lamp oil. All down the street there are lanterns. It is where they were going to be, on the day that the bell went. Somebody has put them all up again, and everybody has been very careful not to say so.
* You were asked to light three of them, once. They are still there. They have left you the matches.
@wait 1
=== c8.day2
@cam empday
empday: There you are! We have not started. We said that we would not start. Sit down. It is a bit wet. I hope that you do not mind.
* Stone is sitting on the bank. He takes up most of it. He has walked here. It took him four days, and he said good morning to everything on the way, and everything said it back.
stoneday: It is all so much LOWER than I had thought. And it has got flowers on. Nobody told me about the flowers.
* They are sitting one on each side of the water, and there is a place between them. They have left it. Neither of them has said anything about it. They are both looking at it, and then looking at something else.
empday: I shouted. I did shout. I went up to the top of the tower, and I shouted for an hour, and then I felt rather foolish.
@wait 1
* There is a wind, on the water. It is only a small one. It turns over all of the lily pads, one after another, and they are white underneath. And there is some paper in it. There is a label, and a bit of a map, and a napkin that was once a swan. It comes from everywhere. It comes out of people's pockets.
@sound unfold
@bring paperday 25 32 s paperface
@wait 1
* And it sits down.
paperday: I heard you. I was only coming from rather a lot of places.
@wait 2
* They do not say anything. They look at each other. It has been a thousand years. You would think that there would be something to say.
empday: You have got thinner.
paperday: You have got taller.
stoneday: It is my turn.
@wait 1
* And so they play. They only play. One, two, three. Nobody is keeping the score. Nobody can rule, if everybody can be beaten by somebody, and after a bit you stop trying to see who it is.
* There is a low peg, on a post, by the edge of the water. The Queen has hung an old straw hat on it. Nobody puts it on. But when Scissors has lost for the ninth time, and shouts, and falls over backwards, a breath of wind comes, and the hat turns round on its peg, just a little, like somebody looking up from a book.
@wait 1
@picture lilyday8
* It gets dark. They light the lanterns, and they put them on the lily boats, and they push them out. There is one for every one of the people who were cut. There are a great many. And there is nobody left to light them for, because they are all here, pushing. So they only light them because it looks so nice.
@wait 2
@picture none
stoneday: We ought to do the other thing. With the pad.
* Everybody goes quiet. They have all heard about it. Doze has come all the way from the Wold.
stoneday: I shall go first. Because I am the strongest.
@sound splash
@shake 2
* SPLOOSH.
paperday: I shall go next. Because I am the lightest.
* And it is lovely, for a bit. And then: slup.
@wait 1
* So there is only Scissors. And he stands there, on the edge. And he looks at the pond, and he looks at the pad, and he thinks. Because he is the clever one.
* And he thinks, and he thinks.
@wait 2
* He is looking at them, in the water, looking up. He is looking at all of the faces, with the lanterns on them. And you can see that he is not thinking at all. He is only so happy that he can not move.
? Somebody has to do something. You are the nearest.
- Give him a very small push.
  * You give him a very small push. And he gets hold of your sleeve.
- Hold out your hand.
  * You hold out your hand. And he takes it. And he has never been any good at standing on one leg.
@wait 1
@sound splash
@shake 1.5
* It is extremely cold. It goes right up your nose. There is a lily pad on your head, and somebody is holding on to your ears, and you come up, and everybody that you have ever met is standing on the bank, and they have all taken the same breath.
everyone8: AND THAT IS WHY YOU ARE WET!
@wait 2
* You do not go in until very late. Somebody has put a blanket round you. Sir Croakley is standing next to you. He is not standing in front of anything. He is only standing.
@bring colophonlie 30 36 w colophon*
* And the last of the dragons has come and laid her chin down on the grass, all along the bank, and she has shut her eyes.
colophonlie: Is it finished?
? Is it?
- Yes.
  colophonlie: Mm. Then this is my part.
- No.
  colophonlie: No. It never is. But this is my part.
colophonlie: It is the bit at the back. It says who made it. So. It was folded by the first of us, who is in all of it, and who had ink on their nose. It was held still by Stone. It was made out of Paper. And it was cut by Scissors, and it was mended by the same pair.
colophonlie: There was a knight in it, and the knight's name was {me}. There was one who threw things, and one who knew how things are folded, and one who was not sharp. There was one who came home, and there was one who held the door.
@wait 1
colophonlie: The joins are in gold, so that you can see them.
colophonlie: We hope that you liked it.
@wait 2
@fade white
@away colophonlie
@away paperday
@done lilyday
@heal
@fade in
@end end8
=== c8.dayafter
empday: I lost eleven times today! Stone only lost ten! I am WINNING at it!
=== c8.stoneday
stoneday: Good evening. I walked. I did it with my own feet. I had forgotten that there were two of them.
=== c8.stoneafter
stoneday: They have given me a chair. It was a very nice chair. ...I am sitting on the grass.
=== c8.paperday
paper8: Hello. We have met. I have been under you for a good while now. You walk very nicely. You hardly ever stamp.
=== c8.snipsday
snipsday: Somebody asked me if I was going to be sharp when I grow up. I said that I had thought about it. I said, no. I said that I know where to stop.
=== c8.queenday
queenday: There are no crowns today. I have put mine on the duck. It is a real duck. It is not one of yours. ...I think.
=== c8.croakday
@if d:lilyday
croakday: I am off duty. I have been trying to work out how it is done. I believe that one leans on something.
@else
croakday: I asked you to light three lanterns. I do not believe that I ever said well done. ...Well done.
@end
=== c8.sedgeday
sedgeday: Soup. Sit. I have made enough for five hundred, and there are six hundred, so I have put in another bucket of pond. Nobody has noticed. Do not tell the Baron.
=== c8.errataday
errataday: They have put me on the LIST. Look. It was always seven, and somebody has written it in, at the bottom, in gold. "And one on a Thursday."
=== c8.salladay
salla: Tansy is dancing. I did not know that she could. She can not. Look at her. ...I am stopping here till the Sunday. I have told everybody. I told the DOG.
=== c8.dayboat
* It is a paper boat, with a lantern in it. It has got somebody's name on it. They have drawn a small face next to the name. It is laughing.
=== c8.hatpeg
* It is an old straw hat, on a low peg. There is some ink on the brim. It turns round a little, as you look at it, and then it turns back, as if it had only wanted to see who it was.
`);
