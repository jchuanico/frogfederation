/* Frog Knight, chapter 6: every word of Paper Covers Rock. How a scene is written is explained in tale.js. */
'use strict';
globalThis.FK.addScenes(String.raw`
=== c6.northshut
* There is a path up out of the town, to the north. It is very steep, and very wet. Brindle looks at it, and looks away again, and says that she would rather see this rain finished first.

=== c6.wold
@chapter 6
@title Paper Covers Rock
@if n:eightybowls
@quest eightybowls
@end
* The rain stops where the red stops. In front of you it is all grey: grey stone, grey sky, and purple heather lying over the hills, like a blanket that somebody has thrown at a bed.
salla: No sand. No water. What do people FALL into, up here?
pip: Each other, I think. It is all slopes.
snips: There is a noise. Can you hear a noise? It is very low. I can feel it in my screw.
* Brindle has stopped. She is looking north, over the moor. There is a hill there. It is round, and pale, and very large, and if you half shut your eyes there are creases in it.
? You look at it with her.
- Is that it?
  brindle: That is it. I have not seen it from this side since I was nineteen. I had forgotten that it is so... I always remember it as bigger. It is a good deal bigger than I remember it as.
- We can go round another way first.
  brindle: There is no other way round it, dear. I have tried. I went as far as Lilymarsh.
brindle: The House is over there, to the west, under the slates. We shall be in time for supper. We do not talk about it at supper. We do not talk about it at all. You will see. Everybody is so kind that you hardly notice.

=== c6.hillshut
* It is a door. It is very tall, and it is made of folded paper, like everything else here, and it has been folded shut. There is no handle and there is no keyhole.
* It is open. Only a very little, down at the bottom. You could not get a finger in. But there is a small warm draught, and it goes in, and out.

=== c6.hillfront
@if d:crownsays
* You put your ear to the paper. In. Out. And under that, a long way under, something else, on iron wheels, that goes round and round and round.
@else
* You put your ear to the paper. It is warm. You had not expected it to be warm.
* In. ...Out.
@if with:brindle
brindle: It is only the wind, dear. It gets into the... no. I am not going to say that again. I have said it to sixty novices.
@end
@end

=== c6.hillseat
* There is a flat place in the paper, just big enough for one. It has been sat in so often that it shines. Whoever sits here faces the Hill, and not the view.
* There is a great deal of candle wax.

=== c6.house
@title The House of the Folded Lily
* It smells of soap, and bread, and eighty people's good wool stockings. All of the lamps are lit, and there are a great many of them, and every single one has been polished this morning.
basting: Visitors! Sisters! Visitors! And it is... is it? It IS! It is BRINDLE! Little Brindle, who went to shut up a chapel! That was in the SPRING!
tuck: You are thin. Is she not thin? We are not asking. We are only saying that you are thin.
crimp: Supper is at six. There are eighty of us, and five of you, and that is eighty-five, and I have only got two hands. If anybody would like to be useful, I would not say no.
pip: Nobody is asking us who we are.
brindle: No, dear. They will not. They will give you a bath, and a bed, and a second helping, and they will wonder about it in their own rooms, with the door shut.
@quest eightybowls 2

=== c6.bw1
crimp: Ah, hands! Good. Those are the bowls. They go round the table, one each, and the spoon goes on the right.
* They are old and brown and heavy. You carry them, ten at a time. Seventy. Eighty. Eighty-five. There is one left in the pile.
? One over.
- You have counted wrong. There is one left.
  crimp: No, no. That one goes on the back step. There is always one over. "One for the Hill." It is in the rule.
- Who is this one for?
  crimp: It goes on the back step, dear. It is in the rule: "And one for the Hill." I fill it every night, and every morning it is empty.
snips: So who EATS it?
crimp: I have always supposed that it was hedgehogs.
* She fills it to the brim, and she wipes the edge, and she picks out the best piece of carrot and puts it on the top. She sees you looking.
crimp: Well. I do not ASK. But I should not like them to think that we did not care.
@set bw.1
@count bowls

=== c6.bw2
gusset: Napkins. Eighty-five. In thirds, in half, and the corner under. You have folded before. I can tell by how you look at the edge.
? You fold.
- Fold them very neatly.
  * Thirds, half, corner. Thirds, half, corner. Your hands find out how it goes, and after that they do not need you.
  gusset: There. You see? That is the lovely thing about it. You can do nine hundred, and never once have to think.
- Fold one into a duck.
  * You put it in front of her. She looks at it for some time. She looks round, to see if anybody is there, and she moves the duck a little to the left, so that it can see out of the window.
  gusset: I have been folding for forty-four years. I never knew that it could be somebody.
pip: What is the biggest thing that you ever folded?
gusset: The south side. Every spring. Eleven yards, one piece, and you could not get a hair into the crease. I am not supposed to be proud of it. I am, rather.
@set bw.2
@count bowls

=== c6.bw3
* There is somebody very small on the hall floor, under a very large bucket of spoons.
tab: I am Tab I am seven I have been a novice for three weeks. Why have you got a sword?
? Why have you?
- I am a knight.
  tab: Why?
  * You think about it. It takes longer than you would like.
- In case of trouble.
  tab: Does it stop the trouble, or is it what the trouble is?
  brindle: I like this one.
tab: Nobody else says why. They all go a bit pink. Then they give me a biscuit. I have had forty-one biscuits. I do not even WANT to know some of them any more, I just want to see if it still works.
* You carry one end of the bucket, and Tab carries the other end, and asks why spoons are round.
tab: And why is there a hill?
* Brindle drops a spoon. It makes a much bigger noise than a spoon ought to.
brindle: ...That one was mine, I think, dear. When I was seven. That was my one.
tab: Did they tell you?
brindle: They gave me a biscuit.
@set bw.3
@count bowls

=== c6.eats0
* "Have you got a spoon?" she says. "Somebody find them a spoon. There are always more spoons."
=== c6.eats1
* She moves up, and then she moves up again, until there is a place for you that is twice as big as you are.
=== c6.eats2
* "We do not start until Mother says 'Sit'," she whispers. "It smells of carrots. That is the worst of it."
=== c6.eats3
* "You will sleep well here," she says. "Everybody does. It is so quiet. You will hardly notice the..." And then she looks into her bowl.

=== c6.supper
@face vesper s
* They all stand up when she comes in. She is ninety, and as straight as a candle, and no bigger than one, and she goes to the top of the long table with one hand on the back of every chair.
vesper: Sit, sit. It gets cold. Brindle. You have brought friends. That is the best thing to bring. I am Mother Vesper. You are very welcome, and nobody is going to ask you anything.
* There is soup. It is the best soup that there has ever been. Eighty spoons go round at the same time, like oars. It is very peaceful. It is so peaceful that you can hear the other thing.
* In. Out. It makes small rings on the soup.
basting: It is windy tonight.
tuck: It is, for the time of year.
gusset: It gets into the paper.
* Everybody nods. Somebody passes the bread. And Brindle stands up.
* She stands up so suddenly that her chair goes over. Eighty faces turn round, all together, and every one of them is kind.
brindle: I have something to say. I have come a very long way to say it, and I should like to say it now, before I... Sisters. Under the... what we do every spring. I have been, I have SEEN...
* You can see her hands. They have got hold of the edge of the table.
? Say something?
- Help her.
  me: She is trying to tell you...
  brindle: No, dear. No. It has to be me.
- Say nothing. It has to be her.
  * You catch her eye. You nod. She nods back. She takes a breath, and it is a big one.
* In. Out. The soup shivers. At the top of the table Mother Vesper has put down her spoon. She is looking at Brindle, and it is not a surprised look. It is quite a tired one.
brindle: ...Could somebody pass the salt?
* Six people pass the salt.
@fade black
@wait 1
* They give you the good beds. They have been warmed. There is a jug of water, and a flower in a cup.
* You sleep as you have not slept since Reedwick. You sleep until the floor moves.
@shake 2
@sound thud
@quest eightybowls 4
@place me 22 20 n
@fade in
* It is dark. It is very quiet. Something has shaken the whole of the House, once, from underneath. In the dormitory eighty people are lying with their eyes open, and nobody is asking.
* One bed is empty. It is Brindle's.

=== c6.asleep
* She has got the blanket up to her chin. Her eyes are shut, very tight. Nobody has ever been so awake.

=== c6.hooks
@face brindlehooks n
* There are nine hooks in the passage. There are seven lanterns. They are numbered, in small neat brass numbers, and under every one there is a clean place on the wall, in the shape of a lantern.
brindlehooks: That one is mine. I have got it with me. And that one, there, is four. I polished that hook, every Saturday, for two years. I used to think that it must be lonely.
? She does not turn round.
- You asked for the salt.
  brindlehooks: I did. It did not even need any salt. It was PERFECT soup.
- Everybody gets frightened.
  brindlehooks: I have been bitten by a boar. I have been on a ship that was being cut in half. I was not frightened like that. Nobody in the siege was ever so KIND to me.
brindlehooks: They would have listened, you know. They would have said, "There, there, dear. You are tired." And they would have put another blanket on me. You can stop anybody from saying anything at all, if you are nice enough.
* She has got something in her hand. It is a small piece of paper, and there is one word on it. She hangs it on hook number four. It says: FIRE.
brindlehooks: There. That one is not out, dear. That one went to Applefold. Somebody will see that in the morning. It is not very brave. It is about as brave as a label.
? What do you say?
- It is a start.
  brindlehooks: That is what I say to people with very bad handwriting. ...Thank you.
- It is more than anybody has hung there for a thousand years.
  brindlehooks: Hm. Yes. It is, is it not?
@shake 1
@sound thud
* It comes again. All the lanterns swing on their hooks, and they all swing the same way.
brindlehooks: And that is not the wind, and it is not HIM. I know how he breathes. I have known it since I could walk. That is somebody knocking. From the other side.
pip: Everybody is up, and nobody is saying so. There are eighty pairs of feet on that floor. I counted. I have been under the bed.
snips: It is coming from the EAST. There is a town, over there. I asked a sheep.
brindlehooks: Stoneroot. Then we shall go to Stoneroot, first thing, and ask. There is a nice badger. People there ask each other things all day long. I used to go down on market day, just to hear it.
@heal
@done eightybowls
@quest liketoknow

=== c6.town
@title Stoneroot
* It is a town made of stone, on a slope, and there is not one wall in it that is straight. All the houses lean, and they all lean the same way. If you stand still for long enough, you start to do it as well.
* There are a great many people in the square. They are all holding plates.

=== c6.lintel
lintel: Lintel. I am the mayor. I hold things up. Mind your head.

=== c6.lintel1
@face lintel s
* The mayor is a badger, as broad as a door, and is holding two halves of a teapot.
lintel: Visitors. Good. Have you brought any glue? No. Nobody ever does. I am Lintel. I am the mayor. I would shake hands, but this is my mother's teapot, and if I let go of it, it is two teapots.
? What has happened here?
- Was it the knocking?
  lintel: All night. Tap tap tap tap tap BOOM. It started on Monday. There is not a whole plate left in the town. We had our supper off a slate. It was off the roof. So now it also rains on us.
- Who is doing it?
  lintel: People said that it was the moles. The moles were very hurt about it. They had a meeting. They are not speaking to the badgers.
brindle: Somebody is digging, Lintel. Under the moor.
lintel: Sister Brindle! Look at you! You used to come down on market day and stand next to people who were having an argument! ...Under the moor. Yes. Well. That is what the twenty-three said.
snips: What twenty-three?
lintel: There is an old quarry, up in the north-east. Somebody has put up fences, and a flag. So on Tuesday I sent six sensible people to ask them, nicely, to stop it after nine o'clock. They did not come back. So on Wednesday I sent ten. So on Thursday seven more went to look for the ten.
pip: And on Friday?
lintel: On Friday I stopped sending people. I can count. I am only slow.
* The teapot slips. The badger looks down at the two halves for some time.
lintel: One of them is my brother. He went to look for his wife. The rope is up there, across the road. I tied it myself. I shall come and untie it, if you want to go in. I would rather you did not want to. But I would be very much obliged.
? What do you say?
- We will find them.
  lintel: That is what the ten said. ...Take some salt. I do not know why. My grandmother always said it: "If you go up by the quarry, take salt."
- What do you think is in there?
  lintel: I do not know. They took a dog, a good one. It came back by itself, and it will not look at anybody. It walks about with its eyes shut.
@give saltpinch 3
@quest liketoknow 2

=== c6.lintel2
lintel: North-east, past the Hill. Where the fences are. I have untied the rope. My brother has got a blue scarf. I do not know if that is a help.

=== c6.lintel3
lintel: TWENTY-THREE! I counted them in through that gate! My brother walked up to me, and he said, "Have I missed lunch?" and I said, "You have missed eleven lunches, you great lump," and then neither of us could say anything.
? What do you say?
- How is your teapot?
  lintel: He is holding the other half.
- Is the knocking any better?
  lintel: It is worse. It is lower down. I can feel it in my teeth. But now there are twenty-three more of us to complain about it, and that is a comfort.

=== c6.lintelafter
lintel: He asked me if he might sit on the common. I said, "How long for?" He said that he had not been anywhere for a thousand years, and he did not know how long people generally stayed.
lintel: I said, "Until you feel like getting up." I do not think that anybody had ever said that to him before.
? What do you say?
- Is it strange, having him here?
  lintel: My houses are straight. I have not got USED to it. I walked into my own door.
- Have the great shears been back?
  lintel: Twice. They came down over the town on the first night, as big as the sky, and they stopped. You could hear them trying. He had one finger on the ground. They went away again. He never even woke up.

=== c6.quarryshut
* There is a rope across the way in, and a notice. CLOSED. BY ORDER OF THE MAYOR. Under it, in the same careful hand: "I mean it. Please. We have run out of people."

=== c6.quarry
@title The old quarry
* It goes down in steps, as if somebody had been eating the hill with a spoon. There are people standing about in it. Some of them are pointing at something. One of them has got a hand up, as you do when you are going to sneeze.
* Nobody is moving.
pip: Hello? ...Hello? Why are they all so...
* Pip walks up to the nearest one, and knocks on him. He goes "tock".
brindle: Nobody look at anything. I mean it. Look at your feet. Oh, I know what this is. I know why my grandmother carried salt.

=== c6.railsign
* "RAILS. Built by Clink and family. One hop IN. Hold ON. When you see a beam, DUCK. If you do not see a beam, duck anyway." Somebody has added: "My uncle did not duck."

=== c6.cart1
@if !rode
@set rode
* There is a cart on the rails. It is about the size of a bath. Something heavy has come down across the ledge, and only the rails go through.
snips: It has got a LEVER. It has got a lever, and WHEELS. Oh, can I hold it? I will hold it very well.
pip: The sign says to duck when there is a beam.
salla: It is a boat with no water. I do not trust it. Push off.
@toast In a cart: press the same button to duck when a beam is close.
@end

=== c6.folk0
* A badger, in stone, with a blue scarf. Somebody has carved every thread of it. Nobody has carved it. He has got his mouth open, as if he had been just about to call to someone.
=== c6.folk1
* A mole, in stone, with both paws over her eyes. She was a moment too late.
=== c6.folk2
* A very large frog, in stone, running. He has got one foot off the ground. You would not think that stone could do that.
=== c6.folk3
* Somebody has gone to stone in the middle of a sentence. You can nearly see what it was. It starts with "Wh".
=== c6.folk4
* An old hare, in stone, holding up a lantern. The candle in it is not stone. It is still alight.
=== c6.folk5
* Two badgers, in stone, holding hands. They look as if they had both turned round at the same time to say "do not".
=== c6.folk6
* A dormouse, in stone, asleep on its feet. You are not quite sure that this one has noticed.
=== c6.folk7
* She has got her notebook out. She was drawing it. The drawing is not stone, but it stops after the beak.

=== c6.bas1
@cam basilisk
* It is standing with its face to the wall, in front of a big iron gate. It is half a cockerel, and half a snake, and it is as tall as a house. It has got a red thread round its neck. It has got its eyes shut so tight that the whole of its head is creased.
basilisk: Is somebody there? Please say that there is not somebody there.
? What do you say?
- There is somebody here.
  basilisk: Oh no. Oh NO. Please go away. Please go away quite quickly. I do not want to. I am going to have to turn round.
- There is nobody here.
  basilisk: Oh, good. ...You answered. Nobody does not answer. Oh, please. I did like the sound of you.
brindle: Who told you to stand there, dear?
basilisk: He came with a letter. He said, "Anybody who comes up here, you are to look at them." I said, I NEVER look at people. I live in a hole. I have lived in a hole for four hundred years, on purpose. And then it went tight.
@sound snap
* The thread pulls. Its head comes round, a bit at a time, like somebody trying to shut a door against the wind.
basilisk: I am so sorry. I am so sorry. I have got very nice EYES, you know, that is the worst of it...
@cam me
@battle basilisk

=== c6.bas2
@heal
* The thread goes. The Basilisk sits down with a bump, and puts both wings over its face.
basiliskfree: Is it off? Is it off? Nobody move. I am going to keep these shut. Is everybody all right? Did I get any of you? I am so SORRY about the little one.
pip: I was only stone for a BIT. It was quite restful.
? What about the twenty-three?
- Can you turn them back?
  basiliskfree: I can not. I only go the one way. But it is on your breath. You have got SALT. Who told you about the salt?
- Brindle has got the salt.
  brindle: I have had it in my hand since supper, as it happens.
* You go round with the salt. One pinch each, on the nose. The first one sneezes. Then the next one. It goes round the whole quarry, sneeze after sneeze, like bells on a Sunday.
* Twenty-three people look at each other. Two badgers see that they are holding hands, and do not let go.
@sound unfold
basiliskfree: I talked to them. Every night. I said, good evening, it is me again. They were very good listeners. I do not get many.
@set salted
* Behind the Basilisk there is the gate. It is iron, and it is as thick as your arm is long, and something is going round and round on the other side.

=== c6.rustgate
@if q:liketoknow=4
@face me n
* There is a little window in the gate, with a shutter. You bang on it. You bang on it for some time. It opens. Two small lamps look out at you, out of a great deal of old iron.
rust: We are WORKING. Tradesmen go round to the... you are not tradesmen. What is it? Is it lunch? We do not stop for lunch.
? What do you say?
- You have to stop the drill. There is somebody in that hill.
  rust: I KNOW that there is somebody in it. I can hear him. Do you think that I am deaf? That is why I wrote. I am a careful man. I said, "It is breathing, Sire. Ought I to stop?" And until I am told to stop I go on. That is what going on IS.
- Who are you?
  rust: Rust. LORD Rust. I built the great shears. I forged both of the blades, and the pin. I have not sat down for nine years. If you will excuse me.
* There is a small, wet noise. Something comes over the edge of the quarry, and down the steps, and across the floor. Everybody waits. It takes some time. Nobody likes to say anything.
@bring tockq 23 9 n tock
tockstone: Post. For. Lord Rust. By hand. Sign. Here. I came. As fast. As I. Could. I came. As fast. As ANYBODY. Could.
* A hand comes out of the little window. It is a very big hand, in an old gauntlet, and flakes come off it when it closes. It takes the envelope. It holds it up to the lamp.
* The paper is thin. You can read it from the back. There is only one word on it. It is not neat at all. It says STOP.
snips: He SAID it! He said STOP! He answered!
* It goes on being quiet. Something in the big glove creaks.
rust: ...It is addressed to me. I see that. It is from Him. I know the hand. I shall certainly read it. I shall read it as soon as I have finished.
? He puts it in his pocket.
- You HAVE read it!
  rust: I have SEEN it. That is not the same. Good day.
- What happens if you stop?
  * The two lamps look at you. For a moment there is somebody in there.
  rust: I do not know. I have never had the time to find out. Good day.
@sound gate
* The shutter goes down. The drill goes up, from rrr to RRRR. You can feel it in the soles of your feet, and it is pointing at the Hill.
tockstone: I have. Carried. Letters. For seventy. Years. I have never. Seen anybody. Do that. With one.
@away tockq
brindle: Then we can not wait for him to be told. He HAS been told. Well. So have I.
* She takes something out of your bag. It is the crown. She has gone a bit pale.
brindle: I have been walking round this since Lilyhold. It is one sheet. It is folded up small, and there is writing on the inside. I can see it through the back, when the light is behind it, and I have been so careful not to have any light behind it.
brindle: There is a big table at the House. Gusset will let us have it. She will not ask.
@done liketoknow
@quest crownsays
@else
@if d:deeppits
* The gate is still shut. But nothing is going round behind it.
@else
* It is an iron gate, as thick as your arm is long. NO ENTRY. NO EXIT. NO LUNCH. You can feel the drill in it with your hand.
@end
@end

=== c6.crown1
@face gusset s
gusset: The big table? Of course. I will just move the... what is it that you want to... oh. Oh, that is old. That is VERY old paper. May I?
* She does not touch it. She holds her hands over it, as you do over a fire.
gusset: That is a nine-fold crown. I have only ever seen a drawing. You would begin with the points. One, two. And then that one lifts, and... but nobody ever UNFOLDS a crown.
? Everybody looks at the crown.
- That is why it is still in there.
  gusset: What is? ...I am not asking.
- We need to know what it says.
  gusset: SAYS? Is there... no. I am not asking. I am going to stand over here, with my back to you, and I shall tell you what to do with your hands. And if it should tear, I do not want to know.
* You unfold it. It takes until the candle is half gone. It does not want to. It has been a crown for a thousand years, and it has got used to it. Corner by corner, the thing that nineteen queens wore on their heads lies down flat on the table, and it is a letter.
@picture crownsheet
* It is a small, quick hand, and the ink has gone brown. She wrote right up to the edges. She wrote on both sides.
* Brindle reads it. She reads it to herself, with her finger under the words. When she gets to the end she turns it over, and she reads the back, and then she turns it round and starts again.
@picture none
? She has sat down.
- Read it to us.
  brindle: Yes. But not in here. If I read it in here it will be a secret again. I know this house. It would be folded up and put in a drawer by breakfast.
- Is it bad?
  brindle: No, dear. That is the trouble with it. I kept hoping that she would turn out to be wicked.
brindle: I said that I should say it out loud, in front of it. Then I shall read it out loud, in front of it. And if they want to come and hear, then they can come and hear. Ring the bell, Gusset.
gusset: Which bell?
brindle: The fire bell.
* Gusset looks at her. She has gone quite pink. Then she picks up her skirts in both hands, and she RUNS.
@give crowntext
@take papercrown
@next crownsays

=== c6.crown2
@face brindlehill n
@song none
* They have all come. They are standing in front of the Hill, in rows, in the wind, with their hands in their sleeves. Eighty of them. They have rung the fire bell, and there is no fire, and nobody has asked why.
@bring vesperb 70 38 n vesper
* Mother Vesper has come last. Somebody has brought her a chair. She does not sit in it.
brindlehill: Sisters. I asked for the salt. I did not want the salt.
* She unfolds the paper. It makes a great deal of noise.
brindlehill: This is the crown of Lilyhold. It is a letter. It is from Queen Ninefold, who told us to wrap this hill, and never to ask. I am going to read it, and I am going to read it loudly, because I do not think that it is for you. I think that it is for him.
@picture crownsheet
ninefold: We play every spring, the four of us. Stone, and Paper, and Scissors, and the Queen of the frogs. One, two, three. And the one who wins may choose how the year shall be. I won eight springs together, and I liked it.
ninefold: This spring I lost. Stone won. I asked him to play again. He said: "It is your turn to lose. It does not hurt." He was quite right. It was only that I had made so many plans.
ninefold: So I told him that we had a new game. I said that he had to lie down, and shut his eyes, and hold quite still, and that whoever held still for the longest had won. He likes to win. He lay down at once.
ninefold: We have put the last sheet on him today. It took nine years. He asked, every evening, if he was doing it right. I have always said yes. N.
* She turns it over. On the other side there are only three lines, and they are very small.
ninefold: Whoever opens this. I am too afraid to. Please go and tell him that he was.
@picture none
* Nobody moves. The wind turns over the edge of the paper. You can hear a sheep.
* Brindle goes up to the Hill. She goes right up to it. She puts both of her hands flat on the paper, and her forehead, and she says it. She does not shout. But she used to be a teacher, and it carries.
brindlehill: You were doing it right.
@wait 2
@sound thud
@shake 2
* Knock.
* It was only one. It was not loud. It came up through eighty pairs of shoes.
tab: There is SOMEBODY IN THERE!
* And then everybody is talking. Somebody is crying. Somebody is saying "I KNEW it, I knew it," and somebody is saying "How could you have known it?" and "How could you NOT?" Sister Crimp has sat down on the grass, and she is saying, "A bowl. Every night. A BOWL."
? You look for Mother Vesper.
- She is looking at the Hill.
  * She is looking at the Hill. She does not look surprised. She looks like somebody who has been carrying something up a great many stairs, and has just been asked to put it down.
- Her chair is empty.
  * Her chair is empty. She is walking back to the House. She is ninety, and it is a long way, and she is going quite fast.
@away vesperb
brindlehill: Mother! Mother Vesper!
* She does not turn round. A long way off, across the heather, you hear a door. It does not slam. It is only shut, very exactly, by somebody who has always shut doors exactly.
@next crownsays

=== c6.hears
* She has got her hands in her sleeves, and her eyes on Brindle. She shakes her head at you, just a little. It means: after.
=== c6.heard0
* "I have swept the path in front of it for thirty-one years," she says. "I used to say 'excuse me' when I got near. I thought that I was being silly."
=== c6.heard1
* "It was a GAME," she says. "I have got a little brother. I did that to him once, with a cupboard. But I let him out after ten MINUTES."
=== c6.heard2
* "I keep thinking about the lullaby," she says. "He will have heard it. All those nights! And I am always flat on the high note."
=== c6.heard3
* "Nobody has told us to go back in," she says. "I do not think that anybody is going to. What do we do now? ...No. Do not tell me. I shall think of something."

=== c6.vesperdoor
@if q:crownsays=2
* It is a small, plain door. There is a line of light under it.
brindle: Mother? It is Brindle.
vesperdoor: I know who it is. You always did knock with two knuckles.
brindle: Will you come out?
vesperdoor: No, dear.
? You wait.
- You knew.
  vesperdoor: I have been the Mother of this house for fifty years. I have known since the second night.
- Will you help us?
  vesperdoor: I do not think that I can. I have thought about it. I have just been sitting here, thinking about it, and I find that I can not get up.
brindle: It has to be unwrapped. It was nine times nine. That is a fold for every one of us. We can all do it together. Mother, he KNOCKED.
vesperdoor: And when he is out? When you have let him out, and he sits up, and he asks who did it? What will you say to him, Brindle? You have always wanted to know things. You never did want to think about what comes after.
* Nobody says anything. The line of light flickers. She has got up, and she has come right up to the other side of the door.
vesperdoor: There is a drill. I can hear it from my bed. It is in the lower pits, and it is pointing at his side, and it goes on all night. You want to do something for him, all of you, with your swords. Go and do that.
vesperdoor: If the iron gets there before we do, it will not matter who let go of what. Stop the drill. And then come back, and ask me again. I am not saying yes. I am saying, ask me again.
? What do you say?
- Thank you, Mother.
  vesperdoor: Do not thank me. Shut the front door after you. There is a draught.
- He will want to see you too.
  * It is quiet for a long time. Then the line of light goes out.
pip: How do we get down there? That gate is as thick as I am.
brindle: There were mines all under this moor, before there was an Empire. Ask at the forge in Stoneroot. Ask for Clink.
@done crownsays
@quest deeppits
@else
@if d:ninetimes
* The door is open. It is a very small room. There is a bed, and a chair, and a hook, and there is a window, and the window looks out at the place where the Hill was.
@else
* It is a small, plain door. MOTHER VESPER, it says. Under that there is a card: "Please knock. I am probably awake."
@end
@end

=== c6.deep1
@face clink s
* There is a mole at the forge, hitting something. The mole is not looking at it. The mole is not looking at anything. The hammer comes down in exactly the right place, every time.
clink: Five of you. No, six. One of you is made of metal. Nice metal. Who did your screw?
snips: I did! Nobody ever asks about my SCREW!
clink: It is a very good screw. I am Clink. You want to get in under that gate. I heard you come down the hill, and nobody walks like that who only wants a kettle mended.
? What do you say?
- Is there another way in?
  clink: There are eleven other ways in. Ten of them have got water in. My family dug all of that. My great-grandmother could tell you what was behind a wall by licking it.
- Can you stop the drill from up here?
  clink: If I could, I would have. I have not slept since Monday. I feel it in my whiskers. It is like somebody humming the wrong note, right inside your nose.
clink: There is the old adit. South-east, under the long slope. I have taken the boards off. There are rails in there. You take the cart, and you set the points, and you go where the points go. It is no use wanting to go anywhere else.
clink: When you hear a beam, duck. I know. You people SEE them. My uncle used to see them.
* The mole takes a lamp down off a nail, and blows off the dust, and holds it out, a bit to the left of you.
clink: Take it. I do not know if it works. I never thought to ask anybody.
@give mineticket
@quest deeppits 1

=== c6.aditshut
* There are boards across it. They have been nailed up by somebody who knew what they were doing, in the dark. "OLD WORKINGS. Ask CLINK."

=== c6.pit1
@title The Deep Pits
* It goes down. It smells of cold stone, and lamp oil, and old iron, and there is a bang every four seconds, and after every bang there is a small, sad trickle of dust.
* And then the floor stops. There is a hole there instead. It is as wide as a lake, and it is very black, and there are rails across it, on legs, and the legs go down, and you can not see what they are standing on.
salla: No.
pip: It is quite an OLD bridge. So it must be a good one. Because the bad ones will have gone.
salla: I sailed through the Crease. I did that with my eyes open. I am going to do this with them shut.
@if q:deeppits=1
@next deeppits
@end

=== c6.pointsign
* "THE POINTS. Lever to the left, the cart goes left. Lever to the right, the cart goes right. LOOK BEFORE YOU GET IN. It will not be any use looking after." And underneath, very old, and cut with a chisel: "Hello, Mum."

=== c6.pit2
@title The lower gallery
* It is hot down here. There is a red light on the walls, and it comes and goes, and there is a noise like a very large clock that has been eating gravel.
* Men go past with lamps, and do not look at you. They do not look at anything. They have got their lips moving. They are counting.
snips: They are all being so GOOD. I do not like it. I was like that.
@if q:deeppits=2
@next deeppits
@end

=== c6.drillshut
* There is a stair going down, behind a grating. The whole of the grating is shaking. NOBODY MAY ENTER WHILE WORK IS GOING ON. Under it: "Work is always going on. R."

=== c6.greatlever
@if beat.lordrust
* It is as long as a boat. There are two places on it, worn bright, each the shape of a hand. At the bottom there is a brass plate with two words on it, and one is as good as new: ON. OFF.
@else
* It is as long as a boat, and it is pulled right over to ON. It has been there so long that somebody has hung a coat on it.
@end

=== c6.rust1
@cam lordrust
* He is at the great lever. He is as big as a shed, and he is armour all the way through, and there is not one piece of him that is the colour it used to be. Every time he moves, a bit of him comes off. He does not pick it up.
rust: You again. You have come in by the back. I had that boarded up. I boarded it up in my own TIME.
? What do you say?
- Read your letter.
  rust: When I have finished.
- It says STOP. It is one word. He means it.
  rust: I know how many words it has got! I am not a fool! It has been in my pocket since Saturday! I can feel it there! It is the LIGHTEST thing that I have ever had to carry, and I can not... GET ON, over there! You are not paid to listen!
salla: When did you last sit down?
rust: You do not sit down. You do not understand the material, madam. I am iron. I am old iron. It gets into the joints. If I sit down for an hour, I am stiff. If I sit down for a day...
* He holds up his left hand. It is shut. He looks at it. It does not open.
rust: My father sat down. He was a gate. He was a very fine gate, and one evening he thought that he would just... He is still there. You can see what he was thinking. I drive past him every spring.
rust: So I do not STOP. I can not stop. He can write it as often as he LIKES!
@cam me
@battle lordrust

=== c6.rust2
@heal
* He goes down on one knee. Then he goes down on the other one. It sounds like a kitchen falling down the stairs.
* And nobody is holding the lever.
@sound squeal
* It goes over by itself, very slowly. It comes to the end. OFF. The bang that you have heard every four seconds for a whole day does not come.
* It does not come again.
* All down the gallery the men with the lamps have stopped counting. They look at each other. One of them says, "Seven million and six," and then he puts his hand over his mouth.
rustfree: I am going to set. You will have to go round me. I am in the way. I am so sorry. I shall be in the way for a very long time.
? He is holding out the letter. He can not open it. His fingers have gone.
- Open it for him.
  * You open it, and you hold it where he can see. He looks at the one word for a long while.
  rustfree: He has not done the O neatly. He always does his Os. He must have been in a hurry. ...He must have been quite upset.
- Read it to him.
  me: It says "Stop".
  rustfree: Yes. Is there a "please"? He does not often put a "please". ...There is a mark. Look. He began to. He did not know how to spell it.
* Salla has got something out of her coat. It is a small brass can, with a long thin spout. She shakes it, by her ear.
salla: Ship's oil. It is made for things that stand out in all weathers. Hold still. No. You are allowed to hold still. That is what I am telling you.
* She does his left hand, one finger after another. It takes some time. And then, with a noise like a very small gate, it opens.
* He looks at it. He shuts it. He opens it again.
rustfree: ...It was only DRY. Nine years. I thought that it was me.
@give stopletter

=== c6.rustchat
rustfree: I am sitting down. Look at me. I have been sitting down for nearly an hour. Nothing has happened at all. It is extraordinary.
? What do you say?
- What is behind that grating?
  rustfree: The drill. I only pull the lever. I do not turn it. I asked Him what was going to turn it, a thing of that weight, and He sent me something in a crate. It had AIRHOLES. I did not look. I ought to have looked.
- Did you really build the great shears?
  rustfree: I did. I thought that they were for a hedge. Nobody ever tells you how big the hedge is.
=== c6.rustchat2
rustfree: I have been looking at that lever. I made it, you know. I put ON and OFF. I polished both of them. I remember thinking, what a waste, I shall only ever need the one.
=== c6.minerfree
minerfree: Is it all right if I sing? I have not got a song. We were not issued with one. I thought that I would just open my mouth, and see.
* He opens his mouth. It is dreadful. Three other men put down their lamps, and come over, and join in.

=== c6.pit3
@title The great drill
* The stair goes down, and round, and comes out into a room that has been cut in the rock with a ruler. In the middle of it is the drill. It is as big as a windmill, and it goes straight into the wall, and the end of it is out of sight.
* There is a path, all the way round it. It has been worn down as deep as your knees. Something has walked there, round and round and round, for nine years.

=== c6.drillwall
@if beat.deckle
* The point of the drill is buried in something, and it is not stone. It is paper, hundreds of sheets of it, yellow and soft, like the edge of an old book. It has gone through all of them but one.
* You put your hand on the last one. It is warm. In. Out.
@else
* The drill goes into the wall here. What comes out round it is not dust. It is very small scraps of paper.
@end

=== c6.deckle1
@cam deckle
* She is walking. She is a dragon, and she is every animal that you can think of. She has got the shoulders of a bull, and a hare's back legs, and antlers, and somebody's whiskers, and a great soft golden throat. It is a frog's.
* There are red threads on her, dozens of them, and they go to the drill. She does not look up. She has got her eyes on the path, a little way in front of her feet, as you do when it is a very long way.
deckle: ...and one. And one. And one. Good evening. I can not stop. Mind the bar, it comes round quicker than you would think. And one.
snips: She has walked that in the FLOOR.
? You walk next to her.
- What is your name?
  deckle: Oh! That is nice. It is a long time since... Deckle. I am the sixth. I am the beasts of the field, and the frogs. I was done on a Saturday. And one.
- We have turned off the lever. You can stop now.
  deckle: I did feel that. It has got lighter. But it is not the lever, dear. It is the string. It does not know how to do anything but pull. And one.
deckle: They say that there is something the matter with this hill. I do not think so. I can hear it, at night, when they change the lamps. I think that it is only somebody asleep. I try to put my feet down quietly.
brindle: Oh, my dear.
deckle: It is going to go tight, now that you have come. I can feel it. I am so sorry. I have got a great many sorts of feet.
@cam me
@battle deckle

=== c6.deckle2
@heal
* The threads go, all of them, one after another, like the strings of a harp. She takes one more step. And then she lifts up her foot to take the next one, and she looks at it. And she puts it down somewhere else.
decklefree: Oh. ...Oh, it does go in other directions. I had quite forgotten.

=== c6.order6
* It is on the stand, under a lamp, in a very neat hand.
* "To Lord Rust. There is something under that hill that goes on by itself. It has gone on for a thousand years, and nobody winds it. I need to know how it does that. I have tried a clock. E. S."
* And lower down, smaller, as if he had been going to leave it out: "I have a place for it. It is on the left."
? You read it again.
- He wants a heart.
  pip: He thinks that you can just... put one IN. Like a drawer.
  snips: How would he know? Nobody ever told him that they are not separate.
- He did not know what was in there.
  brindle: No. He says so. He did not know where he was. He sent them to cut a piece out of the best friend that he ever had, and he did not know. ...So did we, dear. But we did.
@give order6

=== c6.deckle3
@face decklefree s
* She is lying down. It takes her some time, because every part of her goes about it in a different way. She has put her chin on her paws. One of them is a paw.
decklefree: I have got a stitch. I think that I have had it since the spring before last. Come round here, where I can see you. Oh, look. FROGS. They did come out well.
? What do you say?
- Did you make us?
  decklefree: I AM you, dear. In a manner of speaking. I am everything that was done on that day. You were the last thing. It was nearly dark. They had some left over.
- We came out of leftovers?
  decklefree: The best things do. Ask anybody who makes soup.
decklefree: Paper wanted you to fly. Stone said, no, let there be something, for once, that sits still, and is pleased. So they could not agree, and that is why you jump. And then the Folder said, "What about hands?" And Scissors did the hands.
snips: ...SCISSORS did?
decklefree: With the tip of his tongue out. It is the smallest thing that he ever cut. Hold one up. Look at it. Four. He did not do a line that he was not proud of. He counted them, and then he counted them again, and he said, "They will be able to HOLD things."
* You hold up your hand. You have had it all your life. You look at it for quite some time. So does everybody else.
@wait 1
brindle: He made these. And we used them to...
* She does not say the rest of it. She has put her own two hands into her sleeves.
decklefree: Yes, I expect so. People do all sorts of things with hands. I should go and do something else with them now, if I were you. I can not hold this hill up, but I can hold the drill. I shall bite it, if it moves. I have got somebody's very good teeth.
* She breathes on your palm. It is warm, and it shifts about, like something in a basket. When you look, there is a fold in it.
@sound unfold
@give decklefold
pip: Light, sky, land, stars, sea and wing, beast and frog. That is SIX. That is six, and Croakley only needs seven!
decklefree: The seventh is a slow one. She was Sunday. She will be asleep. ...Now, go on. There is somebody at the other end of this, and he has been lying on his side.
@done deeppits
@quest ninetimes

=== c6.nine1
@face brindlehill s
* They are all still here.
* They have not gone home. They have been out all night. They are standing round the Hill, in a ring, the whole way, with their hands on the paper. Somebody has been round with blankets. Somebody has lit all of the lamps.
brindlehill: It stopped, did it not? The drill. We all felt it. You should have heard it. Nobody cheered. They all just said "oh".
brindlehill: I have explained it to them. There are eighty-one folds. There is a hand on every one. They can not be cut. He would feel that. And they can not be pulled. They were put on with love, you see. That was what was so dreadful about it. Nobody was ever cruel.
? So what do we do?
- We ask them to let go.
  brindlehill: We ask them. One at a time. And each of them has to want to. We have all been holding on to this for so long that I do not think we know where our hands stop.
- Can you not just tell them to?
  brindlehill: I have been told to do things all my life, dear. That is how we got here. No. Everybody has got to be asked.
brindlehill: There are seven that the others look at. If they will, then the rest will. You had better do it. I am their sister. They would say yes to me to be nice.
tab: Me first. Me FIRST. I have got a fold! They let me do a CORNER!
@quest ninetimes 1

=== c6.holding
* She has got both hands on the paper. She smiles at you. It is rather a wobbly one.
=== c6.ring0
* She has got her hands on the paper, and her eyes shut, and she is listening. She is breathing in when it does.
=== c6.ring1
* "I am not asking," she says to you. "But if somebody else should ask, I would be glad to hear what they say."
=== c6.ring2
* "I always thought that it was the kettle," she whispers. "In the night. I thought, somebody has left the kettle on."
=== c6.ring3
* "My feet are cold," she says. "And I do not care. Is that not strange? I have never not cared about my feet before."
=== c6.ringafter
* Her hands are at her sides. She keeps looking at them, as if somebody had given them back to her.

=== c6.lg1
@face tabhill s
tab: This one is mine. I did it three weeks ago. It is not very straight. They said that it did not matter, but it does. Why did it not matter?
? What do you say?
- Because nobody was going to look at it.
  tab: HE was.
- I think that it does matter.
  tab: So do I.
tab: Is he still being good? In there? Is he still holding still, because somebody told him to?
me: Yes.
* Tab thinks about that. You can see it going round.
tab: I had to hold still for a picture once. It was only for as long as it takes to boil an egg, and I nearly DIED. ...Nobody has told him that it is finished. That is all it is. You have to TELL people when it is finished.
* Tab puts both arms round the corner of the Hill, as far as they will go, which is not very far.
tab: IT IS FINISHED! YOU CAN COME OUT NOW!
@sound unfold
* And lets go.
* The corner lifts. It lifts like the corner of a page when somebody has opened a window. It is so quiet that you can hear it all the way up.
@set lg.1
@count letgo
=== c6.lgafter1
tab: I was first. I am always going to have been first. Even when I am OLD.

=== c6.lg2
@face crimphill s
* Sister Crimp has still got her apron on. There is flour on the Hill, in the shape of two hands.
crimp: I do not know what to say to you. I have put a bowl on that step every night for thirty-six years. And I thought that it was HEDGEHOGS.
? What do you say?
- You gave him the best piece of carrot.
  crimp: I did. I always did. ...I did not know why I did. Do you think that perhaps some of me knew? I should like it if some of me had known.
- Did he ever get it?
  crimp: Somebody took it. Every night. It was always washed up in the morning. Hedgehogs do not wash up. I have thought of that, now. I have been thinking of it since yesterday, and I have got a very good idea of who it was.
crimp: He will be hungry. When he gets up. How many bowls is that? I have got the big pan. I have got the BATH.
* She looks at her two hands on the paper. You can see her make up her mind. It is the same look that she has when she takes a cake out.
crimp: Well, I can not cook with my hands like this, can I?
@sound unfold
* She lets go, and she wipes them on her apron, and she goes off down the hill towards the kitchen. She comes back again. "Does he like carrots?" she says. Nobody knows. "I will do both."
@set lg.2
@count letgo
=== c6.lgafter2
crimp: I am only stopping for a minute. I have got eleven stones of potatoes on.

=== c6.lg3
@face gussethill n
gusset: This is the south side. Eleven yards, one piece. You could not get a hair into it. I have done this fold forty-four times, and every year it has been a little bit better.
* She runs her thumb down it. It is perfect. It is so straight that it makes your eyes water.
? What do you say?
- It is a very good fold.
  gusset: It is. Is it not? It is the best thing that I ever made. It worked. That is what I keep on thinking. It worked so WELL.
- It is keeping somebody in.
  gusset: I know. I know what it does. I have only known since yesterday, and I have been standing here, and I have been trying to hate it. And it is such a good fold.
snips: I cut a thing once. It was the neatest thing that I ever did. It was somebody's town. ...You do not have to hate that you are good at it. You can be good at a different one.
* Gusset does not say anything. Then she bends down, and she finds the end, and she does not let it drop. She turns it back, and smooths it, and lays it down in the heather, in thirds, and in half, with the corner under.
@sound unfold
gusset: There. It will want ironing. I should think that you could make a great many sails out of this. Or shirts. Somebody ought to get some shirts.
@set lg.3
@count letgo
=== c6.lgafter3
gusset: You said that you once folded a napkin into a duck. Would you show me again? I have got eleven yards.

=== c6.lg4
@face hemhill s
hem: I came by the night coach. I am too old for it, and it was full of chickens. Brindle sent me one line. "We are going to ask." So I thought that I had better come and be asked.
? What do you say?
- You told us that you heard it. In Lilyhold.
  hem: I told YOU. I ought to have told her. I watched that child run in from the moor, when she was nine years old, as white as a sheet, and I thought: she has asked it. And I thought, oh, good, now she will stop.
- How long have you known?
  hem: Known? I never knew. I was very careful. I had sixty years of being careful. It is a great deal of work, you know, not knowing something. I am quite worn out by it.
hem: I shall tell you what I want. I do not want to be told that it was not my fault. I want to say it. And then I want somebody to say, "Yes, Hem. I heard you."
* She stands up straight. She looks at the Hill, and not at you.
hem: I heard you. Every spring. I heard you, and I sang louder.
? What do you say?
- Yes, Hem. I heard you.
  hem: Thank you, dear.
- He heard you too, I think.
  hem: ...Yes. I think that perhaps he did.
@sound unfold
* She lets go, finger by finger. There are two dents in the paper, where her thumbs were. They are sixty years deep.
@set lg.4
@count letgo
=== c6.lgafter4
hem: The hands know the way. I always used to say that. Then the head need not come. ...I would rather like to have been told to stop saying that.

=== c6.lg5
@face bastinghill s
basting: I am not ready. I am sorry. You will have to do one of the others. I have got a question, and I can not get it to come out, and we do not, you know, we do not ASK...
? What do you say?
- I am listening.
  * She looks over both shoulders. She comes up quite close.
- We have got all day.
  * She nods, a great many times. She looks over both shoulders. She comes up quite close.
basting: What if he is ANGRY?
* There. She has both hands over her mouth. She has asked one. She looks as if she were waiting for the roof to come in.
? What do you say?
- Then he will be angry.
  basting: ...Oh. ...You are not going to say that he will not be?
  me: I do not know. I would be.
  basting: Yes. So would I. I would be FURIOUS. Well. And he would be right to. Well, then.
- He has been asking if he was doing it right.
  basting: That is worse. I could bear it if he was angry. ...Oh, dear. Yes. I see. It is not about what I can bear, is it?
@sound unfold
* She shuts her eyes, and she screws up her whole face, and she lets go. She opens one eye.
basting: Nobody has shouted.
@set lg.5
@count letgo
=== c6.lgafter5
basting: I have asked four more. I asked Dart if she likes me. She DOES. I have been wondering since the year of the floods!

=== c6.lg6
@face tuckhill s
tuck: I am not asking. I am only saying. It is very heavy, a thing like this, when everybody else has let go of their bit. I am only saying that it is heavy.
? What do you say?
- You could put it down.
  tuck: I am only saying that my mother had this fold. And her aunt. It was given to me. You do not put down what was given to you. I am not asking if you do.
- Who gave it to you?
  tuck: My mother. It was hers. She put my hands where her hands had been, and she said, "There." She never said what it was. I am only saying. She never said.
* She stands there. Her chin has started to go.
tuck: She might have said.
brindle: She did not know how, Tuck. Nor did mine.
tuck: I am not ASKING, Brindle. I am... no. No, I am. I am asking. Did she know? Did my mother know that there was somebody in there, and never tell me?
brindle: I do not know. I think that she put your hands there because it was the only warm place on the Hill, and she wanted you to have it.
* Nobody says anything for a while. Tuck strokes the paper with one finger.
tuck: It IS warm.
@sound unfold
* And she lets go. She holds her hands against her face for a moment, while they still have it.
@set lg.6
@count letgo
=== c6.lgafter6
tuck: I asked a question. It did not even hurt. It was like when your ears go "pop".

=== c6.lg7
@face selvagehill s
dart: You have been to all of the others. I watched you. You went to Tab, and to Crimp, and you went to Hem, and she only came this MORNING.
? What do you say?
- I have come to ask you something.
  dart: Have you? ...Have you, really?
- I am sorry that it took so long.
  dart: It is all right. It always does. I am at the end. People run out before they get to the end.
dart: I have been here for twenty-six years. It was always "Dart, pass the thread", and "Dart, hold this". And I passed it, and I held it. Nobody has ever said, "Dart, would you like to?"
me: Dart. Would you like to let go?
* She thinks about it. She takes her time. She is enjoying it very much.
dart: Yes, please. I would. Thank you for asking.
@sound unfold
* She lets go with both hands, all at once, and throws them up in the air, like somebody at a wedding.
@set lg.7
@count letgo
=== c6.lgafter7
dart: Ask me something else. Go on. Anything. Ask me if I like CHEESE.

=== c6.nine2
@face vesperhill n
* She is in her place, up on the side of the Hill, with her coat on. There is a candle end next to her. There is a bowl too, and it has been washed up.
vesperhill: Come and sit down. You will be tired. I heard them, you know, one after the other. It is like hearing somebody undo their boots.
? You sit down next to her.
- You eat the soup.
  vesperhill: Somebody ought to. He can not. I tell him what it was. "It was leek, tonight." I think that he likes to know.
- You come up here every night.
  vesperhill: It is the quiet time. They are all asleep. Or they all lie there, and wonder who has got up. I do not know which. We never say.
vesperhill: I was forty. I had been the Mother of the House for one whole day, and I could not sleep, so I came up here to look at it. My hill. And I was so happy that I sang something. And it stopped.
* In. Out.
vesperhill: The breathing stopped. He was holding his breath, so that he could hear. And when I had finished, it began again. ...So I came back the next night, and I sang him another one.
vesperhill: I ought to have rung that fire bell. I know. I went down there with my hand on the rope. And I thought: if I tell them, they will have to do something. And we do not know how, and it is a thousand years, and they are all so happy. And I thought, well, at least I can see to it that he is not by himself.
? What do you say?
- Fifty years. Every night?
  vesperhill: I had a cold once. I hummed.
- You were kind to him.
  vesperhill: I was. I was very kind. I was so kind to him that I never let him out.
* It is not a question, and you have not got anything that you can put next to it. You sit there. The wind goes over the heather, a long way down.
vesperhill: Do you know why I shut my door? I am not ashamed. Oh, I am. But it is not that. It is only that when he gets up, I shall have nobody to sing to.
* She has said it very quickly. She looks straight in front of her.
@if with:brindle
* Brindle has come up the path. She has been standing there for a while. She sits down on the other side.
@else
* Somebody has come up the path. It is Brindle. She sits down on the other side.
@end
brindle: I can not sleep either. I have not slept since I was nineteen. And I am dreadful company. But I know all of the alto parts.
* Mother Vesper begins to laugh. It turns into something else, half way. Brindle has got hold of her hand.
vesperhill: ...You never could hold that low one.
brindle: No. You will have to come in strongly.
* So they sing it. It is the old one, the four notes, and it goes up, and up, and it comes down again. And in front of you the whole of the Hill stops breathing, so that it can hear.
@tune vesper 1231
* When it is finished Mother Vesper puts her hand flat on the paper. She pats it, twice, as you would pat a horse.
vesperhill: It was leek again, tonight. And that is the last time that I tell you about it. You can come down and have some.
@sound unfold
@shake 1
* It goes all the way round. You can see it go. All along the ring, one after another, twenty, forty, seventy pairs of hands come down. And all of the sheets of the Hill lift, and breathe, and settle, like the feathers of something that is about to turn over.
@quest ninetimes 3

=== c6.nine3
@face brindlefold n
* There is one fold left.
* It is right in the middle, low down, next to the door. It is a small one. It is crooked. Somebody did it when they were not very tall. Brindle has got her hand on it.
brindlefold: Eighty-one. This one is mine. I should have told you. I have told you everything else.
? What is it?
- You did not do it in the spring.
  brindlefold: No. I did it on a Tuesday. I was nine.
- Tell me.
  brindlefold: I had better. I have told it to the wall, and the sea, and a goat.
brindlefold: I asked, you know. "What is in the hill? What is in the hill?" Every day. I had a whole tin of biscuits under the bed. And one day I thought, well, if THEY will not tell me. So I came up here by myself, and there was a gap. Just here. And I put my mouth to it, and I said: "Hello. Is there somebody in there?"
@wait 1
brindlefold: And it said, "Am I doing it right?"
* The wind has gone down. Nobody in the whole ring is making a sound.
brindlefold: It was so POLITE. I had wanted a dragon. ...And I did not say anything. I did not say yes, and I did not say no. I took hold of the edge, and I folded it over, and I shut it. And I ran home. And I never asked anybody anything again.
brindlefold: They were all so pleased with me. I have been good for fifty-two years. I went to Lilymarsh to be good. I think that I would have gone to the moon.
? What do you say?
- You were nine.
  brindlefold: Yes. I have tried that one. It works until about four in the morning.
- You came back.
  brindlefold: I did, did I not? The long way.
* She kneels down. Her knees crack. She puts her face close to the small, crooked fold, and she gets hold of it with the tips of her fingers.
brindlefold: Hello. It is me again. I am sorry that I was so long. I have thought of what I want to say.
* She unfolds it.
@sound unfold
@shake 2
@picture ninehill
* It goes up like a flock of birds. All of it. A thousand springs, sheet after sheet, white and grey and yellow and brown, up into the light, turning over and over. It comes down for a long time, over the heather, over eighty people with their faces up and their mouths open, as if they had never seen snow.
* When it is over there is still a hill there. But it is a different shape. It has got a shoulder.
@picture none
* And the door in front of you has come unstuck. It swings. It does not swing far. There is something in the way.
* "Mind the door, please," says somebody. They are quite low down. "It does not shut. That is me."
@done ninetimes
@quest paperrock

=== c6.cobble1
@face cobble s
* It is a pebble. It is about as tall as your knee, and as round as a bun, and it is sitting in the gap of the door. It has got moss on one side. It is looking at you as if you were somebody who was expected, and not even very late.
cobble: Hello. You are letting the warm out. That is all right. I think that it can go out now.
? What do you say?
- Who are you?
  cobble: Cobble. I am the doorstop.
- How long have you been sitting there?
  cobble: What year is it? ...No. I would not know what to do with that. A good while. I had no moss when I started.
pip: Somebody put you there? To hold it open?
cobble: Nobody put me. They were shutting it. I was outside, playing. And I thought: he will want some air. So I sat down. They pushed, and they pushed, and they could not make out what it was. And then it was supper time, and they went home.
* It thinks about it.
cobble: I did not know that it would be a thousand years. I thought that it would be until bedtime. But it is not the kind of thing that you can stop in the middle.
* Brindle has sat down on the ground, rather suddenly. She looks at the gap. It is as wide as a hand.
brindle: He could BREATHE. That is how he has... It was you. All that time. We kept him in, and you...
cobble: It is a good door. It just does not know when to stop. He is my dad. He is in there, doing the game. He is very good at it. I can hear that he is good at it. I never liked to shout, in case it put him off.
snips: Are you ANGRY? You could be. I would be. I would be all POINTS.
cobble: I did try that. It was about the third winter. It makes you very hot, and then it makes you very tired, and I still had to hold the door. So I thought that I would just do the door.
? It gets up.
- Would you like to come with us?
  cobble: In? Oh, yes. I have been nearly in for such a long time.
- We are going to go and wake him.
  cobble: Good. I know the way. I have heard all of it.
cobble: Only, somebody would have to do the door.
gusset: Nobody has to do the door, my love. It does not need holding. What it needs is a screwdriver.
* Sister Gusset takes it off its hinges. It takes her about a minute. She leans it up against the Hill. Cobble looks at the place where the door was. It looks at it for quite a long time.
cobble: ...I never thought of that.
@join cobble 28
@set cobblein
@heal
@toast Cobble is on your team. Choose who walks with you in the menu, under Party.
@next paperrock

=== c6.hill1
@title Inside the Hill
* It is light in here. It comes through the walls. They are paper, hundreds of sheets, one behind the other, and somebody has written on some of them, and somebody has drawn a small cat.
* And there is a red thread. It comes in through a hole as round as a coin, high up, where the drill went in, and it has split up into a hundred threads, and they have gone everywhere, as ivy does. There are things in here, and it has got hold of them.
brindle: Those are the wardens. They are only paper. They were told to keep people out, and they have done it very nicely for a thousand years, and now something has told them to do it HARD.
cobble: The walls turn over. You take the corner, and you pull. When one opens, another one shuts. I have listened to it a lot. It goes "fwump".
@if q:paperrock=1
@next paperrock
@end
=== c6.firstpage
* A book on a stand. It says: "FOR THE SISTERS. To go ON, turn the page. To go BACK, turn it back. You can not have both at once. Nobody can. N."
=== c6.tally
* Somebody has made small marks on the wall, in fives. It starts very neatly. There are three thousand, two hundred and eighty-five. Nine years. Then there is a big one, and it says: "LAST SHEET TODAY. I do not want to go home."
=== c6.hill2
@title Among the pages
* You can hear him now. You do not have to put your ear to anything. It goes in, and every page in the place leans inward. It goes out, and they all lean back.
cobble: There are three here. Each of them shuts something that you wanted. I used to try and work it out, in my head, when it was raining.
pip: Did you do it?
cobble: I got it in about two hundred years. But I was not rushing.
=== c6.ninefoldnote
* "He asked me today if Scissors had been in. I said that he was busy. He said, 'Tell him I shall not be long.' N." Something has been spilt on it. It was not tea.
=== c6.listen2
* You stand still. It is not only the breathing. There is a voice in it, very low, and very slow, like a cart on a road a long way off. It is counting. It is somewhere in the three hundred millions.
=== c6.hill3
@title The middle of the Hill
* There is one page left. Nobody has turned this one since the day that it was put there. The corner is as good as new.
@if q:paperrock=2
@next paperrock
@end
cobble: He is behind that one. Could I go last? I have thought about it a lot, and I want to be able to see it properly.
=== c6.lastpage
* "Here is where he is. If you have come as far as this, you know what we did. He will not hurt you on purpose. But he is asleep, and he is very big, and he has been told not to let anybody move him. Mind your head. N."

=== c6.stone1
@cam stone
@song none
* It is as big as a chapel. You think for a moment that it is empty, and that there is a large grey rock in the middle of it. And then you see that the rock has got a hand.
* He is lying on his side, with his knees up. There are still sheets on him, grey ones, the oldest of all. His eyes are shut tight, as you shut them when it is a game. His lips are moving.
stone: ...three hundred and fifteen million... four hundred thousand... and six. Three hundred and fifteen million... four hundred thousand... and seven...
* The red thread is in here too. It has gone all the way round him, dozens of times. And it has not taken hold. It lies there on the stone, and it does not know what to pull. He does not want to hurt anybody.
brindle: There is nobody making him do it. There never was. There was only us.
cobble: Dad?
* His breath catches. The counting stops. A hand comes up, very slowly, with the whole of the dark behind it. He does not open his eyes.
stone: No... moving me. I am... winning.
@cam me
@battle stone

=== c6.stone2
@heal
@song none
* He goes down on his elbow. The floor jumps. And he still has not opened his eyes.
* He puts one hand behind his back.
stone: One...
* He lifts his fist. It is as big as the door of a church. He holds it up over all of your heads, and it shakes.
stone: Two...
pip: That is not a punch. That is not... he is PLAYING! He is still playing it! It is the GAME!
* You have got your hand on your sword. You are going to stand in front of them. You are the one who does that. But somebody has already walked past you.
@picture handgame
* It is Brindle. She is sixty-one, and her hat is not on straight. She walks right up, until she is under it, and she looks about as big as a thimble. She rolls up her sleeve.
* You know what beats a fist. Everybody knows. You hold out your hand, flat. Paper covers rock. Her family has held out a flat hand to him for a thousand years.
stone: ...Three.
* And she puts out two fingers.
brindle: Scissors. ...Oh, look at that. You have won, dear.
@wait 2
* Nothing moves. There is only the big fist, and the small hand in front of it, with two fingers out, and it is not shaking at all.
brindle: You were doing it right. You were doing it right the whole time. We were not. It is finished. You can stop now. You can open your eyes.
* He opens them.
* They are grey, and they have got bits of gold in them, like a stream. They look at the fist. They look at the two fingers. They go over it again, slowly, as you do when you are afraid to have counted wrong.
stone: ...Did I win?
? Everybody is looking at you.
- Yes. You won.
  stone: Oh, good. ...Oh, GOOD. It was a very long one.
- You won a thousand years ago.
  stone: Did I? ...I did think that it had gone quiet.
@picture none
* And then his whole face goes, like a cliff after rain. Brindle has got both arms round one finger. She is saying it over and over, and it is not a word. It is only a noise that you make to somebody.
cobble: Hello, Dad.
stone: ...You have got smaller.
cobble: You have got bigger. I held the door.
* He thinks about it. It takes some time to get there.
stone: There was... a draught. All the time. Down by my feet. It was so nice. I thought that somebody had forgotten to shut it.
cobble: No. Nobody forgot.
@shake 3
@sound thud
stone: I think that I would like to get up. Could everybody go outside? I do not want to... I am a bit stiff. I might do it wrong.
@fade black
@wait 1
@set risen
@done paperrock
@quest yourturn
@warp wold2 66 42 n
@picture stonestands
@fade in
* It takes him most of the morning.
* First there is a hand, and then there is an elbow. Then he rests, and somebody brings soup. Then the whole of the north of the sky goes dark, and there is a good deal of earth, and quite a lot of sheep who had not been told. And then he is sitting up, with the clouds round his ears, and blinking.
stone: It is all still HERE.
* Nobody knew what to say to that. So Sister Crimp said, "Mind the washing, dear."
@picture none
@heal
@sound fanfare

=== c6.woldafter
@title The Grey Wold
* Where the Hill was there is a hollow, and it has got a shape. There is a place for a head, and a place for a shoulder, and two places for the knees. There are some small green things coming up in it already.
cobble: He has gone to sit by the town. He asked if he was in the way. He can not do walking yet. He did it sitting down. There is a sort of a... groove.
snips: I have been thinking about what he said. He said, "Did I win?" And nobody was ever going to TELL him. I do not think that I like games where only one of you knows that it is one.

=== c6.opendoor
* It is the door. Somebody has stood it up in the middle of the moor, in its frame, all by itself, and it is open. There is a stone in front of it so that it stays like that. It is a different stone.
=== c6.dartafter
dart: I am planting things. That is his elbow, and this will be foxgloves. Somebody asked me if I would like to. Well, I asked myself. I said yes.
=== c6.sheep4
* It is grazing in the place where his head was. It looks up at you. It looks as if it had had a much better idea than anybody else.

=== c6.townafter
@title Stoneroot
* The first thing that you see is that the walls are straight.
* The second thing is that there is a mountain on the common, and it is waving to you. It is only waving with one finger, because there was some trouble with the chimneys.

=== c6.stonetalk
@cam 31 9 0.84
@if q:yourturn=1
@face me n
* He is sitting with his knees up, and there is a flock of sheep asleep in the crook of his arm. He has got his left hand flat on the ground, as you hold a sheet of paper still for somebody who is drawing.
stonesits: Hello. It is you. You have got a... I saw you when you were all very small. You still are. That is nice. I can keep track of you.
? What do you say?
- How are you?
  stonesits: I am stiff. I am hungry. My arm has gone to sleep. It is all LOVELY. I had forgotten that there is so much of it.
- What are you doing with your hand?
  stonesits: Holding it. The ground. It jumps, when people are frightened, did you know that? That is what I do. Somebody draws, and somebody cuts, and somebody has to hold it still. It can not be cut where I have got my hand.
stonesits: They told me. The small one with the grey plaits told me. She told me all of it. She went on for an hour. She did not leave out any. She asked me if I was angry.
? Are you?
- Are you?
  stonesits: I do not know yet. I am quite slow. I think that it may be coming. I said to her, can you come back on Friday, and ask me then? And she said that she would come back EVERY Friday.
- You would be right to be.
  stonesits: I think so too. I think that it will be a big one. I thought that I would have it out on the moor, where there are not any houses.
* He looks over your heads. He looks at the road, and at the moor, and behind the moor. It is a long, slow look, and it gets to the end, and then it starts again from the other side.
stonesits: Where is Scissors?
* Nobody says anything.
stonesits: He is always early. He is always FIRST, he runs in, and he says, "Have I missed it?" Paper, now, Paper has just gone flat somewhere. I can feel Paper. We are all sitting on Paper. But I have been listening, and I can not hear him. It was always... snip, snip, snip. When he is thinking.
snips: He is in the Tin Mountains. He is the... they call him the Emperor.
stonesits: ...SCISSORS? But he can not even say good morning to a postman.
? You tell him.
- Tell him about the cutting.
  * You tell him. The wood, and half a city, and the sea. You tell him nine years of it. He does not say a word. Under his hand the whole of the moor has gone quite, quite still.
- Tell him about the letters.
  * You tell him. A hundred thousand of them, and every one says HOW ARE YOU. He does not say a word. Something the size of a cartwheel runs down his face, and it lands in the horse trough.
stonesits: He thought that we had gone.
stonesits: He thought that we had both just GONE. And I was HERE. I was only here. I was lying down. He came, you know. Somebody came, and they said "Good morning, hill." Somebody with a small voice. And I did not say anything. I was not ALLOWED to. I thought: that sounds just like... and I thought, no moving. I am winning.
@shake 1
* He puts his other hand over his eyes. It gets dark in Upper Lane.
cobble: I said good morning back. I do not think that he heard. I am quite low down.
stonesits: ...I can not go. I can not do walking. If I take my hand away, it will be cut. But you could. You are going there. You have got the look. Would you take him something from me?
stonesits: Tell him that it is my turn.
? What does that mean?
- Will he know what that means?
  stonesits: Oh, yes. It means: do not go home yet.
- I will tell him.
  stonesits: Say it just like that. "It is your friend Stone, and he says, it is my turn." ...You might say that I am sorry that I am late.
@next yourturn
@else
@if q:yourturn
stonesits: I have been counting sheep. I thought that I would try counting something that MOVES. It is so much better.
@else
@if q:cobblewalk
stonesits: Is that small one going for a walk? By itself? ...Good. That is good. Tell it to look at the top of things. I never did. I always thought that I would see them later.
@else
? Talk to him?
- Play one round?
  stonesits: With ME? Oh. Yes. Yes, please. I have got a new one. I can do all three now.
  @rps stonesits
  @if rps.win
  stonesits: You won! Well done! ...Look at that. It does not hurt at all. I told her so.
  @else
  @if rps.draw
  stonesits: The same! That is the best one. That means that we go again.
  @else
  stonesits: I won! ...Shall we stop there? I do not mind stopping. I just like to be asked.
  @end
  @end
- Is it Friday yet?
  stonesits: It was. She came. I shouted for a bit. It broke a window. And then she cried, and I cried, and somebody brought soup. She is coming again next week. I do not think that I shall need to shout for so long.
@end
@end
@end

=== c6.turn2
@face tockletter s
tockletter: Post. For. Snips. By hand.
* Snips looks behind them, to see if there is another one.
snips: For ME? I have never HAD one. Who would write to... oh.
* It is very good paper. It is so white that it is nearly blue. And it has been opened, and shut, and opened again. There is a blot on it, and somebody has tried to cut round the blot, and that has made it worse.
snips: You read it. I have got something in my screw.
* You hold it up. It is the same hand that signs the orders. But it has been pressed down very hard, as if the pen had been trying to get away.
* "Dear Snips." That has been crossed out. "To whom it" That has been crossed out as well. "Dear Snips, with your friends, in the rain."
* "Thank you for your letter. I have begun this eleven times. I do not get letters. I send them. Your star has eight points, and one of them is longer. I measured it. I was going to put it right. I have not put it right."
* "You ask if I am well. I do not know what people say to that. I have got a cold, I think. I am cold. There is a lady here, and she asks me as well. I am going to keep both of the lamps on."
* "I used to know a joke. It is about a pond. There were three of them, and they went for a walk, and there was one lily pad. I know that it is funny. I remember that everybody laughed. I have been trying for nine days to remember how it ends. I think that somebody was wet."
* "I have told Rust to stop. I did not know. I did not know where he was. I said good morning to it. I SAID GOOD MORNING TO IT."
* And then there is nothing, for about half a page. And at the bottom, in the corner, very small: "Is he all right? You do not have to write back. S."
@wait 1
? Nobody knows where to look.
- He signed it S.
  snips: He did not put the E. He always puts the E.
- Snips? Are you all right?
  snips: He MEASURED it. And he did not put it right.
* Snips takes the letter. They fold it up, very small, and it is not at all straight. They undo their screw, and they put it in behind, where it is warm, and they do the screw up again.
@give emperorletter
snips: I know what I think now. You know when I asked you, what if I like him? I do not think that it is an "if". I think that he has to STOP. And I think that I like him. I did not know that you could have both of them at once.
cobble: I know how it ends. The joke.
* Everybody turns round.
cobble: I was THERE. ...But you can not write it down. It does not work if you write it down. Somebody has to go and tell him.
tockletter: There is. A road. North. I have been. To the gate. I have never. Been in.
@next yourturn

=== c6.last
@chapter 6
@face brindlehand s
* She is sitting in the middle of his hand. He does not seem to have noticed. He has gone to sleep. It is a different kind of asleep. You can tell. Now and then he moves.
brindlehand: Sit down, dear. There is a good place by the thumb. It is quite warm.
? You sit down.
- How was it?
  brindlehand: He asked me my name. I had thought of everything that he might say. I had been through them, one after another, for fifty-two years. And he said, "I am Stone. What is your name?"
- Did the sisters talk to you?
  brindlehand: Talk to me? I can not get them to STOP. Basting has asked me eleven questions since breakfast. One of them was about my knees.
brindlehand: I thought that it would feel like putting something down. It does not. It is more like when your foot has been asleep. It is dreadful. I should not like to be without it.
* She has got the old crown on her knee, one sheet, both sides. She smooths it out. She begins to fold it, and then she stops, and she looks at it, and she folds it in a different way. It is not a crown. It is a small boat.
brindlehand: There. I never could do a crown. Now, listen to me. I am coming with you. I know that you were going to ask me if I would rather stay. I have got a home, and it has got eighty people in it who can talk. So now I can go somewhere.
? What do you say?
- I was going to ask.
  brindlehand: I know that you were. You are a good boy, or girl, or whatever it is that you are. I never asked. I ask now. What would you like to be called?
  me: {me}.
  brindlehand: Well. That was easy.
- I am very glad.
  brindlehand: So am I. I have packed your socks.
brindlehand: It is his own city, and it is all tin, and it is full of people who were told to sit up straight. And there is a nice girl in it, in green shoes, and she went there all by herself, because she thought that it would be more polite. I did not care for that letter. He sounds so...
? What?
- Sad?
  brindlehand: Frightened. It is worse. Sad people sit down. Frightened people get hold of things.
- Lonely?
  brindlehand: Yes. And he has got a guest now. I have been alone for a long time too, dear. I know what I would have done if somebody had come to tea. I would have locked the door.
* Behind you, far away, the last sun has got on to the tops of the Tin Mountains. They are very straight. They look as if they had been cut out.
@fade black
@song none
@picture farthursday
@fade in
* A long way away, in the mountains, there is a room with two lamps in it.
* There has been tea. There are two cups. One is the size of a cup, and one is the size of a well. Somebody has cut the crusts off the sandwiches, so exactly that you could rule a line with them.
* The Queen has put on her coat. She is saying that it was a lovely talk. She is saying that she will really have to be getting home, because they worry. She is saying that she will come again on Thursday.
* Nobody answers.
* She says it again. She is smiling. She has got her hand on the handle of the door, and it is a very big door, and she has just found out something about it.
* Behind her somebody has got up. He has gone to the table. There is a drawer in it. He does not want to open it. You can see that he does not. He has got his back to her, and his shoulders are up round his ears.
* It is only a small reel. It is red.
* He always does this when he is frightened.
@wait 1
@fade black
@picture none
@done yourturn
@set ch6done
@warp stoneroot2 31 16 s
@fade in
@end ch6
@quest gatetop

=== c6.vesper
vesper: You are very welcome here. Supper is at six. If you should want anything in the night, you have only to lie there quietly, and somebody will wonder about it.
=== c6.vesper2
vesper: Good morning. Did you sleep? I thought that I heard somebody in the passage. I expect that it was the wind.
? What do you say?
- You were awake too.
  vesper: I am ninety, dear. I am always awake. It is the only time that it is quiet.
- It was Brindle.
  vesper: Yes. She walks on the outsides of her feet. She has done it since she was six, so as not to be heard. Everybody always heard.
=== c6.vesper3
@if d:ninetimes
vesper: I have left my door open. It bangs. I have been lying there, listening to it bang. I do not know why I ever shut it.
@else
vesper: I have come out. I can not stay in there. Somebody has to see to the bread. I am not going to talk about it. Would you pass me that knife? ...How deep is the drill?
@end
=== c6.vesperafter
vesper: I went up last night with my candle, out of habit, and there was no hill. There was a very large ear. He said, "Is it you? You are the one with the songs." I said that I was. He said, "You can come in the daytime, you know. I am not doing anything."
? What do you say?
- What did you sing?
  vesper: I did not. He did. He knows all of them. He has got every one of my wrong notes.
- And will you?
  vesper: I have put my coat on the hook, and it is DRY. I do not think that it has ever been dry before. It has gone quite stiff. It looks surprised.
=== c6.crimp
crimp: Mind the step. Mind the pan. Mind the... no, that one is meant to be on fire.
=== c6.crimpbed
crimp: It has come down to breakfast. The bear. It came all that way to say thank you. It had nine bowls. It wiped its FEET.
=== c6.crimpafter
crimp: He LIKES carrots. He likes them raw. He had a field of them. I said, "Is that all right? Is it too plain?" And he said that nobody had ever asked him what he would like. I had to go and look for an onion.
=== c6.gusset
gusset: Folding room. If you have got anything that is flat, and does not want to be, you bring it to me.
=== c6.gusset2
gusset: I have washed that table four times. You can still see where it lay. It has left a shape, like a star with too many points.
=== c6.gussetafter
gusset: Eleven yards of it, and it makes forty-one shirts, and a tent, and there was a bit over. I made a duck. I have put it on the gatepost. I did not ask anybody.
=== c6.tab
tab: Why is it called a folded lily if it is a picture of an unfolded one?
=== c6.tabafter
tab: I asked him EVERYTHING. I was there from breakfast until they carried me home. He knows why it is called a Wednesday. He said, "That is a good one, ask me another." Nobody gave me a biscuit at ALL.
=== c6.hem
hem: Oh, it is you. I got in by the night coach. Brindle does not know yet. I am in here, looking at the candles, until I can think of what my face should be doing.
=== c6.hemafter
hem: It goes up, and then it comes down, and then it stops. I never once got to the stop before. We used to just go round again.
=== c6.basting
basting: I sit here. I have always sat here. Sister Dart sits over there. I do not know if it is on purpose.
=== c6.bastingafter
basting: I asked the baker how much flour was. I have been buying flour from him for thirty years. It is much cheaper than I thought! I had just been giving him things!
=== c6.tuck
tuck: I am only saying good morning.
=== c6.tuckafter
tuck: She had it out on the line today. In the sun. Everybody went past it. And everybody said, "Is that your coat, Mother?" And she said, "Yes."
=== c6.dart
dart: This is my bed. It is by the door. There is a draught. Nobody has asked, so I thought that I would mention it.
=== c6.dartafter2
dart: I moved my bed. I asked if anybody minded. Three people said, "I have always wanted that one by the door." Can you believe it? They LIKE a draught.
=== c6.hookslook
@if d:eightybowls
* Nine hooks. There are seven lanterns, and there is a small piece of paper on number four. It says FIRE. Somebody has looked at it. Somebody has straightened it.
@else
* Nine hooks, and seven lanterns. They are numbered. One of the empty ones has been polished until you can see your face in it. It is number four.
@end
=== c6.coathook
@if d:ninthhook
* A coat, and a small lamp. The coat is dry. Somebody has sewn a second button on, and somebody else has put a pair of gloves in the pocket, and a third person has put in a biscuit.
@else
* This is the ninth hook. There is a very small lamp on it, and a coat. The coat is wet. There is a little puddle under it, and somebody has put down a saucer, and has not said anything.
@end
=== c6.beans
* A row of beans. They have been tied up with exactly the same knot, eighty times. One of them has got out, and is doing something quite different on its own, over by the wall. Nobody has touched it. Somebody has watered it.

=== c6.bed1
@face crimp s
crimp: Well, now that it is morning. I am not asking you anything. I am only mentioning it. There is a bear in the good bed.
? What do you say?
- A BEAR?
  crimp: Shh! It is asleep! It came in on Monday, by the kitchen door. It wiped its feet. It went straight up the stairs, and it got in, and it gave such a SIGH. Nobody liked to say anything.
- I did wonder about the snoring.
  crimp: We all did. Nobody has liked to bring it up. Sister Dart has slept in the bath since Tuesday.
crimp: We have been sweeping round it. But it can not be right, can it? A bear has got a place of its own. It must be dreadful there, if it came HERE. It was so TIRED, poor love. It had dust on its eyelashes.
pip: Somebody has moved into its cave. I bet you. I bet you that it is somebody with a drill.
crimp: If you should be going down by the south-west... it has got a mat. And if you were to bring me some heather, then I could do it a proper mattress. Six good bunches. Stone floors are no good to anybody's back.
@quest goodbed
=== c6.bearbed
* It is under the blankets, right up to the ears. It has got one paw under its cheek. It is snoring in B flat.
=== c6.bearshut
* It is a cave, with a mat. The mat says PLEASE WIPE YOUR FEET. Somebody in there is hammering. They have not wiped their feet.
=== c6.bd
* "We were only told to drill where it was quiet," says one of them, and he looks at the string in his hand. "It was very quiet. There was a bed. It was still WARM." He goes rather red.
* They take their lamps down. One of them stops, and goes back, and shakes out the mat.
=== c6.bed2
@take heather 6
* There is heather all over the dormitory. Sister Crimp has sewn it up, in a sack as big as a cart. That is the easy part. Eleven sisters are looking at you from behind the door.
? Wake it how?
- Very gently. Touch its paw.
  * You touch it. The paw shuts on your hand. It is not hard. It is only the way that you would hold on to somebody in the night.
- Tell it that there is breakfast.
  * One ear comes up. Then the other one. Then, a good while later, an eye.
bearbed: ...Is it still going on?
me: No. They have gone. It is quiet.
* It listens. It listens with the whole of its face. You can see it getting ready for the next bang, and there is not one.
bearbed: Oh. ...I did not want to be a bother. I only needed to lie down somewhere for five minutes. Is it still Monday?
crimp: It is not, love. But you come down whenever you like. There is always one over.
@done goodbed
=== c6.bearhome
bearhome: It is a very good mattress. It smells like being outside. I have got a visitors' book now, look. You can be the first.
* You write your name in it. It reads it, and it goes and puts the kettle on. There is no kettle. It has been saving up.

=== c6.why1
tab: Nobody in this house knows ANYTHING. I asked nine people a question, and I got eight biscuits and a hymn.
? Which question?
- What did you ask?
  tab: I made a list. Look. It is in crayon. Number one. Why do we put one bowl over. Number two. Why does everybody go quiet at ten o'clock. Number three. Why do all the houses in Stoneroot lean.
- Perhaps they do not know.
  tab: Then why do they not say "I do not know"? That is a perfectly good ANSWER.
tab: You are big, and you have got a sword. They might tell YOU. I need three. I only need three, and then I will know that it is POSSIBLE.
@quest why
=== c6.whywait
tab: The bowl is Sister Crimp. The ten o'clock is Mother Vesper. The leaning is a lady in Stoneroot who builds walls. Do not take a biscuit. It is a TRICK.
=== c6.wy1
me: Why is there always one bowl over?
crimp: Would you like a... oh. No. You are not going to take a biscuit. I can see that you are not.
* She puts down the spoon. She picks it up. She looks at the back door.
crimp: I do not know. There. I do not know why. I have done it for thirty-six years, and the one before me did it for forty, and I asked her, and she gave me a bun. And I have given Tab a bun. Oh, dear. I have turned into the BUN.
@set wy.1
@count whys
=== c6.wy2
me: Why does everybody go quiet at ten o'clock?
* Mother Vesper is buttering a piece of bread. She goes on, right out to the edges.
vesper: Who wants to know?
? What do you say?
- Tab.
  vesper: Ah. Yes. I wondered when that would be.
- I do.
  vesper: No, you do not. You are asking it on behalf of somebody who is about so high.
vesper: At ten o'clock, if it is very still, and you happen to be awake, you can hear somebody singing. It is a long way off. Everybody lies there, and they listen, and they all think that they are the only one. You may tell Tab that. It is quite true.
? What do you say?
- Who is it that sings?
  vesper: That is a different question, dear. You only had the one.
- It sounds lovely.
  vesper: It is a little flat, I believe. On the low ones.
@set wy.2
@count whys
=== c6.wy3
me: Why do all the houses lean?
plumb: HA! Why do they LEAN! I have been waiting forty years for somebody to come and ask me that! Sit down! No, do not, that wall is not safe!
plumb: I do not KNOW! That is what is so dreadful! I build them straight! I put the string on them, and the string is straight! And in a year they have all gone over to the north-west, like a lot of old ladies trying to hear what the next table is saying!
* She stops. She looks at the wall. She looks along it, to the north-west.
plumb: ...What is over there?
@set wy.3
@count whys
=== c6.why2
* You tell Tab. Number one, she does not know, and she was very nearly crying. Number two, somebody sings. Number three, they are trying to hear something.
* Tab writes it all down, with the tip of their tongue out. It takes a long time.
tab: Those are all the same one.
? What do you say?
- What do you mean?
  tab: The bowl is for somebody. And the singing is TO somebody. And the houses are listening to somebody. It is the same somebody. ...It is a really good hill, is it not?
- I think so too.
  tab: I thought that it was only me. ...Nobody gave you a biscuit, did they? It must be because of the sword.
tab: You can have my list. I know all of it now. I am going to do a harder one.
@done why

=== c6.hook1
tuck: I am not asking. Good sisters do not. I am only telling you what is on the ninth hook.
? What is on it?
- What is on the ninth hook?
  tuck: A coat. I am glad that you asked. I did not.
- I am listening.
  tuck: It is a coat. That is all.
tuck: And every morning it is wet. It has not rained up here for a month. And there is heather on the hem, and there is candle wax on the cuff. And there is a small lamp, and the candle in it is always a new one, and it is always burnt right down.
tuck: I am only saying. There is somebody in this house who goes out every night, all by themselves, on the moor, in the dark. And I lie there, and I hear the latch. And I have never said, "Who is there?" And I have never said, "Take a scarf."
* She looks as if she had run up some stairs.
tuck: You go about. Out on the moor. If you should see anything. I would only like to know if they are WARM.
@quest ninthhook
=== c6.hookwait
tuck: It was wet again this morning. I put a saucer under it. I am only saying that it drips.
=== c6.cc1
* A drop of candle wax, on a stone. It is round and white. There are others, if you know how to look, one every ten steps, all the way up the path. Some of them are so old that there is moss on them.
@set cc.1
@count coatclues
=== c6.cc2
* A walking stick, pushed into the ground next to the wet place, for next time. There is a groove in the top, just the width of a very small hand. The last foot of it is worn quite away.
@set cc.2
@count coatclues
=== c6.cc3
* A stub of candle, and a hairpin, and a spoon. The path ends here. There is nothing else up here at all. There is only a place to sit, and it is facing the wrong way for the view.
* Somebody has scratched lines in the stone, in the lee of it. They are not days. It is a list of songs. Most of them have got a small cross next to them, and "he liked that one".
@set cc.3
@count coatclues
=== c6.hook2
* You do not know how to begin. So you put the spoon down, on the table, next to her bread.
vesper: ...Ah. I had wondered where that went.
? What do you say?
- Somebody is worried that you are cold.
  vesper: Are they? Who? ...No. Good sisters do not... oh, what nonsense. WHO?
- It is a long way, in the dark.
  vesper: It is eleven hundred and four steps. It was nine hundred, when I was fifty.
me: Sister Tuck. She hears the latch. She has never liked to say.
* She sits there, with the butter knife in her hand.
vesper: I thought that nobody knew. I have been so quiet. I have been coming in with my shoes in my hand for fifty years. And she has been lying there, all that time, wanting to give me a SCARF.
vesper: Is that not the silliest thing that you ever heard? There are eighty of us. We have all been lying in a row, in the dark, and being careful not to wake each other up.
* She takes something out of her pocket, and gives it to you. It is only the end of a candle.
vesper: You may tell her that I am warm enough. No. I shall tell her. I shall go and say it with my own mouth. Would you move that chair, dear? I have not done this before.
@done ninthhook

=== c6.look1
basiliskfree: They are all so NICE about it. The one in the scarf came back, and he brought me a cake. He put it down, and he walked away backwards. Everybody walks away backwards.
? What do you say?
- They are a bit nervous.
  basiliskfree: I know. I would be. I AM. I have never even seen my own feet for longer than a second. I might go off.
- It was a nice thought, though.
  basiliskfree: It was carrot. It was lovely.
basiliskfree: Do you know how many people I have seen? Hundreds. And it was always the same face. It was this one.
* It does the face. It is somebody who has just seen a Basilisk.
basiliskfree: I would so like to see another one. Just one. I would like to see what somebody looks like when they are bored. Or when they are eating an egg. But I can not ask anybody to do THAT.
pip: We can ask. Asking is free.
@quest lookatme
=== c6.lookwait
basiliskfree: Do not go to any trouble. If they say no, I would quite understand. I would say no.
=== c6.fa1
pebbledash: Would I like to be LOOKED AT? By the Basilisk? So that I would be a statue, of me, life size, with every hair on it, and a REALLY good nose?
* Pebbledash thinks about it for a good deal longer than you would like.
pebbledash: ...No. No, it would be showing off. But would you ask it if it does sheep?
@set fa.1
@count facesasked
=== c6.fa2
doze: I do not see that it would make any difference. I could be a statue now. I could have been one since... Tuesd...
* You wait. Nothing else comes out. There are things that you can not turn to stone, because there is nothing there to notice.
@set fa.2
@count facesasked
=== c6.fa3
clink: It looks at people? And then they are stone? What, all of them? Every time?
* The hammer stops. It is the first time that you have seen it stop.
clink: Has anybody ever asked it if it has to be the one who is doing the seeing? Because that is what it will be. It is not in its EYES. It is in when they meet. I have made a great many locks. It takes two halves.
clink: Here. Smoked glass, out of a pit lamp, two bits. I will put some wire on them. Dark enough to look at the sun with. And then, if it likes, it can come and look at me first. I do not look back. I never have. It will be quite safe with me.
@give darkglass
@set fa.3
@count facesasked
=== c6.look3
@take darkglass
* You have to put them on for it. It can not see to do it itself. It is shaking so much that the whole quarry is rattling.
basiliskfree: Are they on? Is anybody in front? Is it only YOU? You are very brave. You are very stupid. All right. All right. I am going to. One, two...
* It opens its eyes.
* They are green, and gold round the edges, and as big as plates. They are really very nice eyes. They look at you. Nothing goes hard. Nothing goes grey. You scratch your nose.
basiliskfree: ...You have got SPOTS.
? What do you say?
- I have always had them.
  basiliskfree: Nobody ever SAID. And it goes up at the corner! When you... do that again! What is that?
  me: I am smiling.
  basiliskfree: It is so much BETTER than the other one.
- So have you. Look down.
  * It looks down. It sees its own feet. It sees all of its own feet, one after another, and its tail, and a feather, and it does not say anything for quite a long time.
basiliskfree: Clink is coming up on Sunday. I am to bring the cake. I am going to look at somebody eat a whole SLICE.
@done lookatme
=== c6.lookafter
basiliskfree: Did you know that they all BLINK? Every one of them! All the time! It is so that they do not wear out!

=== c6.penny
penny: Help yourself. No, really. There is a price on it, because people get upset if there is not.
? What do you say?
- You are Tuppence's cousin.
  penny: Oh, you have met them! Are they still talking about me? They used to ring a bell when I came in. I gave away a cart once. It had been THEIR cart. I said, "He needed it," and they all went and lay down.
- What do you sell?
  penny: I do not like to call it that.
@shop penny
=== c6.penny1
@face penny s
penny: You look warm. Are you warm? Have a mitten. Have two. I have got forty-one, and not one of them has got a friend.
? Why not?
- What happened to the other ones?
  penny: Somebody takes them. In the night. I do not MIND. I leave the door on the latch. But they never come in and say hello, and they never take anything that fits.
- Is somebody stealing from you?
  penny: You can not steal from me, dear. I have tried to explain it to the constable. By the time that it is gone I have already given it to them.
penny: It is always one mitten, one sock, one ear of a hat. And I think to myself, there is somebody out there, and they are cold, and they have got a very odd number of feet. And it WORRIES me. I would do them a proper set. I have got the wool. I would only need to know how many.
@quest pennygives
=== c6.mit1
* A red mitten, on a wall. It has been put there quite carefully, with the thumb up. There is a smell of wet stone.
@set mt.1
@count mittens
=== c6.mit2
* A sock. It is a baby's one. There is a scratch next to it in the rock, with three claws. It looks as if somebody had tried it on, and had been sorry.
@set mt.2
@count mittens
=== c6.mit3
* Half of a hat. It is on the head of a standing stone. Whoever did this stood back afterwards, to look, and then came back, and made it straight. You can see where they stood. And there are steps, going up.
@set mt.3
@count mittens
=== c6.gargs
@sound snap
* The thread goes. Three gargoyles sit down in a row, on the edge of the crag, and they put their wings round each other. They are made of papier mâché, and it is blowing a gale.
goylefree: We used to be on the front of the Hill. Up at the top. We were to frighten people. And somebody came with a string, and said that we could do it better over here.
goylefree: We did not take them for US. It was for THEM. Look at them all. They have been standing out here in the wind for a thousand years, and nobody has ever...
* You look. There are standing stones, all over the top of the crag. Every one of them has got on a sock, or a mitten, or one ear of a hat.
pip: They are ROCKS.
goylefree: Well, yes. But what if they are somebody?
* Nobody laughs. A week ago you might have.
=== c6.goylechat
goylefree: She came up. The mitten lady. She has measured everybody. She is doing that big one a cardigan. She says that it wants a pocket.
=== c6.penny2
* You tell her. You have to tell her twice, because the first time she has got something in her eye.
penny: For the STONES. They were giving them away. They had nothing at all, and they went out in the night, and they got it, and they gave it away. Oh, I want to meet them. I want to adopt them. How many stones?
me: Eleven. One of them is quite big.
penny: I shall start tonight. And you will have this, and I do not want to hear a word about it. It is my lucky one. It was the first penny that I ever had.
? What do you say?
- What do I owe you?
  penny: A penny. ...Oh, your FACE! I have waited my whole life to do that one!
- I can not take that.
  penny: No. But you can be given it. It is a different thing altogether. Hold out your hand.
@done pennygives

=== c6.level1
@face plumb s
plumb: Hold this. Hold it UP. Do not lean on that. What does that look like to you?
* It is a weight, on a string. It hangs straight down. Next to it there is a wall. The wall does not.
? What do you say?
- The wall is crooked.
  plumb: The wall is NOT crooked! I built that wall! I built every wall in this town, and I built them as straight as a die, and then I go home, and I have my tea, and when I come back in the morning they have MOVED!
- The string is crooked.
  plumb: ...I did think of that. I thought of that for about a year. I have bought eleven strings.
plumb: They all go over. They go a hair at a time. I have had people say to me, "Mrs. Plumb, your houses are drunk." My own sister said it. At a christening.
plumb: I want to know WHERE. If they were falling down, then they would go any old how. But I have got a feeling in my water that they are all going the same way. Here. Take the line, and hang it on three of them for me. There is a nail. And tell me where it points. I can not look any more. It upsets me.
@give plumbline
@quest level
=== c6.levelwait
plumb: There is one down in Lower Lane, on the west. There is one on the east. And there is one by the end of the street, next to the steps. I put nails in. They are good nails. The NAILS are straight.
=== c6.ln1
* You hang it on the nail. It swings, and swings, and it stops. The wall leans over the top of it by about a hand. North.
@set ln.1
@count leans
=== c6.ln2
* You hang it on the nail. This wall has a good deal further to go round, and it has gone round. North again, and a bit to the west.
@set ln.2
@count leans
=== c6.ln3
* You hang it on the nail. North-west. If you stand behind the wall and look along the top of it, as you look along an arrow, you can see the moor. And you can see the Hill.
* The wall has got its whole side turned to it. It is how you stand when somebody is talking in the next room.
@set ln.3
@count leans
=== c6.level2
@take plumbline
@if risen
* You start to tell her. She holds up her hand. She is looking at the common, over your shoulder.
plumb: I know. I worked it out. It was about when he sat down. They were all pointing at HIM.
@else
me: They all point at the same place. They point at the Hill.
plumb: At the HILL? What would a wall want with a... 
@end
* She puts her hand on the stones. She is quiet for so long that somebody goes past, and comes back, and asks her if she is ill.
plumb: It is all local stone, you know. I get it off the moor. It is all the same... it is FAMILY. They are not falling over. They are not badly built. They are LISTENING.
? What do you say?
- Will you put them straight?
  plumb: I will not! Forty years I have been shouting at those walls, and they were only trying to hear if he was all right! They can lean as much as they like! I shall put in a beam!
- It is the best wall I ever saw.
  plumb: ...Do you know, I think that it is. I think that it might be the best wall that anybody ever built.
plumb: You keep that. It is my second best bob. It always knows where down is. I do not think that I need to be told any more.
@done level
=== c6.plumb
plumb: Do not touch the wall. I have only just apologised to it.
=== c6.plumbafter
plumb: STRAIGHT! All of them! Straight as a DIE! They heard what they wanted to hear, and they all stood up, in one night! ...I miss it. I have had to start one off crooked myself. People were getting lost.

=== c6.hold1
@face clink s
clink: You have been down there. You have been in Great-Aunt's Gallery. I can smell it on your boots. How is she holding?
? What do you say?
- It creaks.
  clink: It did not use to creak. I knew it. Somebody has been taking out the props.
- Somebody has been burning the props.
  clink: BURNING them? Do you know what that is? That is as if you were to go to somebody's house, and it was cold, and you burnt their LEGS.
clink: We dug that. All of us. Forty years. My uncle used to go round every morning, and put his hand on every prop, and say good morning to it. He said, you have got to be polite to a thing that is holding up a mountain. It might stop to think about it.
clink: There are three that matter. If they go, then it all goes, and there is a town on top. I can do you three iron ones, that screw. But I have got no ore. Bring me five good lumps. It is lying about down there. And then you will have to put them in. I can not leave the forge. I have got a teapot on.
@quest holdup
=== c6.pp1
@if q:holdup=1
* It is bent like a bow, and it is making a noise. You put the iron one in, next to it, and you turn the screw. It bites. Something very large, over your head, settles down with a grunt, like somebody who has been given a cushion.
me: Good morning.
@set pp.1
@count propped
@else
* A pit prop. It is a whole tree, and it is bent like a bow. It is holding up a mountain, and it is not at all sure for how much longer.
@end
=== c6.pp2
@if q:holdup=1
* There are only splinters left here, and a stump. It is the stump that has been doing all of the work. You put the iron one on top of it, and you turn the screw, and all the dust stops falling at the same time.
me: Good morning. Thank you.
@set pp.2
@count propped
@else
* This prop has been sawn through, for the stove. Somebody stopped three quarters of the way. They must have heard it say something.
@end
=== c6.pp3
@if q:holdup=1
* Somebody has carved a face in this one, a long time ago. It has got its cheeks puffed out. You put the iron one next to it, and you turn the screw, and you could swear that it breathes out.
me: Good morning. You can stand easy.
@set pp.3
@count propped
@else
* An old prop, with a face carved in it. Its cheeks are puffed out, and its eyes are shut. Somebody has written underneath: "Uncle, going under the seventh beam."
@end
=== c6.propok
* An iron prop, with a screw. You put your hand on it. It is not making any noise at all. "Good morning," you say, in case.
=== c6.hold2
@take deepore 5
clink: I know. I heard it. I had my hand on the floor. It was all going "eeee", and then it went "ahh". Three times. You said good morning to them.
? What do you say?
- How do you know?
  clink: They would not have gone "ahh" otherwise.
- Your uncle has got his face on one.
  clink: Has he? ...Has he really? Nobody ever told me that. Thirty years I have been going past it. What is he doing?
  me: He is holding his breath.
  clink: That is him. That is exactly him.
clink: Here. I had some over. I do not hold with selling to people who have been polite to my props.
@done holdup
=== c6.clink
clink: Anvil, here. Fire, there. Tongs, on the left. Visitor, in front of me, holding their breath. You can breathe. I do not bite.
=== c6.clinkafter
clink: I shook hands with him. Well, I shook hands with a bit of his thumb. I went all the way round it with my whiskers. There is every kind of rock in there. There are some that I have never met. I was there until it got dark. They tell me that it got dark.

=== c6.four1
hem: You have been up there. You have heard that knock. I want to ask you something, and I shall have to say it fast.
hem: We have got a song for wrapping it. I have sung it for sixty springs. Round and round, four notes. And I lay awake last night, and I thought, there must be one for the other way. There is always one for the other way. You can not have a word for "shut" and no word for "open".
? What do you say?
- Who would know it?
  hem: Nobody. That is just it. It would have to be somebody who was there, and is still there, and has never been asked.
- What about the stones?
  hem: The stones! You have heard them? I thought that it was my ears!
hem: There are four on the moor that hum. Everybody knows it, and everybody walks a bit quicker. One note each. Would you go and put your ear to them? Properly? And then there is a flat one, in the middle, by the crossroads. I think that it is for standing on.
@quest fournotes
=== c6.fourwait
hem: One by the brook, to the south-west. One over on the way to the works. One up by the long ridge. And one right down in the south-east, where nobody goes. Ask them nicely. Nobody has.
=== c6.hum1
* You put your ear to it. It is rough, and it is warm on the side where the sun is. It hums. It is a low, round note, the lowest of the four, like somebody saying "home".
@if q:fournotes=0 !hu.1
@set hu.1
@count hummed
@end
=== c6.hum2
* This one is higher. It hums as you hum when you are carrying something carefully. You find that you have shut your eyes.
@if q:fournotes=0 !hu.2
@set hu.2
@count hummed
@end
=== c6.hum3
* This one is the highest. It is hardly a hum at all. It is more like the noise that the sky would make if you ran a finger round the edge of it.
@if q:fournotes=0 !hu.3
@set hu.3
@count hummed
@end
=== c6.hum4
* It is the same as the first one. It is exactly the same. But it is a long way off from it, and it sounds as if it knew.
@if q:fournotes=0 !hu.4
@set hu.4
@count hummed
@end
=== c6.flat
@if q:fournotes=1
* It is a flat stone, as wide as a table, and it is worn in the middle. You stand on it. You wait. And then, out of the heather, from four sides, very faint, they begin. They have only been waiting for somebody to stand here.
* They go round, as they always go round. And then they stop. It is your turn. Backwards, Hem said.
@tune back 1321
@if tune.back.win
* It comes back to you from all of the moor. It sounds like somebody undoing a button. Over in the north, just for a moment, the whole round top of the Hill lifts, and lies down again, like a sheet on a line.
@else
* One of them was not quite right. The stones do not seem to mind. They wait. They are good at it.
@end
@else
* A flat stone, as wide as a table, and worn hollow in the middle. A great many people have stood here, or one person has stood here a great many times.
@end
=== c6.four2
* You sing it to her. It is only four notes, and you have not got much of a voice. She has got her head on one side, and her hands in her lap. When you have finished, they have come open.
hem: ...Oh. It STOPS. Did you hear? It comes down, and then it stops. Ours never stopped. We just went round again. I used to think that it was because we were so faithful.
hem: It is because nobody could ever find the END.
? What do you say?
- Will you teach the others?
  hem: I have got eighty altos, and nothing to do until supper. I shall teach it to the SHEEP.
- It was there the whole time.
  hem: On four stones. In the open air. One question away. ...I am going to be quite cross about that, later on. I am going to put it in my diary.
@done fournotes

=== c6.nobody1
@face pebbledash s
pebbledash: Do not look at it! It is not finished! It is not started! All right, look at it. That is a plinth. What do you think?
? What do you say?
- It is a very nice plinth.
  pebbledash: It IS. I did the plinth. I am very good at plinths. It is everything ON the plinth that goes wrong.
- There is nobody on it.
  pebbledash: Well, exactly. "A statue for the square," they said. "Somebody IMPORTANT." And they have been arguing about who it is for thirty years. So I thought that I would just begin, and see who it was.
pebbledash: I have made eleven. I made the mayor. I made the mayor's mother. I made a horse. Do you know what they all were, in the end? A potato. They were all a potato. People were very nice about it.
pebbledash: I think that it is the slate. It splits. Bring me six pieces that do not split. And then you can tell me who it ought to be. You have been about. You must have met SOMEBODY.
@quest nobody
=== c6.nobodywait
pebbledash: Six good bits. Tap them first. If it goes "ting", it is a good one. If it goes "tunk", then it is a potato.
=== c6.nobody2
@take slate 6
pebbledash: Ting! Ting! TING! Oh, those are beautiful! Right. Who is it? Who goes on top?
? Who should it be?
- Somebody very small, with a list.
  pebbledash: Small? They always want them BIG. ...What is on the list?
  me: "Why."
  pebbledash: Oh, I LIKE that.
  @set sq.tab
- Somebody who held a door.
  pebbledash: That is not very... which door?
  me: I do not know yet. But somebody must have.
  pebbledash: ...Yes. They must. Yes. There is always one.
  @set sq.door
- Nobody. Put a chair on it.
  pebbledash: A CHAIR?
  me: So that anybody who wants to can go up and have a turn.
  * Pebbledash's mouth has come open.
  @set sq.chair
* Pebbledash works all day. There is a great deal of ting. You are not allowed to look. And then there is a cloth, and the whole of the square has turned up, and somebody has brought the plates.
@sound fanfare
* The cloth comes off.
@if sq.tab
* It is a child, with a list. It has got one sock down. It is looking up at you, and it is just about to say something. You do not know how stone can look as if it was not going to take no for an answer.
@else
@if sq.door
* It is somebody, leaning on a door with their whole back. You can not see who. They have got their face turned away. But you can see that they are tired, and that they are not going to move.
@else
* It is a chair. It is a very good chair. There is a bit of a dent in it, as if somebody had only just got up. And there is a step, so that the small ones can reach.
@end
@end
* Nobody says anything. Then somebody near the back says: "It is not a potato." And everybody claps until the plates break.
pebbledash: I did not think about it. I always THINK about it. I just did what was THERE.
@done nobody
=== c6.pebbledash
pebbledash: I am looking at stones. You have to look at them for a long time. And then one of them goes "psst".
=== c6.plinth
* A plinth, with nobody on it. It says: TO THE MEMORY OF. And then there is a good deal of space.
=== c6.plinth2
@if sq.tab
* A child, with a list, and one sock down. TO THE MEMORY OF EVERYBODY WHO ASKED.
@else
@if sq.door
* Somebody, leaning on a door. TO THE MEMORY OF WHOEVER IT WAS. THANK YOU.
@if cobblein
* There is a small round pebble in the gap. You do not think that Pebbledash put that there. You think that it has only just sat down for a minute.
@end
@else
* A chair, and a step. TO THE MEMORY OF. And then there is a piece of chalk, on a string.
@end
@end

=== c6.joke1
@face doze s
doze: ...and so there they were, the three of them, on the edge of the pond... Good evening. Bed, or bath? We have only got beds. ...Where was I?
? What do you say?
- On the edge of the pond.
  doze: Ah. Yes. It is the best joke that there is. Sit down. I tell it every night.
- You were asleep.
  doze: I was pausing.
doze: Stone, and Paper, and Scissors, they go out for a walk. And they come to a pond. And there is one lily pad on it. And Stone says: "I shall go first, because I am the strongest." And he steps on it, and... sploosh. And Paper says: "I shall go next, because I am the lightest." And it is lovely, for a bit. And then... slup.
doze: So there is only Scissors. And he stands there on the edge. And he looks at the pond, and he looks at the pad, and he thinks. Because he is the clever one. And he thinks, and he thinks. And then he says...
* You wait.
* You wait quite a long time.
doze: ...zzz.
pip: He says WHAT?
mouse: Every night. Every NIGHT, just there. Forty years. I have never heard the end. My father never heard the end. We have tried a bucket of water. We have tried a trombone.
pip: Somebody has to know it. I am not going to be able to SLEEP.
mouse: No. None of us do. That is why it is called the Sound Sleeper. There is only the one.
@quest pondjoke
=== c6.doze
@if q:pondjoke
doze: ...and he looks at the pond, and he looks at the pad, and he thinks... and then he says... zzz.
@else
doze: ...bed... or... zzz.
@end
=== c6.jo1
lintel: The pond one! I know that! It is a good one! He says... now, wait. He says: "That is not my bucket."
? What do you say?
- I do not think that it is.
  lintel: No. ...No, there is no bucket in it. That is the one about the vicar.
- Ha ha ha.
  lintel: You are very kind. It did not sound right to me either.
@set jo.1
@count jokebits
=== c6.jo2
penny: Oh, he gives them the pad! He says, "Have it, I have got another one at home!" ...That is not a joke, is it? That is only what I would say.
? What do you say?
- It is a nice ending, though.
  penny: It is what my family calls a tragedy.
- Somebody must remember.
  penny: My gran did. She used to start laughing before she got there, and then she had to go and change her socks.
@set jo.2
@count jokebits
=== c6.jo3
basting: I know it. I do. But it is rather... you will have to come closer. "And the third one," she said, "was the BISHOP!"
* She has gone bright red. She has her napkin over her face. Her shoulders are shaking.
? What do you say?
- Which bishop?
  basting: I do not KNOW! I never asked! I have been laughing at it since I was twelve!
- There is no bishop in it.
  basting: Is there not? ...Oh. Then what have I been laughing at?
@set jo.3
@count jokebits
=== c6.joke2
* The whole of the Sound Sleeper has come down. They are on the stairs, in their nightshirts. Somebody has lit the good lamp. Cobble has to be put on a stool.
cobble: I know it because I was there. I was there the first time. But I will need some water.
mouse: To drink?
cobble: No. A bucket.
doze: ...and he looks at the pond, and he thinks, and he thinks. And then he says...
* Cobble picks up the bucket, and puts it over its own head. All of it. It goes everywhere. It sits there, on the stool, and there is a piece of weed on its nose, and water runs out of it in all directions. And it looks round at everybody, very seriously.
cobble: "And that is why I am wet."
@wait 1
* Nobody moves.
* And then there is a noise on the stairs, like a kettle. And then it is everybody. They are holding on to the walls. They are holding on to each other. Somebody has slid all the way down to the bottom, and can not get up.
doze: He FELL IN! He stood there, and he was so clever, and he just... and he went straight home, all dripping, and he TOLD them! ...I am AWAKE! I am wide awake! I have not been awake at this time of night since I was SIX!
cobble: He came running in. Every time. He always fell in on purpose, so that he could tell it. He had to be wet. That is why nobody can remember it. You have to go and get WET.
? It has gone quiet.
- He did that for them?
  cobble: He did not like it when it was sad. He did not know what to do with his hands.
- You miss him.
  cobble: He used to trip over me. He always said sorry. Nobody says sorry to a doorstop.
@done pondjoke
=== c6.dozeafter
doze: I have told it to everybody, twice! I have had to put in a drain! Bed, or bath? We have got both now! It is the same thing!
=== c6.mouse
mouse: I do not sleep. I live over the bar. You get the whole joke, up there, right up to the bit where you do not.
=== c6.mouseafter
mouse: It is very quiet tonight. He is humming, out there, on the common. I think that it is supposed to be under his breath. I slept for NINE HOURS.
=== c6.unclehat
* A hat, in a glass case, over the bar. It is quite flat on the top. "UNCLE. SIX BEAMS. 'I CAN SEE IT FROM H'"

=== c6.walk0
@face tab s
tab: Cobble has never been ANYWHERE. I asked. I said, what is the furthest you have ever been, and it said, "Here." And I said where is here, and it said, "The door."
cobble: It was a good door. I saw a lot of weather.
tab: So I have made a list. It is all things that are not a door. There is a pond. There is a top of something. There is a place in Stoneroot with people in. And there is soup. Will you take it? I am not allowed. I am SEVEN.
? What do you say?
- I will take it.
  cobble: Thank you. I am not fast. But I do not stop, either.
- What would you like to see most?
  cobble: I do not know. I only know what goes past. I would like to see something that STAYS, and go past it.
tab: And you have to tell me which was the BEST.
@quest cobblewalk
=== c6.wk1
* You stand on the edge of the tarn. It is flat and grey, and there is a duck on it. Cobble looks at it for a while.
cobble: It is upside down in there. There is all the sky, and then there is another one. Is it always like that?
? What do you say?
- When there is no wind.
  cobble: I have only ever had wind.
- Look. There you are.
  * It looks. It had not known that it was round. It turns to the side, and it looks at the moss. "I am quite nice," it says.
* It picks up a small flat stone. It asks the stone something. Then it throws it, and it goes one, two, three, four, all the way over to the other side.
cobble: It said that it had always wanted to.
@set wk.1
@count walked
=== c6.wk2
* It takes you a long time to get up here. Cobble does one step, and has a look at it, and then it does the next one. And then there are no more steps.
* You can see all of it. You can see the sisters' washing, and the smoke over Stoneroot, and the sea, like a line that somebody has ruled. You can see the place by the Hill where there used to be a door.
cobble: It is so SMALL. I was there for all that time. I thought that it was everything.
? What do you say?
- It was everything, to him.
  cobble: ...Yes. I had forgotten that. You can not see it from up here.
- Do you wish that you had gone?
  cobble: No. I wish that somebody had come, and said, "I will do an hour." That is all. Just an hour. I would have come up here, and I would have gone straight back.
* You stay until the light goes.
@set wk.2
@count walked
=== c6.wk3
@goto c6.wkpeople
=== c6.wk3b
@goto c6.wkpeople
=== c6.wkpeople
* It is market day, more or less. People go past. They have got baskets. They tread round Cobble. One of them stops and puts down his shopping on it, and says, "Sorry, love, just for a minute."
cobble: They are all GOING somewhere. Every one of them. I used to think that it was the same four people, going round.
? What do you say?
- Do you want to go somewhere else?
  cobble: No. This is somewhere. I can tell. I am in the way.
- You can ask them where they are going.
  * It asks. An old badger with an umbrella tells it. It takes her a quarter of an hour. Cobble listens to all of it, and at the end it says, "And what happened then?" She has to sit down. Nobody has ever said that to her.
@set wk.3
@count walked
=== c6.wk4
* Sister Crimp puts a bowl in front of it. It is the big brown one. It is the one that is always over.
crimp: It is only leek.
* Cobble looks into it. It puts one finger in. It has smelt that soup every evening, for thirty-six years, when the wind was in the west.
cobble: I always wondered what it WAS.
? What do you say?
- Well? What is it like?
  cobble: It is like the smell. But you get to keep it.
- There is more.
  cobble: There is MORE?
* It has eleven bowls. Sister Crimp does not say a word. She only stands there, with the ladle, and every now and then she blows her nose.
@set wk.4
@count walked
=== c6.walk5
tab: Well? Which was it? Was it the pond? Was it the top? I would have picked the top.
* Cobble thinks. You can hear it thinking. It is like a cart going over a bridge.
cobble: There was a bit in the middle. We were not anywhere. It was just a path, and it was raining a bit, and somebody said, "Are you coming?"
tab: That is not on the LIST.
cobble: No. ...Nobody ever said it to me before. I could not. I had the door.
* Tab looks at the list for a long time. Then Tab takes the crayon, and crosses out all of it, and writes at the bottom, in very big letters: ARE YOU COMING.
tab: I am going to ask you that every DAY.
@done cobblewalk

=== c6.rare
@sound snap
* The thread goes, and it stands there for a moment, looking at its own feet. Then it looks at you, politely, and it goes off over the moor, as if it had left something on the stove.
pip: Nobody in Reedwick is going to believe ANY of this.
=== c6.tor
@sound snap
@shake 2
* The thread was as thick as a ship's rope. It goes with a bang. The Tor sways, and it looks down, and it finds out how high up it is.
torfree: Ooh. ...Where am I? I was over THERE. I have been over there since the ice. Who moved me?
? What do you say?
- You did. You walked.
  torfree: I WALKED? I do not WALK. I am a LANDMARK. What will people say? They will get LOST!
- You looked in at the mayor's window.
  torfree: I did not! Was he dressed? ...Oh, I am so embarrassed. I am going to go and stand over here, and nobody is to look at me for a hundred years.
=== c6.torchat
torfree: I have gone back to where I was. I think that it is where I was. Is it a bit to the left? Be honest. ...No. Do not.

=== c6.tock
tock: This town. Is all. Uphill. Both. Ways.
=== c6.tock2
tock: He put it. In his. Pocket. I have thought. About it. All the way. Down. I do not. Know. What the word. Is for. That.
=== c6.tockafter
tock: I saw. Your hill. Get up. I was. On it. At the. Time. I had gone. Round the back. For a. Rest.
=== c6.kid
badgerkid: We are allowed to break plates! They are all broken ALREADY!
=== c6.kid2
badgerkid: My dad was a STATUE. I drew on him. I did not know that it would still be there.
=== c6.kidafter
badgerkid: He let me slide down his NOSE. I asked him if it tickled. He said, "Wait." And then, about an hour later, he sneezed, and we all had to go and get our hats.
=== c6.badgerman
badgerman: I was stone for eleven days. I had an itch. That is all I am going to say about it.
=== c6.badgerafter
badgerman: He asked me how it was, being stone. I said that it was a bit dull. He said, "You get used to it," and then he laughed until the bridge fell in.
=== c6.moleman
moleman: We have made it up with the badgers. They brought us a cake. It said SORRY WE THOUGHT IT WAS YOU. It was a very long cake.
=== c6.queue1
queue1: Have I missed anything? I had just put an egg on.
=== c6.queue2
queue2: It used to sing to us. That thing. At night, when it thought that we could not hear. It only knows the one song, and it gets it wrong. I am going to come up on Sundays.
=== c6.common
* It is a nice piece of common. It is flat, and it is wide, and it is a bit bigger than anybody has ever had a use for.
=== c6.sheep1
* It looks at you. It goes on chewing. It knows something, and it has decided that you would not understand.
=== c6.sheep2
* You say good morning. It says what sheep say. But it says it as if it had been about to say something else.
=== c6.sheep3
* This one has got a bell on. It shakes its head, and listens to it, and shakes it again. It has been doing this for some time, and it is still very pleased.
=== c6.sheep5
* "Baa," it says. It looks at the others, to see how that went.
=== c6.sheep6
* It is standing with two feet on one bit of the common, and two feet on another bit, so as not to lose either of them.
=== c6.sheep7
* It is asleep. It leans. They all lean here.
=== c6.viewstone
* Somebody has scratched an arrow on it, and the words: "THE VIEW". There is a second arrow underneath, and it points the other way, and it says: "ALSO A VIEW."
=== c6.drillhole
* It is a hole, as round as a coin, and as wide as you are. You shout "hello" into it. After a while it comes back. It sounds as if it had been all the way down, and had not liked it.
=== c6.vesperchair
* There is a kitchen chair, next to his ear. Somebody has brought it up here from the House. There is a coat over the back of it, in case it gets cold. There is a cushion now, too. And there is a flask, and a scarf. There are a good many scarves.
=== c6.kidclimb
badgerkid: We have got a RULE. You can climb on him up to the knee. You can go up to the shoulder if you have got a grown-up. And nobody is allowed in the ears until he has woken up.
=== c6.rustafter
rustfree: He said to me, "Sit down." I said, "I shall set." He said, "I will show you how. I have been doing it for years. The trick is, you wriggle your toes." ...Look. Look at that. I am WRIGGLING them.
? What do you say?
- What will you do now?
  rustfree: I thought that I might make a gate. A small one. That opens.
- You built the great shears. Can they be stopped?
  rustfree: There is a pin. I forged it myself. It holds the two of them together, at the cross. Nobody has ever asked me about the pin. If somebody were to... no. I shall have to think how to put it. Come and see me again.
`);
