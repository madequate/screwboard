# Using Screwboard

Everything you'd otherwise find out the hard way.

**Boards:** [The screw](#the-screw) · [Corner piece and wedges](#corner-piece-and-wedges) · [Side screw](#side-screw) · [Vise](#vise) · [Vise to go](#vise-to-go) · [Fence](#fence) · [Rest](#rest) · [Trays](#trays) · [Bars](#bars) · [Breadboards](#breadboards) · [Small boards and screens](#small-boards-and-screens) · [Tilting feet](#tilting-feet) · [Boards with pins below](#boards-with-pins-below)

**Plates:** [Feet and levels](#feet-and-levels) · [Hinges](#hinges) · [An upright plate](#an-upright-plate) · [A plate on legs](#a-plate-on-legs) · [Two plates side by side](#two-plates-side-by-side) · [On a laser bed](#on-a-laser-bed)

**Motors:** [Servo stand](#servo-stand) · [Shaft or horn](#shaft-or-horn) · [Camera gimbal](#camera-gimbal) · [Sensor arm](#sensor-arm) · [Turntable](#turntable) · [Standard servo](#standard-servo) · [A servo on its side](#a-servo-on-its-side) · [Servo wheel](#servo-wheel) · [Marble foot](#marble-foot) · [Claw](#claw) · [Motors](#motors) · [Steppers](#steppers) · [Round plate](#round-plate)

**Wires and power:** [Lever connectors](#lever-connectors) · [Jumper wires](#jumper-wires) · [Cables](#cables) · [Battery box](#battery-box)

**Everything that turns, rolls or flies** has [a page of its own](cogs-and-games.md).

Holes are named by row and hole: rows from the front, holes from the left. Both start at 1, like normal people count. The small dots in the plate mark every fifth one, so you don't have to start over when somebody talks to you.

Everything here is for both [kinds of plates](../README.md#two-kinds-of-plates). Where I count holes, the numbers are right for both. Where I give millimetres from hole to hole, they're for the plates with 8 mm.

## The screw

1. Turn the screw through the part once, until it hangs loose in it. Now it can't get lost, and its head can press the part down.
2. Put the part on the plate and turn the screw in with two fingers, four turns.
3. Do the last bit with a PH2 screwdriver, gently. It's plastic. You're stronger than it is, no need to prove it.

If a part has more than one screw, start all of them first and tighten them at the end. Ask anyone who has built a flat-pack wardrobe. The fence, bars, motor clamps and motor brackets have plain holes: there the screw simply goes through.

The holes of such a part are a little long, because it fits both kinds of plates. On an 8 mm plate the screws stand at the ends that are nearer to each other, on an 8.33 mm plate at the outer ends. You don't have to remember that. Put the part on the plate, and you can see which end has a hole below it.

**The short screw** has the same thread and a wide, flat head. It's for places where the tall head would be in the way: beside the ears of a small servo, over a servo's horn, and in the vise. It has no thin neck, so it can't hang in a part. Keep a few spare ones, they're very good at hiding.

**The full-thread screw** has no neck at all. In a plain hole the neck of the normal screw leaves nearly 1 mm of air, this one leaves 0.15 mm. Take it where nothing may shift: for the [fence](#fence), for [the motors that turn the cogs](cogs-and-games.md#a-motor-for-the-cogs), and if you like for bars and motor holders. Don't use it to screw down a part that has a thread itself. It would sit in both threads at once, and the part would hang a little above the plate, however hard you turn.

**The paper screw** is a short screw whose thread ends inside the plate, so nothing sticks out behind it. It holds paper and cardboard: make a hole with a pencil, put the screw through and give it two turns.

**The key** is for everyone who can't find the screwdriver, or is too small for it. One end takes the head of a screw, the other end a standoff. It has no long handle, because with one you'd twist the head off.

**The fit test** is a small print that saves you a large one. Its holes come in three widths. One dot is tight, two dots are the same as in every part here, three dots are loose. If a screw goes through two dots with your fingers, print a plate. If it only goes through three, your printer makes holes a little too small, so try 2 % less flow first. The studs on the other half are for toy bricks. There are three sizes, and one of them clicks best.

## Corner piece and wedges

This holds nearly every board, with or without holes. The corner piece takes one corner, and the wedges press on the two sides it doesn't touch.

| Wedge pulled back | Wedge pushed in |
|:-:|:-:|
| ![The wedge does not touch the board](images/wedge-open.jpg) | ![The wedge presses on the board](images/wedge-closed.jpg) |

1. Screw the corner piece down and put one corner of the board into its groove. Take the corner beside the USB socket. That's where people pull, and the corner piece can take it.
2. Look for a hole 4 to 12 mm beside the opposite edge. There is always one. Screw a wedge into it, its groove towards the board, and leave the screw one turn loose.
3. Pull the wedge back, slide it to the board, and push its thick end the way the arrow on it points, until it presses.
4. Tighten the screw.
5. Do the same with the second wedge.

Then unplug it, hold it over a cushion and turn it upside down. If the board falls out, tell me.

**To take the board out,** loosen one wedge by one turn and pull it back. It stays on its screw.

The edge must be free for about 26 mm where the wedge presses, 2 mm wide on both faces of the board. The board can be 1.0 to 1.7 mm thick, and it has 3 mm of room for solder joints below it. A board with long pins on its underside needs [another tray](#boards-with-pins-below) or a [breadboard](#breadboards).

| Board | Plate | Corner piece | Wedges |
|---|:-:|---|---|
| ESP32 DevKit V1 with 30 pins on its upper side, USB on the left | S | row 1, hole 1 | row 6, hole 4 and row 3, hole 9 |
| Relay board, 50 × 26 mm | S | row 1, hole 1 | row 6, hole 5 and row 3, hole 9 |
| Arduino Uno, USB on the left | M | row 9, hole 1 | row 1, hole 4 and row 5, hole 11 |

On an 8.33 mm plate the ESP32 and the Uno use the same holes. Only the relay board wants to be special: its wedges go into row 5, hole 5 and row 3, hole 8.

![An Arduino Uno on plate M](images/arduino-uno.jpg)

## Side screw

For a board with too little free edge for a wedge: a wedge wants 26 mm, this one 15. It takes the place of one wedge, and the corner piece on the other side stays. Here a screw does the pushing, and you decide how hard. Gently is fine. The board isn't trying to escape.

| On the plate | Before it goes there |
|:-:|:-:|
| ![A screw that lies flat pushes a jaw against an ESP32 board](images/side-screw.jpg) | ![The jaw goes onto the tip of the long screw from the side](images/side-screw-apart.jpg) |

1. Turn the long screw into the base until its tip comes out on the other side.
2. Slide the jaw onto the tip from the side. The small knob on the tip goes into the slot, and the groove for the board points away from the base.
3. Turn the long screw back until the jaw sits between the two round ends of the base. Now it can't fall off, not even if you try.
4. Look for a row of holes 6 to 14 mm beside the edge of the board. There is always one. Screw the base down there with two normal screws, three holes apart, the jaw towards the board.
5. Turn the long screw with two fingers until the jaw presses. One turn is 1.5 mm. No screwdriver here: it would win against the board, and against the tip of the screw.

Put it near the edge of the plate if you can. There the head of the long screw stands in the open, and your fingers can get round it.

**To take the board out,** turn the long screw back. It pulls the jaw away from the board.

The free part of the edge has to be 2 mm wide on both faces of the board. The base is 34 mm long, so no socket should stick out over the edge there. For the thickness of the board and its solder joints it's the same as with the wedge.

## Vise

| A relay board | A pencil, for scale |
|:-:|:-:|
| ![A relay board between the jaws of the vise](images/vise.jpg) | ![A pencil stands in the notch of the fixed jaw](images/vise-pencil.jpg) |

It holds things while you solder, glue or measure them. The jaws are only 10 mm high, so the soldering iron gets there from nearly every side.

![The base with its long screw goes onto the jaw from above](images/vise-apart.jpg)

1. Lay the moving jaw on the plate, its wide face away from the edge.
2. Turn the long screw into the base until its tip comes out on the other side.
3. Lower the base onto the jaw, so that the tip of the screw drops into the slot.
4. Turn in two short screws, in the first row of the plate, 3 holes apart. The big knob now stands over the edge, and your fingers can get round it.
5. Put the fixed jaw into any row, with two short screws. With the moving jaw all the way back, the gap should be up to 9 mm wider than the thing you want to hold. The jaw does the rest, 1.5 mm for every turn.

Two fingers are enough for the knob. If you turn the screw back, the jaw comes along, and once the two short screws are in, nothing can fall off.

- **Circuit boards** go into the groove that both jaws have, 1.0 to 1.7 mm thick.
- **Round things** stand in the notch of the fixed jaw.
- **Everything else** goes between the flat faces, up to 44 mm on plate S, 92 mm on M and 172 mm on L.

Don't saw, drill or hammer in it. It's plastic, and so is the plate that has to take all of it. If you need this vise in the middle of a large plate, take the long screw of the [side screw](#side-screw) instead of its own: the head is small, so it doesn't need an edge. Or take the next one, which was made for the middle.

## Vise to go

![The vise to go on plate M, with a relay board between its jaws](images/vise-to-go.jpg)

This one is a single piece. It stands anywhere on the plate, and when you take it off, everything you've put in it comes along. That's good for glue that has to dry, for jobs that take a week, and for whoever wants the plate back now.

![The three lengths next to each other. Between their jaws: a relay board, a perfboard of 4 × 6 cm and a small wooden box](images/vise-to-go-lengths.jpg)

There are three lengths, and they open to [30](../3mf/vise-to-go.3mf), [38](../3mf/vise-to-go-38mm.3mf) or [46 mm](../3mf/vise-to-go-46mm.3mf). Each one takes up one row of holes more than the one before, and two when it's wide open. The jaw is the same for all of them.

> [!IMPORTANT]
> Did you print this vise before version 0.9.3? By my sums two strong fingers can break it. So stop turning once the thing holds, and when you open it, stop when the jaw is all the way back. The new one can take both, but none of its three pieces goes with an old one.

![The jaw above the four notches in the body](images/vise-to-go-apart.jpg)

1. Turn the thick screw into the body until a good centimetre of it has come out on the other side of the block.
2. Lower the jaw into the body from above, close to the block, the side with the groove away from the screw. If it doesn't go all the way down, turn the screw a little until its tip finds the slot in the jaw.
3. Hold the jaw down and turn the screw. After one turn the jaw has left its notches and can't come out any more.
4. Put the vise on the plate and turn in two [normal screws](#the-screw), 4 holes apart.
5. Turn the big knob. One turn is 3 mm, and two fingers are enough.

**To take it off,** undo the two screws until they turn freely, and lift. They hang in the vise, so you can't lose them. If the vise should stand on a bare table, take them out, or it wobbles on their tips.

- **Circuit boards** go into the groove that both jaws have, 1.0 to 1.7 mm thick. They can be longer than the jaws, and up to 2 mm wider than the jaws open.
- **Round things** stand in the notch of the fixed jaw, from 3 mm on.
- **Everything else** goes between the flat faces, up to 30, 38 or 46 mm. It has to fit between the two sides as well, so it can't be longer than 37 mm. Longer things lie on top of the sides and can slip out.

For anything larger, or if the soldering iron needs jaws that are only 10 mm high, take [the other vise](#vise).

It's as much plastic as the other one, so no saw, no drill and no hammer here either.

## Fence

![Two fences make a corner on plate L, and a wooden sign lies in it](images/fence.jpg)

A fence is a straight edge you push things against. Two of them make a corner, and every piece you put into it lies where the last one was. That's good for engraving and gluing, and for people whose parallel lines meet after 20 cm.

1. Pick a number. The edge stands 9 mm plus that number away from the screws: number 1 is 10 mm, number 8 is 17 mm. For 5 to 8 turn the fence round. After 8 comes 1 again, one row of holes further.
2. Take two [full-thread screws](#the-screw). One goes into a round hole, the other into a long hole with the same number. Look through the long hole and you'll see where its screw belongs.
3. Turn both in until their heads touch the fence. Then tighten them in turns, a little on each side. The heads sink into their cones and pull the fence into place.
4. For a corner, put a second fence across the end of the first one.

The steps are 1 mm on both kinds of plates. Only from 8 to the next 1 it's 1.33 mm on an 8.33 mm plate.

The round holes hold the fence, the long ones only give way along it, so the edge doesn't care which kind of plate you have. The normal screw fits too, but with that one the fence can shift until everything is tight.

How exact it is depends on your printer. If a corner really has to be square, check it before you engrave fifty labels.

## Rest

![A wooden sign with a slanted front leans on two rests, and its front is level](images/rest.jpg)

A rest holds up one edge of something, as high as you like. It's an L that sits on the head of a screw and turns freely. The edge lies on its short side and leans against the tall one. So something slanted can lie level, for example the front of a desk sign that has to go under a laser. Take two of them for a long edge, and a [fence](#fence) on the other side.

1. Turn a standoff into the plate, below the edge you want to hold up.
2. Turn the nut onto a [full-thread screw](#the-screw), all the way up to its head, and the screw into the standoff.
3. Put the L on the head.
4. Turn the head until the height is right, one turn is 1.5 mm. If your fingers don't fit below the L, a PH2 screwdriver does, from above through its hole.
5. Turn the nut down until it sits tight on the standoff. Without it the L gives way a little, to every side.

| Standoff | Height of the short side |
|---|---|
| 12 mm | 25 to 28 mm |
| 15 mm | 28 to 31 mm |
| 20 mm | 33 to 36 mm |
| 25 mm | 38 to 41 mm |
| 30 mm | 43 to 46 mm |
| 40 mm | 53 to 56 mm |
| 50 mm | 63 to 66 mm |

For the heights in between, put it on a [lift](cogs-and-games.md#lift) instead of a standoff.

A rest is good at being leaned against. Don't press hard, the higher it stands the more it bends.

## Trays

A tray is made for one kind of board. Two screws hold the tray and the board, and you don't have to look for the right holes.

| Tray | Smallest plate | From screw to screw |
|---|:-:|---|
| Raspberry Pi 3B, 3B+, 4B and 5 | M | 7 and 7 holes |
| Raspberry Pi Zero, Zero W and Zero 2 W | S | 8 and 4 holes |
| Arduino Uno R3 and R4 | M | 7 and 7 holes |
| Arduino Mega 2560 | M | 11 and 7 holes |
| L298N motor driver, 43 × 43 mm | S | 5 and 5 holes |

![A Raspberry Pi 5 in its tray on plate M](images/tray-raspberry-pi.jpg)

1. Put the tray on the plate. It also fits turned by 90 degrees.
2. Lay the board on it, two of its holes on the two pegs. With the Pi Zero, tip the front edge under the hook first.
3. Turn in the two screws. Their heads reach over the edge of the board and hold the tray and the board.

**To take the board out,** remove one screw and open the other by two turns. Lift the free corner off its peg, and slide the board out from under the other head.

| Arduino Uno | Arduino Mega |
|:-:|:-:|
| ![An Arduino Uno in its tray](images/tray-arduino-uno.jpg) | ![An Arduino Mega in its tray](images/tray-arduino-mega.jpg) |

- **Raspberry Pi 3, 4 and 5:** the tray has a third hole, beside pin 1. If you're someone who pulls at the wires a lot, put a screw there too.
- **Shields, HATs and the Active Cooler of the Pi 5** fit, with the screws in place. Leave out the standoffs that came with the HAT: the tray uses those holes.

The Pi Zero, exploded (it's fine), and in both directions:

![Tray, board and screws one above the other](images/tray-apart.jpg)

![The tray fits in both directions](images/tray-two-ways.jpg)

## Bars

![Two ESP32 boards with a bar between them](images/bar.jpg)

A bar is a straight, fixed edge with the groove on both sides. Put it between two boards, or use it instead of the corner piece when a board is long. From the line of its screws to the edge of a board it's 5.1 mm (board 1.4 mm thick) or 5.3 mm (1.6 mm).

| Length | On the plate | Screws |
|---|---|---|
| 30 mm | 3 holes | 2 |
| 46 mm | 5 holes | up to 3 |
| 63 mm | 7 holes | up to 4 |
| 80 mm | 9 holes | up to 5 |
| 96 mm | 11 holes | up to 6 |

Its holes are plain and a little long. So before you tighten the screws you can still push the bar against the board. If you need a longer one, [tell me](https://github.com/madequate/screwboard/issues/new/choose).

## Breadboards

![Breadboard with two sticky feet](images/breadboard-apart.jpg)

1. Screw two sticky feet to the plate, facing each other. The table shows how far apart their screws go.
2. Peel the paper off the pad below the breadboard, only at the two ends.
3. Press the breadboard down on the feet. The pad sticks exactly once, so aim first, then press.

From then on the feet live on the breadboard, and two screws take it off and put it back.

| Breadboard | From screw to screw | Smallest plate |
|---|---|:-:|
| Mini, 170 points (feet on the long sides) | 6 holes, 48 mm | S |
| 400 points | 12 holes, 96 mm | M |
| 830 points | 23 holes, 184 mm (8.33 mm plate: 22 holes) | L |

![A mini and a large breadboard on plate L](images/breadboards.jpg)

## Small boards and screens

![Two screens on tilting feet, two sensors flat on the plate](images/small-screens.jpg)

| Tray | For a board of | From screw to screw | Flat on the plate? |
|---|---|---|:-:|
| Qwiic 25 × 25 | 25.4 × 25.4 mm (SparkFun Qwiic) | 3 holes, 24 mm | yes |
| STEMMA QT 25 × 18 | 25.4 × 17.8 mm (Adafruit STEMMA QT) | 3 holes, 24 mm | yes |
| HC-SR04, distance sensor | 45 × 20.5 mm | 5 holes, 40 mm | yes |
| OLED 0.96 inch | 27.3 × 27.8 mm | 3 holes, 24 mm | no |
| OLED 1.3 inch | 35.4 × 33.5 mm | 4 holes, 32 mm | no |
| LCD 1602, with or without the I2C board on its back | 80 × 36 mm | 9 holes, 72 mm | no |

"No" means that the pins stick out at the back, so the tray goes on two [tilting feet](#tilting-feet) or on two standoffs.

**Measure your board first.** 0.3 mm larger or 0.5 mm smaller is fine, and 1.0 to 1.8 mm thick. The 0.96 inch OLED comes in at least four sizes. The shops know this and say nothing. For any other small board, [tell me](https://github.com/madequate/screwboard/issues/new/choose) its width, height and thickness.

1. Put the upper edge of the board under the two lips. On the OLEDs and the LCD that is the edge with the pins, on the HC-SR04 the edge without pins, on Qwiic and STEMMA QT boards the edge without the row of small gold holes.
2. Lay the lower edge down.
3. Turn in the two screws at the lower corners. They hold the board and the tray.

**The distance sensor** looks at the ceiling when it lies flat, and ceilings rarely come closer. On two tilting feet at 90 degrees, or on an [upright plate](#an-upright-plate), it looks ahead. Its plug hangs below it, so leave two rows of holes free there.

![A robot with the distance sensor on its upright plate](images/distance-sensor.jpg)

## Tilting feet

![A screen at 45, 60, 75 and 90 degrees](images/tilting-angles.jpg)

1. New from the printer it's stiff: hold the foot and push its arm up and back until it clicks. It needs that once.
2. Screw two feet to the plate, as far apart as the screws of the tray.
3. Lay the tray with its board on the two arms, and turn in its two screws from the front.
4. Push the screen. It clicks at 45, 60, 75 and 90 degrees. You'll do this more often than necessary.

**To lock it,** choose the angle and turn one more screw into the second hole of a foot: its head stands behind the springy finger, so the finger can't give way. One foot of the two is enough. On an 8.33 mm plate screw both feet down at the front end of their long holes, or the lock screw finds no hole below it.

If the click is too firm or too soft for you, [tell me](https://github.com/madequate/screwboard/issues/new/choose), and which filament it was. And use two feet from the same version: since 0.3 they're 4 mm taller.

![The two screens from behind](images/small-screens-behind.jpg)

## Boards with pins below

| From the front | From behind |
|:-:|:-:|
| ![An ESP32 with 30 pins in its tray, on two tilting feet](images/pins-below.jpg) | ![A Raspberry Pi Pico from behind, its pins are free](images/pins-below-behind.jpg) |

Somebody has soldered long pins to the underside of your board, and now it can't lie down any more. So it stands: its tray sits on two [tilting feet](#tilting-feet), and behind it every pin has room for a plug.

| Tray | For a board of | From screw to screw | Screws |
|---|---|---|---|
| ESP32 with 30 pins | 51.8 × 28.2 mm, 15 pins on each side | 7 holes, 56 mm | 2 |
| ESP32 with 38 pins (DevKitC) | 48.3 × 27.9 mm, 19 pins on each side | 5 holes, 40 mm | 2, and a short one |
| Raspberry Pi Pico, Pico W, Pico 2 | 51 × 21 mm | 5 holes, 40 mm | 2, and a short one |

**Count the pins and measure your board first.** Half a millimetre more or less is fine. ESP32 boards come in about as many sizes as there are shops.

1. Screw two tilting feet to the plate, as far apart as the table says, and lay the tray on their arms.
2. **30 pins:** put the upper edge of the board under the two lips and lay its lower edge down. The two screws at the lower corners hold the board, the tray and the feet.
3. **38 pins, and the Pico:** push the end with the USB socket under the two lips and lay the other end down. The two screws hold the tray on its feet. The short one goes into the third hole, and its head presses on the last pin.
4. Push the board until it clicks. All four angles work, with a plug on every pin.

**To take the board out,** remove the two screws below it, or with 38 pins and the Pico only the short one.

A Pico without pins doesn't need any of this: a [corner piece and two wedges](#corner-piece-and-wedges) hold it. For an Arduino Nano or a D1 mini there's no tray yet, they still have to sit in a [breadboard](#breadboards).

## Feet and levels

![Two plates on standoffs](images/two-levels.jpg)

Standoffs are 12, 15, 20, 25, 30, 40 or 50 mm high. Measure the tallest thing that has to fit below, then remember the cables. In their trays an Arduino Uno wants 20 mm and a Raspberry Pi 5 wants 25 mm, and with jumper wires in it either of them wants 40 mm.

- **Feet:** turn four standoffs into the plate from below. The low ones will do, unless a motor lives down there.
- **Second level:** turn standoffs into the plate from above, put the next plate on them, one screw in each. Two standoffs on each other work too, their heights add up.
- **Quiet feet:** the soft foot is printed in TPU, so nothing slides across the desk. It goes into the open end of a standoff, or straight into the plate from below. Two fingers are enough, there's no cross in it.
- **Third level and more:** turn a long standoff through the upper plate until it hangs free in it, like a screw. Then turn it into the standoff below. It holds the plate, and the next level stands on it.

One hole takes a foot or a pillar, but not both, so put the feet one hole further along. Or build it upside down, which sounds silly and looks better: short standoffs into the underside of the upper plate, then long ones through the lower plate into them. Now the long ones are the feet, in the same holes, and the top stays free of screws.

<img src="images/levels.svg" width="640" alt="Cut through three plates that stand on standoffs">

## Hinges

| Closed | Open |
|:-:|:-:|
| ![Two plates, closed](images/hinge-closed.jpg) | ![The upper plate stands open](images/hinge-open.jpg) |

Two hinges take the place of the two standoffs at the back. They come in 20, 40 and 60 mm, and the standoffs in front have to be just as high. (60 mm is a 40 with a 20 on top.)

1. New from the printer: turn the upper arm all the way, both ways. One thin layer breaks loose the first time. That's the plan, you didn't ruin it.
2. Put the hinges into the last row of the lower plate, the small lip behind the plate's edge. Open them and screw them down from above.
3. Put the standoffs into the front row, in line with the hinges.
4. Close the hinges and lay the upper plate on top. Two screws go into the hinges, two into the standoffs.

**To open it,** take out the two screws in front and lift. The plate stops a little past upright and stands there. Leave the cables between the plates long enough to come along, or you'll unplug all of them in one go.

| Heights | 40 mm is enough for an Arduino Uno with its cables |
|:-:|:-:|
| ![Hinges for 20, 40 and 60 mm](images/hinge-heights.jpg) | ![An Arduino Uno below the open plate](images/hinge-40mm.jpg) |

Any other height up to 80 mm works too. [Tell me](https://github.com/madequate/screwboard/issues/new/choose) which one.

## An upright plate

![A breadboard on an upright plate, an Arduino Uno in front of it](images/upright-plate.jpg)

1. Put two angle pieces into the second row of the lower plate, their upright side towards the edge. Tighten these two screws now. In a minute the upper ones will be in the way.
2. Hold the second plate against the edge of the lower one, its front towards you. The two screws go into its third row from below.

Both plates end at the same height below, so everything stands flat on the table.

## A plate on legs

![Plate M on two legs, seen from behind](images/plate-on-legs.jpg)

Two legs hold a plate up, leaning back by 20 degrees like a painting on an easel. It's the right place for [cogs, ropes and marbles](cogs-and-games.md), and for a dashboard you want to see from the sofa.

1. Stand the plate on the ledges of the two legs: plate M on its long side, plate L on its short side.
2. Turn a screw into each leg from behind, in the sixth row from below. Holes 3 and 14 are a good place on both.

## Two plates side by side

![Two plates joined with two bars](images/joined-plates.jpg)

Put two plates edge to edge and join them with two bars, one screw in each plate. Exactly one row of holes is missing between them: from the last hole of one plate to the first of the other it's two steps. So you can go on counting as if nothing had happened. Between two 8.33 mm plates you'll see daylight, almost 1 mm of it. That's how it should be.

## On a laser bed

![Two pins above a small plate on a metal bed. One has a round tail, the other a flat one](images/laser-bed.jpg)

Two pins keep the plate in one place on a bed with an M6 hole every 25 mm, like the one in a laser engraver or on an optical table. Take the plate off, put it back next week, and everything on it lies where it was.

> [!WARNING]
> The plate is plastic. The beam melts it, and it can burn. Keep the beam on the thing you're engraving, and stay with the machine while it runs.

1. Lay the plate on the bed, without feet, so that two holes of the same long row are above two holes of the bed. On an 8.33 mm plate that's every third one. On an 8 mm plate it only happens every 200 mm, so you need plate L (holes 1 and 26 of a row) or a longer one of [your own](https://screwboard.org/#your-plate).
2. Turn the round pin into one of them from above, and the flat pin into the other one. The further apart they are, the better.
3. Tighten both with two fingers. That's enough, because nothing pulls on them. With a screwdriver it's easy to turn too hard, and then the head comes off.
4. Look at the head of the flat pin: its two straight sides should lie along the row now. If they're more than 30 degrees off, turn it back a little. Don't turn it further in: the head already sits tight on the plate.

From now on the pins stay in the plate, and you only have to find the two holes.

**Why one is flat:** a printed plate comes out a little shorter than it was drawn, plate L by about half a millimetre. With two round pins the second one wouldn't get into its hole. So the round one decides where the plate is, and the flat one only stops it from turning. Factories do it the same way, and they've had more practice than me.

**If the second pin still misses its hole,** the plate shrank more than the pin can forgive. On an 8.33 mm plate, take two holes that are closer together. On an 8 mm plate, scale it up by 0.2 % in your slicer and print it again.

**How exact:** an M6 thread is 4.9 to 5.15 mm wide inside and the tails are 4.8 mm thick, so the plate can still move a little: up to 0.2 mm in each direction beside the pins, and up to 0.4 mm at the far end of the plate. If that's too much, push it the same way every time before you start. Then the gap is always on the same side.

Nothing holds the plate down except its own weight. That's enough for a laser, because a laser doesn't push. It isn't enough for a machine that cuts, like a CNC router. And for smooth holes of 6 mm the pins are too thin.

## Servo stand

![A 9 g servo goes into its stand from above](images/servo-stand.jpg)

For 9 g servos, shaft pointing up: SG90, MG90S and their many cousins, with a case of up to 12.5 × 23.5 mm and up to 20.7 mm from the ears down. No two makers agree where the holes in the ears belong, so this stand doesn't ask.

1. Screw the stand to the plate with two screws. Its holes are 3 and 4 holes apart.
2. Lead the cable out through the tunnel and drop the servo in from above. Its ears (the two tabs with the holes) lie on the two towers.
3. Turn in a [short screw](#the-screw) behind each ear. The heads press the ears down.

Don't throw away the little bag that came with the servo. You'll need it in a minute.

## Shaft or horn

Everything a small servo turns comes in two versions. Here you see both from below, with the horn already in its place:

![Two turntables from below: one with a round hole, one with a horn in its groove](images/shaft-or-horn.jpg)

**On the shaft** you press the part straight onto the servo. The teeth of the shaft cut into the round hole. That's fewer pieces, and it sits 3 mm lower. If it turns on the shaft or doesn't go on at all, your servo is one of those with its own ideas. Then take the other version.

**On the horn** it fits every servo, because the horn came with it. Take the horn with two arms.
1. Lay it into the groove from below, its collar pointing away from the part.
2. Turn in two short screws beside it. Their heads hold the arms in the groove. On the gimbal and the sensor arm their tips come out on the other side, and that's right.
3. Put it on the servo.

Either way the small screw from the bag goes in last, through the hole in the middle, and holds the part on the shaft. Before that, let the servo turn to its middle position (90 degrees), and put the part on so that it looks straight ahead. Everybody forgets this once.

The groove takes arms 1.2 to 1.6 mm thick and, 8 mm from the middle, 3.8 to 6 mm wide.

## Camera gimbal

| Finished | In pieces |
|:-:|:-:|
| ![The gimbal on its servo stand, the camera looks ahead](images/gimbal.jpg) | ![U, servo, camera holder, camera and three short screws](images/gimbal-apart.jpg) |

It turns and tilts a Raspberry Pi AI Camera. You need two 9 g servos and the [servo stand](#servo-stand).

1. Let both servos turn to their middle position.
2. Put the U on the servo in the stand, [on its shaft or on its horn](#shaft-or-horn), and turn in the small screw.
3. The second servo goes into the leg of the U that has the same hole or groove as its bottom. Turn in its small screw from outside.
4. Slide the camera holder on from the front. The lower ear of the servo goes into the hook. Turn in a short screw beside the upper ear.
5. Turn a short screw through the other leg into the round hole of the holder, until its head touches the leg. The holder turns on it.
6. Put the camera in, its lower edge first, and turn in the last short screw beside it.

## Sensor arm

![A distance sensor on a servo](images/sensor-arm.jpg)

A small upright plate with the usual holes, for everything that should look around.

1. Put it on the servo in the stand, [on its shaft or on its horn](#shaft-or-horn).
2. The tray of the HC-SR04 goes on the top row. Its two screws are 5 holes apart and hold the tray and the sensor. The plug hangs down in front of the other rows.

The other [small trays](#small-boards-and-screens) fit too. Leave the wires long enough for the whole turn, and don't put too much on it. A 9 g servo is stronger than it looks, but it isn't a crane.

## Turntable

![The longest bar on a turntable, as a barrier](images/turntable.jpg)

A round plate for the top of a servo, with 16 holes. The ones in the middle row are missing, the servo is in the way there. Put it on [like the others](#shaft-or-horn), then screw on it what you like. In the picture that's the 96 mm bar, and now it's a barrier. Your toy cars will finally have to pay.

## Standard servo

![A standard servo in its stand](images/standard-servo.jpg)

For cases up to 20.7 mm wide, 41.4 mm long, and 28.1 mm from the bottom to the ears: MG996R, DS3218, DS3235, S3003 and most others.

1. Screw the stand to the plate with four screws. They are 4 and 2 holes apart.
2. Drop the servo in from above, its cable through the slot at one end.
3. Turn in a screw beside two opposite ears. If it has to lift something heavy, use all four.

## A servo on its side

![A robot with two servos as wheel motors](images/servo-robot.jpg)

For wheels, legs and arms. Wheels need a servo that turns round and round, like the FS90R or the FS5106R. A normal one stops after about half a turn.

| Servo | From screw to screw | How thick | Wheel |
|---|---|---|---|
| 9 g: FS90R, SG90, MG90S | 5 holes, 40 mm | 11.6 to 12.7 mm | 60 × 8 mm |
| Standard: FS5106R, MG996R | 7 holes, 56 mm | 19.6 to 20.8 mm | 70 × 8 mm |

1. Lay the servo on the plate, its shaft over the edge.
2. Put the clamp over it, behind the ears. The two small hooks go round the ends of the ears.
3. Turn in the two screws, in the second row, a little on each side in turn. A small gap below the feet of the clamp is right: that is how it presses.
4. The wheel goes on last.

For two wheels on one line turn one of the two servos over. It works below the plate too.

![A 9 g servo under its clamp](images/lying-servo.jpg)

## Servo wheel

![A robot with two servo wheels and a marble foot](images/servo-wheels.jpg)

A wheel of 55 mm for 9 g servos that turn round and round, like the FS90R.

1. Lay the horn with two arms into the groove of the wheel. Turn in two short screws beside it, so that their heads hold its arms.
2. Two rubber bands are the tyre, 2 mm wide and 6 to 7 cm long. Put them round the wheel, beside each other.
3. Put the wheel on the servo and turn in the small screw from the servo's bag.

The servo lies [on its side](#a-servo-on-its-side), on top of the plate or below it.

## Marble foot

![The same robot from below, with its marble](images/marble-foot.jpg)

The third wheel for a robot with two. It's a glass marble of 16 mm, so it rolls in every direction. Everything from 15.2 to 16.6 mm works.

- **Motors on top of the plate:** drop the marble into the foot and screw it right under the plate with two screws, 5 holes apart. The plate is its lid, and the floor is 16 mm away.
- **Motors below the plate:** the foot hangs on two standoffs, with its own lid on top. Standoffs of 15 mm go with wheels of 55 mm, like the [servo wheel](#servo-wheel). Standoffs of 25 mm go with wheels of 65 mm, like the ones that come with yellow motors.

Marbles are small enough to choke on. Keep them away from children under three.

## Claw

![The claw with its servo on plate M](images/claw.jpg)

One 9 g servo turns the first finger, and the teeth at its root take the second one along.

1. Screw the stand to the plate with two screws. The servo goes in from above and gets two short screws, like in the [servo stand](#servo-stand).
2. Put the second finger on its post and turn a short [axle](cogs-and-games.md#cogs) through it. The finger still has to turn.
3. Let the servo turn to where the claw should be shut. Press the first finger on the bare shaft, so that both fingers are shut and their teeth meet. Then turn in the small screw from the servo's bag.

It opens by up to 55 degrees, and after that a finger runs into the stand, so tell your program to stop before. At 45 degrees the tips are 92 mm apart. By my sums they press with about 1 N, the weight of a bar of chocolate. That's plenty for a table tennis ball.

## Motors

The motor lies flat on the plate, on top of it or below it, with its front level with the edge. The holder sits in the first row of holes.

| Without metal screws | With the motor's own screws |
|:-:|:-:|
| ![Four motors under printed clamps](images/motors-without-metal.jpg) | ![Four motors on printed brackets](images/motors-with-metal-screws.jpg) |

| Motor | From screw to screw | Metal screws for the bracket |
|---|---|---|
| Micro metal gearmotor (N20) | 3 holes, 24 mm | 2 × M1.6 × 4 |
| 25 mm metal gearmotor | 5 holes, 40 mm | 2 × M3 × 6 |
| 37 mm metal gearmotor | 7 holes, 56 mm | 4 × M3 × 6 |
| Yellow TT motor | 2 holes, 16 mm | 2 × M3 × 25 or 30, into the plastic |

- **Clamp:** put it over the motor and turn in the two screws, a little on each side in turn. It's slightly lower than the motor, so it really presses. Its pegs go into the two holes on the front of the motor (25 and 37 mm).
- **Bracket:** first screw the motor to the bracket, then the bracket to the plate.
- **A small robot,** as in the picture: two micro motors with 32 mm wheels at the back and one standoff in front, all below plate S.

![A small robot, its motors below the plate](images/robot.jpg)

## Steppers

| From the front | From behind |
|:-:|:-:|
| ![A NEMA 17 and a 28BYJ-48 under their clamps](images/steppers.jpg) | ![The wedge behind the NEMA 17](images/steppers-behind.jpg) |

Print these clamps in PETG. Steppers get hot, even when they stand still, and PLA goes soft. If the motor gets too hot to touch, turn the current of its driver down.

**28BYJ-48**
1. Lay the motor on the plate, its shaft over the edge, the blue cable box up.
2. Put the clamp over the cable box, behind the ears of the motor.
3. Turn in the two screws, in the first row, 5 holes apart.

**NEMA 17**
1. Lay the motor on the plate, its shaft over the edge, its plug up or to one side.
2. Put the clamp over it, the face of the motor against the four corners. Two screws, in the first row, 7 holes apart.
3. Push a [wedge](#corner-piece-and-wedges) against the back of the motor and tighten its screw. That works for motors of any length. Instead of the wedge you can turn four M3 × 6 screws in from the front.

## Round plate

| From above | From below |
|:-:|:-:|
| ![A robot on the round plate](images/round-plate-robot.jpg) | ![Its two motors and two skids](images/round-plate-below.jpg) |

1. Put the plate down with its slots left and right.
2. Two micro motors go below it, their wheels into the slots. The screws of each clamp go into the last column before the slot, into the second row in front of the middle and the second row behind it.
3. Two standoffs are the skids: one in the first and one in the last row, in the middle.

For another size, other wheels, or no slots at all, [make your own](https://screwboard.org/#your-plate?shape=round&across=144&wheels=32x7). The three steps stay the same.

## Lever connectors

![A lever connector in its holder](images/wago.jpg)

One connector for plus, one for minus, and every sensor gets its power there instead of queueing at the Arduino's one 5V pin. There are holders for the WAGO 221-412, 221-413 and 221-415, for 2, 3 and 5 wires.

1. Lay the connector on the plate, its flat side down.
2. Put the frame over it. The wires come out at the open side.
3. Turn in the two screws: 3, 4 or 5 holes apart. The frame is a little tight, and a gap of 0.1 to 0.3 mm below it is right.

The wires can be up to 3.5 mm thick, insulation included. It works below the plate too.

## Jumper wires

![Jumper wires in a hook](images/wire-hook.jpg)

1. Screw the hook down with its ring turned the way the wires run.
2. Pull a wire tight, slide it along the plate below the toe, and lift it. Its plugs stay where they are.

There is room for about 30 wires up to 2 mm thick. If you have more, print a second hook, and maybe draw a wiring diagram.

## Cables

![A USB cable in its clamp](images/cable-clamp.jpg)

1. Lay the cable on the plate and the clamp across it, its ribs down.
2. Tighten the two screws in turn until the cable can't slide. The clamp doesn't touch the plate then, and it shouldn't.

It takes cables of 3 to 6.5 mm. For a thinner one pull a cable tie through two holes of the plate. I won't tell anyone.

## Battery box

![A battery holder between two clamps](images/battery-box.jpg)

**Measure your box first.** The print file is for a holder of 78 × 41 × 21.5 mm (length, width, height) with two 18650 cells, and 0.3 mm more or less is fine. Every maker has their own opinion about that size. For another one, [send me](https://github.com/madequate/screwboard/issues/new/choose) your three numbers.

1. Put the box on the plate and one clamp over each end, the rims outside.
2. Turn in the four screws, a little on each in turn. They are 7 holes apart across the box and 9 along it. A small gap below the feet is right.

The cells come out between the two clamps, without taking anything off. The same clamp also holds a power bank, a box for AA cells or a voltage converter.

**Never clamp a bare LiPo cell.** Squeezed, it can catch fire.
