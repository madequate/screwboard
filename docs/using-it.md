# Using Screwboard

[The screw](#the-screw) · [Corner piece and wedges](#corner-piece-and-wedges) · [Trays](#trays) · [Bars](#bars) · [Breadboards](#breadboards) · [Feet and levels](#feet-and-levels) · [Servo and gimbal](#servo-stand-and-gimbal) · [Motors](#motors) · [Two plates](#two-plates-side-by-side)

Holes are named by row and hole: rows from the front, holes from the left, both from 1, because this is hardware. The small dots in the plate mark every fifth one.

## The screw

1. Turn the screw through the part once, until it hangs free in it. Now it can't get lost, and its head can press the part down.
2. Put the part on the plate and turn the screw in with two fingers, four turns.
3. Do the last bit with a PH2 screwdriver, gently. It is plastic.

If a part has more than one screw, start all of them first, then tighten. Motor clamps and brackets have plain holes: there the screw simply goes through.

## Corner piece and wedges

This holds nearly every board, with or without holes. The corner piece holds one corner, the wedges press on the two opposite sides.

| Wedge pulled back | Wedge pushed in |
|:-:|:-:|
| ![The wedge does not touch the board](images/wedge-open.jpg) | ![The wedge presses on the board](images/wedge-closed.jpg) |

1. Screw the corner piece down and put one corner of the board into its groove. Take the corner beside the USB socket: then the corner piece takes the pull of the cable.
2. Look for a hole 4 to 12 mm beside the opposite edge, there is always one. Screw a wedge into it, its groove towards the board. Leave the screw one turn loose.
3. Pull the wedge back, slide it to the board, and push its thick end the way the arrow points until it presses.
4. Tighten the screw.
5. Do the same with the second wedge.

**To take the board out,** loosen one wedge by one turn and pull it back. It stays on its screw.

The edge must be free for about 26 mm where the wedge presses, 2 mm wide on both faces of the board. The board can be 1.0 to 1.7 mm thick, and has 3 mm of room for solder joints below it. A board with long pins on its underside doesn't fit yet: put it into a [breadboard](#breadboards).

| Board | Plate | Corner piece | Wedges |
|---|:-:|---|---|
| ESP32 DevKit V1 with 30 pins on its upper side, USB on the left | S | row 1, hole 1 | row 6, hole 4 and row 3, hole 9 |
| Relay board, 50 × 26 mm | S | row 1, hole 1 | row 6, hole 5 and row 3, hole 9 |
| Arduino Uno, USB on the left | M | row 9, hole 1 | row 1, hole 4 and row 5, hole 11 |

![An Arduino Uno on plate M](images/arduino-uno.jpg)

## Trays

A tray is made for one board. Two screws hold the tray and the board, and you don't have to look for the right holes.

| Tray | Smallest plate | From screw to screw |
|---|:-:|---|
| Raspberry Pi 3B, 3B+, 4B and 5 | M | 8 and 7 holes |
| Raspberry Pi Zero, Zero W and Zero 2 W | S | 8 and 4 holes |
| Arduino Uno R3 and R4 | M | 7 and 7 holes |
| Arduino Mega 2560 | M | 11 and 7 holes |

![A Raspberry Pi 5 in its tray on plate M](images/tray-raspberry-pi.jpg)

1. Put the tray on the plate. It also fits turned by 90 degrees.
2. Lay the board on it, two of its holes on the two pegs. At the Pi Zero, first tip the front edge under the hook.
3. Turn in the two screws. Their heads reach over the edge of the board and hold the tray and the board.

**To take the board out,** remove one screw and open the other by two turns. Lift the free corner off its peg, and slide the board out from under the other head.

| Arduino Uno | Arduino Mega |
|:-:|:-:|
| ![An Arduino Uno in its tray](images/tray-arduino-uno.jpg) | ![An Arduino Mega in its tray](images/tray-arduino-mega.jpg) |

- **Raspberry Pi 3, 4 and 5:** the tray has a third hole, beside pin 1. If you often pull at the wires, put a screw there too.
- **Shields, HATs and the Active Cooler of the Pi 5** fit, with the screws in place. Leave out a HAT's own standoffs: the tray uses those holes.

The Pi Zero, taken apart, and in both directions:

![Tray, board and screws one above the other](images/tray-apart.jpg)

![The tray fits in both directions](images/tray-two-ways.jpg)

## Bars

A bar is a straight, fixed edge with the groove on both sides. Use it between two boards, or instead of the corner piece for a long board. From the line of its screws to the edge of a board it is 5.1 mm (board 1.4 mm thick) or 5.3 mm (1.6 mm).

`holes` in [`bar.scad`](../scad/bar.scad) makes longer ones.

## Breadboards

![Breadboard with two sticky feet](images/breadboard-apart.jpg)

1. Screw two sticky feet to the plate, facing each other. The table shows the distance of their screws.
2. Peel the paper off the pad below the breadboard, only at the two ends.
3. Press the breadboard down on the feet. The pad sticks once, so aim first.

From then on the feet stay on the breadboard, and two screws take it off and put it back.

| Breadboard | From screw to screw | Smallest plate |
|---|---|:-:|
| Mini, 170 points (feet on the long sides) | 6 holes, 48 mm | S |
| 400 points | 12 holes, 96 mm | M |
| 830 points | 23 holes, 184 mm | L |

![A mini and a large breadboard on plate L](images/breadboards.jpg)

## Feet and levels

![Two plates on standoffs](images/two-levels.jpg)

- **Feet:** turn four standoffs into the plate from below.
- **Second level:** turn standoffs into the plate from above, put the next plate on them, one screw in each. Two standoffs on each other give 40 mm of room.
- **Third level and more:** turn a long standoff through the upper plate until it hangs free in it, like a screw. Then turn it into the standoff below. It holds the plate, and the next level stands on it.

One hole takes a foot or a pillar, not both, so put the feet one hole further. Or build it upside down: short standoffs into the underside of the upper plate, then long ones through the lower plate into them. Now the long ones are the feet, in the same holes, and the top stays free of screws.

<img src="images/levels.svg" width="640" alt="Cut through three plates that stand on standoffs">

## Servo stand and gimbal

You need two 9 g servos (SG90 or MG90) with the small screws for their shafts, and for the gimbal a Raspberry Pi AI Camera.

**Servo stand**
1. Screw the stand to the plate with two screws. Its holes are 3 and 4 holes apart.
2. Lead the cable out through the tunnel and drop the servo in from above. Its ears lie on the two blocks.
3. Turn in one screw beside each ear. The heads press the ears down.

**Gimbal**
1. Press the U on the shaft of the servo in the stand. Turn in the servo's small screw through the U.
2. Press the shaft of the second servo into the leg of the U that has a hole. Turn in its small screw.
3. Slide the camera holder on from the front, until the round knob of the U sits at the end of its slot. The lower ear of the servo goes into the hook.
4. Turn in the first short screw beside the upper ear, then put the camera in and turn in the second one.

Before you press a part on a shaft, let the servo go to its middle position. Everybody forgets this once.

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

- **Clamp:** put it over the motor and turn in the two screws, a little on each side in turn. It is slightly lower than the motor, so it really presses. Its pegs go into the two holes on the front of the motor (25 and 37 mm).
- **Bracket:** first screw the motor to the bracket, then the bracket to the plate.
- **A small robot,** as in the picture: two micro motors with 32 mm wheels at the back and one standoff in front, all below plate S.

![A small robot, its motors below the plate](images/robot.jpg)

## Two plates side by side

![Two plates joined with two bars](images/joined-plates.jpg)

Two bars across the gap join two plates, with one screw in each plate. Side by side the plates leave out exactly one row of holes, so the grid goes on: across the gap the holes are 16 mm apart.
