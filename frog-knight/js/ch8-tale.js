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
front8: I have been to the bottom of the pond! It is wet ALL the way down! I asked!
@end
@if half.cart
front8: I have taken four dogs, and a hand, and something that I think was an idea for a goat! They all wanted to sit at the front!
@end
@if half.horse
front8: My back half went off after a butterfly, and I had to go too. We were gone all day. I have not got the least idea where we WENT!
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
`);
