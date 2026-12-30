# Using Screwboard

Everything you'd otherwise find out the hard way.

**Boards:** [The screw](#the-screw) · [Corner piece and wedges](#corner-piece-and-wedges) · [Trays](#trays) · [Bars](#bars) · [Breadboards](#breadboards) · [Small boards and screens](#small-boards-and-screens) · [Tilting feet](#tilting-feet)

**Plates:** [Feet and levels](#feet-and-levels) · [Hinges](#hinges) · [An upright plate](#an-upright-plate) · [Two plates side by side](#two-plates-side-by-side)

**Motors:** [Servo stand and gimbal](#servo-stand-and-gimbal) · [Standard servo](#standard-servo) · [A servo on its side](#a-servo-on-its-side) · [Motors](#motors) · [Steppers](#steppers) · [Round plate](#round-plate)

**Wires and power:** [Lever connectors](#lever-connectors) · [Jumper wires](#jumper-wires) · [Cables](#cables) · [Battery box](#battery-box)

Holes are named by row and hole: rows from the front, holes from the left. Both start at 1, like normal people count. The small dots in the plate mark every fifth one, so you don't have to start over when somebody talks to you.

Everything here is for both [kinds of plates](../README.md#two-kinds-of-plates). Where I count holes, the numbers are right for both. Where I give millimetres from hole to hole, they're for the plates with 8 mm.

## The screw

1. Turn the screw through the part once, until it hangs loose in it. Now it can't get lost, and its head can press the part down.
2. Put the part on the plate and turn the screw in with two fingers, four turns.
3. Do the last bit with a PH2 screwdriver, gently. It's plastic. You're stronger than it is, no need to prove it.

If a part has more than one screw, start all of them first and tighten them at the end. Ask anyone who has built a flat-pack wardrobe. Motor clamps and brackets have plain holes: there the screw simply goes through.

The holes of such a part are a little long, because it fits both kinds of plates. On an 8 mm plate the screws stand at the ends that are nearer to each other, on an 8.33 mm plate at the outer ends. You don't have to remember that. Put the part on the plate, and you can see which end has a hole below it.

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

The edge must be free for about 26 mm where the wedge presses, 2 mm wide on both faces of the board. The board can be 1.0 to 1.7 mm thick, and it has 3 mm of room for solder joints below it. A board with long pins on its underside doesn't fit yet: put it into a [breadboard](#breadboards).

| Board | Plate | Corner piece | Wedges |
|---|:-:|---|---|
| ESP32 DevKit V1 with 30 pins on its upper side, USB on the left | S | row 1, hole 1 | row 6, hole 4 and row 3, hole 9 |
| Relay board, 50 × 26 mm | S | row 1, hole 1 | row 6, hole 5 and row 3, hole 9 |
| Arduino Uno, USB on the left | M | row 9, hole 1 | row 1, hole 4 and row 5, hole 11 |

On an 8.33 mm plate the ESP32 and the Uno use the same holes. Only the relay board wants to be special: its wedges go into row 5, hole 5 and row 3, hole 8.

![An Arduino Uno on plate M](images/arduino-uno.jpg)

## Trays

A tray is made for one kind of board. Two screws hold the tray and the board, and you don't have to look for the right holes.

| Tray | Smallest plate | From screw to screw |
|---|:-:|---|
| Raspberry Pi 3B, 3B+, 4B and 5 | M | 7 and 7 holes |
| Raspberry Pi Zero, Zero W and Zero 2 W | S | 8 and 4 holes |
| Arduino Uno R3 and R4 | M | 7 and 7 holes |
| Arduino Mega 2560 | M | 11 and 7 holes |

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

A bar is a straight, fixed edge with the groove on both sides. Put it between two boards, or use it instead of the corner piece when a board is long. From the line of its screws to the edge of a board it's 5.1 mm (board 1.4 mm thick) or 5.3 mm (1.6 mm).

`holes` in [`bar.scad`](../scad/bar.scad) makes longer ones.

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

**Measure your board first.** 0.3 mm larger or 0.5 mm smaller is fine, and 1.0 to 1.8 mm thick. The 0.96 inch OLED comes in at least four sizes. The shops know this and say nothing. For any other small board choose `my own` in [`small-tray.scad`](../scad/small-tray.scad) and type in its width, height and thickness.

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

If the click is too firm or too soft for you, change `finger` in [`tilting-foot.scad`](../scad/tilting-foot.scad). That's the thickness of the springy part. And use two feet from the same version: since 0.3 they're 4 mm taller.

![The two screens from behind](images/small-screens-behind.jpg)

## Feet and levels

![Two plates on standoffs](images/two-levels.jpg)

- **Feet:** turn four standoffs into the plate from below.
- **Second level:** turn standoffs into the plate from above, put the next plate on them, one screw in each. Two standoffs on each other give 40 mm of room.
- **Third level and more:** turn a long standoff through the upper plate until it hangs free in it, like a screw. Then turn it into the standoff below. It holds the plate, and the next level stands on it.

One hole takes a foot or a pillar, but not both, so put the feet one hole further along. Or build it upside down, which sounds silly and looks better: short standoffs into the underside of the upper plate, then long ones through the lower plate into them. Now the long ones are the feet, in the same holes, and the top stays free of screws.

<img src="images/levels.svg" width="640" alt="Cut through three plates that stand on standoffs">

## Hinges

| Closed | Open |
|:-:|:-:|
| ![Two plates, closed](images/hinge-closed.jpg) | ![The upper plate stands open](images/hinge-open.jpg) |

Two hinges take the place of the two standoffs at the back. They come in the heights of one, two and three standoffs: 20, 40 and 60 mm.

1. New from the printer: turn the upper arm all the way, both ways. One thin layer breaks loose the first time. That's the plan, you didn't ruin it.
2. Put the hinges into the last row of the lower plate, the small lip behind the plate's edge. Open them and screw them down from above.
3. Put the standoffs into the front row, in line with the hinges.
4. Close the hinges and lay the upper plate on top. Two screws go into the hinges, two into the standoffs.

**To open it,** take out the two screws in front and lift. The plate stops a little past upright and stands there. Leave the cables between the plates long enough to come along, or you'll unplug all of them in one go.

| Heights | 40 mm is enough for an Arduino Uno with its cables |
|:-:|:-:|
| ![Hinges for 20, 40 and 60 mm](images/hinge-heights.jpg) | ![An Arduino Uno below the open plate](images/hinge-40mm.jpg) |

`height` in [`hinge.scad`](../scad/hinge.scad) makes any other height up to 80 mm.

## An upright plate

![A breadboard on an upright plate, an Arduino Uno in front of it](images/upright-plate.jpg)

1. Put two angle pieces into the second row of the lower plate, their upright side towards the edge. Tighten these two screws now. In a minute the upper ones will be in the way.
2. Hold the second plate against the edge of the lower one, its front towards you. The two screws go into its third row from below.

Both plates end at the same height below, so everything stands flat on the table.

## Two plates side by side

![Two plates joined with two bars](images/joined-plates.jpg)

Put two plates edge to edge and join them with two bars, one screw in each plate. Exactly one row of holes is missing between them: from the last hole of one plate to the first of the other it's two steps. So you can go on counting as if nothing had happened. Between two 8.33 mm plates you'll see daylight, almost 1 mm of it. That's how it should be.

## Servo stand and gimbal

You need two 9 g servos (SG90 or MG90) with the small screws for their shafts. They're in that little bag you were about to throw away. For the gimbal you also need a Raspberry Pi AI Camera.

**Servo stand**
1. Screw the stand to the plate with two screws. Its holes are 3 and 4 holes apart.
2. Lead the cable out through the tunnel and drop the servo in from above. Its ears (the two tabs with the holes) lie on the two blocks.
3. Turn in one screw beside each ear. The heads press the ears down.

**Gimbal**
1. First let both servos turn to their middle position (90 degrees). Everybody forgets this once.
2. Press the U on the shaft of the servo in the stand. Turn in the servo's small screw through the U.
3. Press the shaft of the second servo into the leg of the U that has a hole. Turn in its small screw.
4. Slide the camera holder on from the front, until the round knob of the U sits at the end of its slot. The lower ear of the servo goes into the hook.
5. Turn in the first short screw beside the upper ear, then put the camera in and turn in the second one.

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

For another size, other wheels, or no slots at all, [make your own](https://madequate.github.io/screwboard/#your-plate?shape=round&across=144&wheels=32x7). The three steps stay the same. ([`round-plate.scad`](../scad/round-plate.scad) does it too, for people who'd rather type.)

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

**Measure your box first.** The print file is for a holder of 78 × 41 × 21.5 mm (length, width, height) with two 18650 cells, and 0.3 mm more or less is fine. Every maker has their own opinion about that size. For another one type your three numbers into [`box-clamp.scad`](../scad/box-clamp.scad).

1. Put the box on the plate and one clamp over each end, the rims outside.
2. Turn in the four screws, a little on each in turn. They are 7 holes apart across the box and 9 along it. A small gap below the feet is right.

The cells come out between the two clamps, without taking anything off. The same clamp also holds a power bank, a box for AA cells or a voltage converter.

**Never clamp a bare LiPo cell.** Squeezed, it can catch fire.
