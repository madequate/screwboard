<h1 align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/logo-dark.png">
    <img src="docs/images/logo.png" alt="Screwboard" width="480">
  </picture>
</h1>

<p align="center"><b>Breadboard for the wires. Screwboard for everything else.</b></p>

<p align="center"><a href="https://madequate.github.io/screwboard/"><b>Look up your board and spin the parts around in 3D</b></a></p>

> [!IMPORTANT]
> **Version 0.1, still being tested.** Most parts have only been tested on a screen, where gravity is optional, and the pictures are renders of the print files, not photos. Until [1.0](#versions) the sizes can still change, and then today's screw may not fit next month's plate. Print only what you need, and if something doesn't fit, [tell me](https://github.com/madequate/screwboard/issues).

All I wanted was a small camera gimbal with a Raspberry Pi. But everything slid off everything, there were cables everywhere, and at some point it looked easier to invent a plate than to keep holding the Pi down with my elbow.

This is the plate. It's 3D-printed, it has a thread in every hole, and it's for Arduino, Raspberry Pi and ESP32 projects, or for whatever else keeps falling off your desk. You screw it all down and it stays there, even when somebody needs the table for dinner. The screws are printed too. If one rolls under the fridge, let it live there and print another.

(The gimbal is in here as well, further down. It had to wait.)

![A Raspberry Pi Zero, a camera gimbal and a motor on plate M](docs/images/overview.jpg)

- There's one screw for everything, so you can stop digging for the M2.5 ones. Two fingers turn it in, and a Phillips screwdriver (PH2) does the last bit.
- The holes are 8 mm apart and all have the same thread, in the plates, in the parts and in the standoffs. If something doesn't line up, count again. If it still doesn't, it's my fault.
- Boards are held by their edges or by their own holes, so you can still get at the sockets and pins. A board you can't plug anything into is a coaster.
- Both sides work, so motors and cables can go below. If the top is full, add a floor.

## Start here

1. Print [`starter-set.3mf`](3mf/starter-set.3mf): plate S, four standoffs as feet, a corner piece, two wedges and eight screws. It's 37 g of PETG, so if I'm wrong about all this, you find out cheaply.
2. Screw the feet into the plate from below.
3. Put your board on the plate like in the picture: the corner piece at one corner, a wedge on each of the two opposite sides.

[**Using it**](docs/using-it.md) shows every step, and which holes to use for common boards. Read it now, or in ten minutes, when the wedge is on backwards.

Plate S takes boards up to 65 × 33 mm, plate M up to 113 × 65 mm. An Arduino Uno needs plate M.

The ESP32 in the picture has its pins on top. Most ESP32 boards and Arduino Nanos come with long pins below, and those have to sit in a [breadboard](docs/using-it.md#breadboards) for now. I know. A holder for them is next on the list.

![An ESP32 board held by a corner piece and two wedges](docs/images/esp32.jpg)

## Parts

`3mf` has the print files, with the right settings and the screws already in them. `stl` has the single parts, and `scad` is for when you know better than me.

The colours in the pictures are a system: plates grey, screws yellow, standoffs, hinges and feet purple, everything that holds a board or a screen orange, servo and camera parts white, motor holders blue, wires and power green. Yours will be whatever is left on the spool.

### Base

| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | Part | Files |
|:-:|---|---|
| <img src="docs/images/parts/plate.jpg" width="160" alt=""> | **Plates S, M, L**<br>Like T-shirts, except that these fit each other: the long side of one is as long as the short side of the next. 6 mm thick.<br>88 × 56, 136 × 88, 216 × 136 mm. 17, 42, 102&nbsp;g | 3MF: [S](3mf/plate-S.3mf), [M](3mf/plate-M.3mf), [L](3mf/plate-L.3mf)<br>[STL](stl/plate-S.stl) (only S, the others are too big)<br>[SCAD](scad/plate.scad) |
| <img src="docs/images/parts/round-plate.jpg" width="160" alt=""> | **Round plate**<br>For robots that turn on the spot. It has two slots for 32 mm wheels, and no corners to get stuck on a chair leg. 144 mm across, 180 holes, 54&nbsp;g | [3MF](3mf/round-plate.3mf)<br>(too big as STL)<br>[SCAD](scad/round-plate.scad) |
| <img src="docs/images/parts/screw.jpg" width="160" alt=""> | **Screw**<br>Holds everything. Only the camera gimbal needs two short ones of its own. Head 9 mm wide, 7 mm tall, 0.8&nbsp;g. Print a few extra, you know what happens to screws. | [3MF](3mf/screws-and-standoffs.3mf)<br>[STL](stl/screw.stl)<br>[SCAD](scad/screw.scad) |
| <img src="docs/images/parts/standoff.jpg" width="160" alt=""> | **Standoff**<br>Screw it in from below and it's a foot, from above and it's a pillar for the next plate. Step on one barefoot and you'll remember it. 20 mm high, two on each other give 40. 2.5&nbsp;g | [3MF](3mf/screws-and-standoffs.3mf)<br>[STL](stl/standoff.stl)<br>[SCAD](scad/standoff.scad) |
| <img src="docs/images/parts/standoff-long.jpg" width="160" alt=""> | **Long standoff**<br>Goes through a plate into the standoff below, for the third level and up. I won't tell you when to stop, but at some point it's furniture. 2.6&nbsp;g | [3MF](3mf/screws-and-standoffs.3mf)<br>[STL](stl/standoff-long.stl)<br>[SCAD](scad/standoff.scad) |
| <img src="docs/images/parts/hinge.jpg" width="160" alt=""> | **Hinge**, for 20, 40 or 60 mm between two plates<br>Two of them replace the standoffs at the back, and the upper plate opens like the hood of a car. It stays up by itself while you look inside and pretend to know what's wrong. 3.7, 5.3, 7.0&nbsp;g | 3MF: [20 mm](3mf/hinges-20mm.3mf), [40 mm](3mf/hinges-40mm.3mf), [60 mm](3mf/hinges-60mm.3mf)<br>STL: [20 mm](stl/hinge-20mm.stl), [40 mm](stl/hinge-40mm.stl), [60 mm](stl/hinge-60mm.stl)<br>[SCAD](scad/hinge.scad) |
| <img src="docs/images/parts/angle-piece.jpg" width="160" alt=""> | **Angle piece**<br>Two of them hold a plate upright on another one, for a front panel or a wall of sensors. One alone just spins. 11 × 21 mm, 23 mm high, 2.9&nbsp;g | [3MF](3mf/angle-pieces.3mf)<br>[STL](stl/angle-piece.stl)<br>[SCAD](scad/angle-piece.scad) |

### Boards

| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | Part | Files |
|:-:|---|---|
| <img src="docs/images/parts/corner.jpg" width="160" alt=""> | **Corner piece**<br>Holds one corner of nearly any board. The other three are the wedges' problem. 14 × 13 mm, 0.6&nbsp;g | [3MF](3mf/starter-set.3mf)<br>[STL](stl/corner.stl)<br>[SCAD](scad/corner.scad) |
| <img src="docs/images/parts/wedge.jpg" width="160" alt=""> | **Wedge**<br>Push it along the edge of the board and it comes up to 8 mm closer, presses, and stays there once its screw is tight. So it fits every width. 30 × 17 mm, 1.9&nbsp;g | [3MF](3mf/starter-set.3mf)<br>[STL](stl/wedge.stl)<br>[SCAD](scad/wedge.scad) |
| <img src="docs/images/parts/tray-pi-3-4-5.jpg" width="160" alt=""> | **Trays** for Raspberry Pi 3, 4 and 5, Raspberry Pi Zero, Arduino Uno and Mega<br>For the board you use all the time. Two screws hold the tray and the board, and nobody has to count holes. 3.2 to 5.2&nbsp;g | 3MF: [Pi 3, 4, 5](3mf/raspberry-pi-tray.3mf), [Pi Zero](3mf/raspberry-pi-zero-tray.3mf), [Uno](3mf/arduino-uno-tray.3mf), [Mega](3mf/arduino-mega-tray.3mf)<br>STL: [Pi 3, 4, 5](stl/tray-pi-3-4-5.stl), [Pi Zero](stl/tray-pi-zero.stl), [Uno](stl/tray-arduino-uno.stl), [Mega](stl/tray-arduino-mega.stl)<br>[SCAD](scad/tray.scad) |
| <img src="docs/images/parts/bar.jpg" width="160" alt=""> | **Bar**<br>A fixed edge with a groove all round, for a board on each side. The wedges still do the pressing. Two bars also join two plates. 29 × 13 mm, 1.6&nbsp;g | [3MF](3mf/bars.3mf)<br>[STL](stl/bar.stl)<br>[SCAD](scad/bar.scad) |
| <img src="docs/images/parts/sticky-foot.jpg" width="160" alt=""> | **Sticky foot**<br>The sticky pad below a breadboard works exactly once, and you were about to waste it on the desk. Stick it to two of these, and from then on two screws take the breadboard off as often as you like. With double-sided tape they also hold other flat things. 44 × 23 mm, 1.7&nbsp;g | [3MF](3mf/breadboard-feet.3mf)<br>[STL](stl/sticky-foot.stl)<br>[SCAD](scad/sticky-foot.scad) |

### Sensors and screens

![Two screens on tilting feet, two sensors flat on the plate](docs/images/small-screens.jpg)

| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | Part | Files |
|:-:|---|---|
| <img src="docs/images/parts/small-tray.jpg" width="160" alt=""> | **Small trays** for Qwiic boards (25 × 25 mm), STEMMA QT boards (25 × 18 mm), the HC-SR04, OLEDs of 0.96 and 1.3 inch, and the LCD 1602<br>Two screws hold the tray and the board. If yours isn't on the list, type three numbers into the source, and now it is. 2.0 to 4.6&nbsp;g | 3MF: [Qwiic](3mf/qwiic-25x25-tray.3mf), [STEMMA QT](3mf/stemma-qt-25x18-tray.3mf), [HC-SR04](3mf/hc-sr04-tray.3mf), [OLED 0.96](3mf/oled-0.96-tray.3mf), [OLED 1.3](3mf/oled-1.3-tray.3mf), [LCD 1602](3mf/lcd-1602-tray.3mf)<br>STL: [Qwiic](stl/tray-qwiic-25x25.stl), [STEMMA QT](stl/tray-stemma-qt-25x18.stl), [HC-SR04](stl/tray-hc-sr04.stl), [OLED 0.96](stl/tray-oled-0.96.stl), [OLED 1.3](stl/tray-oled-1.3.stl), [LCD 1602](stl/tray-lcd-1602.stl)<br>[SCAD](scad/small-tray.scad) |
| <img src="docs/images/parts/tilting-foot.jpg" width="160" alt=""> | **Tilting foot**, plain or with a lock<br>Two of them carry a small tray. Push the screen and it clicks to 45, 60, 75 or 90 degrees. One more screw locks it, for homes with little brothers. 3.3 and 3.8&nbsp;g | [3MF](3mf/tilting-feet.3mf)<br>STL: [plain](stl/tilting-foot.stl), [with lock](stl/tilting-foot-lock.stl)<br>[SCAD](scad/tilting-foot.scad) |

### Servos and camera

| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | Part | Files |
|:-:|---|---|
| <img src="docs/images/parts/servo-stand.jpg" width="160" alt=""> | **Servo stand**<br>Holds a 9&nbsp;g servo (SG90, MG90) by its ears, the two tabs with the holes. It sounds worse than it is. Shaft pointing up. 34 × 42 mm, 21 mm high, 6.3&nbsp;g | [3MF](3mf/servo-stand-and-gimbal.3mf)<br>[STL](stl/servo-stand.stl)<br>[SCAD](scad/servo-stand.scad) |
| <img src="docs/images/parts/servo-stand-standard.jpg" width="160" alt=""> | **Standard servo stand**<br>The same for the big ones (MG996R, DS3218, S3003), shaft pointing up. 42 × 59 mm, 31 mm high, 15.5&nbsp;g | [3MF](3mf/standard-servo-stand.3mf)<br>[STL](stl/servo-stand-standard.stl)<br>[SCAD](scad/servo-stand-standard.scad) |
| <img src="docs/images/parts/servo-clamp.jpg" width="160" alt=""> | **Servo clamps**, for a servo on its side<br>For wheels, legs and arms, in 9&nbsp;g and standard size. Wheels need a servo that turns all the way round, like the FS90R. A normal one does half a turn and considers the job done. 3.2 and 6.3&nbsp;g | 3MF: [9 g](3mf/lying-servos-9g.3mf), [standard](3mf/lying-servos-standard.3mf)<br>STL: [9 g](stl/servo-clamp-9g.stl), [standard](stl/servo-clamp-standard.stl)<br>[SCAD](scad/servo-clamp.scad) |
| <img src="docs/images/parts/gimbal.jpg" width="160" alt=""> | **Camera gimbal**<br>Turns and tilts a Raspberry Pi AI Camera with two 9&nbsp;g servos, and stands on the servo stand. 13.7&nbsp;g | [3MF](3mf/servo-stand-and-gimbal.3mf)<br>STL: [U](stl/gimbal-u.stl), [camera holder](stl/gimbal-camera-holder.stl), [short screw](stl/gimbal-short-screw.stl)<br>[SCAD](scad/gimbal) |

### Motors

| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | Part | Files |
|:-:|---|---|
| <img src="docs/images/parts/motor-clamp.jpg" width="160" alt=""> | **Motor clamps**, no metal screws<br>Two printed screws press it down on the motor. For micro (N20), 25 mm, 37 mm and yellow TT gearmotors. 2.6 to 10.9&nbsp;g | 3MF: [micro](3mf/motor-micro.3mf), [25 mm](3mf/motor-25mm.3mf), [37 mm](3mf/motor-37mm.3mf), [TT](3mf/motor-yellow-tt.3mf)<br>STL: [micro](stl/motor-clamp-micro.stl), [25 mm](stl/motor-clamp-25mm.stl), [37 mm](stl/motor-clamp-37mm.stl), [TT](stl/motor-clamp-yellow-tt.stl)<br>[SCAD](scad/motor-clamp.scad) |
| <img src="docs/images/parts/motor-bracket.jpg" width="160" alt=""> | **Motor brackets**, with the motor's own metal screws<br>Same motors, same holes, for people who don't trust plastic. (The plate is plastic too. Let's not tell them.) 1.9 to 7.1&nbsp;g | 3MF: the same files<br>STL: [micro](stl/motor-bracket-micro.stl), [25 mm](stl/motor-bracket-25mm.stl), [37 mm](stl/motor-bracket-37mm.stl), [TT](stl/motor-bracket-yellow-tt.stl)<br>[SCAD](scad/motor-bracket.scad) |
| <img src="docs/images/parts/stepper-clamp.jpg" width="160" alt=""> | **Stepper clamps**, no metal screws<br>For the 28BYJ-48 and for NEMA 17 motors of any length. Print them in PETG, because a stepper gets hot even while it does nothing, which takes talent. 4.7 and 9.6&nbsp;g | 3MF: [28BYJ-48](3mf/stepper-28byj-48.3mf), [NEMA 17](3mf/stepper-nema17.3mf)<br>STL: [28BYJ-48](stl/stepper-clamp-28byj-48.stl), [NEMA 17](stl/stepper-clamp-nema17.stl)<br>[SCAD](scad/stepper-clamp.scad) |

### Wires and power

![A battery, two lever connectors, an Arduino Uno and a breadboard on plate L](docs/images/wires-and-power.jpg)

| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | Part | Files |
|:-:|---|---|
| <img src="docs/images/parts/wago-holder.jpg" width="160" alt=""> | **WAGO holder**, for lever connectors with 2, 3 or 5 wires (221-412, -413, -415)<br>Your Arduino has one 5V pin and you have four sensors. So you need one connector for plus and one for minus. The holder keeps them on the plate and leaves the levers free. 2.5 to 3.0&nbsp;g | 3MF: [2](3mf/wago-holders-2.3mf), [3](3mf/wago-holders-3.3mf), [5 wires](3mf/wago-holders-5.3mf)<br>STL: [2](stl/wago-holder-2.stl), [3](stl/wago-holder-3.stl), [5 wires](stl/wago-holder-5.stl)<br>[SCAD](scad/wago-holder.scad) |
| <img src="docs/images/parts/wire-hook.jpg" width="160" alt=""> | **Wire hook**<br>Holds about thirty jumper wires, and you don't have to unplug one to get it in. 25 × 9 mm, 1.3&nbsp;g | [3MF](3mf/wire-hooks-and-cable-clamps.3mf)<br>[STL](stl/wire-hook.stl)<br>[SCAD](scad/wire-hook.scad) |
| <img src="docs/images/parts/cable-clamp.jpg" width="160" alt=""> | **Cable clamp**<br>Takes the pull of a cable, so the socket doesn't have to. For cables of 3 to 6.5 mm. 25 × 9 mm, 0.8&nbsp;g | [3MF](3mf/wire-hooks-and-cable-clamps.3mf)<br>[STL](stl/cable-clamp.stl)<br>[SCAD](scad/cable-clamp.scad) |
| <img src="docs/images/parts/box-clamp.jpg" width="160" alt=""> | **Box clamp**<br>Two of them hold a battery holder for two 18650 cells (78 × 41 × 21.5 mm), and the cells still come out. For another box, type three numbers into the source. Never clamp a bare LiPo cell: squeezed, it can catch fire. 4.0&nbsp;g each | [3MF](3mf/battery-2x18650.3mf)<br>[STL](stl/box-clamp-2x18650.stl)<br>[SCAD](scad/box-clamp.scad) |

## Print settings

The `3mf` files were made with PrusaSlicer for a Prusa CORE One with a 0.4 mm nozzle. If you have another printer, choose it in PrusaSlicer first. If you have another slicer, you get to type:

| | Small parts | Plates |
|---|---|---|
| Material | PETG | PETG |
| Layers | 0.2 mm | 0.2 mm |
| Perimeters | 3 (gimbal: 4) | 2 |
| Infill | 100 %, rectilinear | 15 %, gyroid |
| Supports | none | none |

- Every STL file already lies the way it should print, even if it looks wrong to you. Leave it, or the part breaks along its layers, probably while you're showing it to someone.
- Your slicer may offer supports for the cross in the screw and for the standoffs. It means well. Say no.
- The TT motor bracket stands on a small foot. Give it a brim of 3 mm.
- Hinges and tilting feet come off the bed in one piece, and stiff. Turn them firmly once, then they move.

## Versions

- **0.1**, December 2026: the first one, so nothing has changed yet. Enjoy it while it lasts.

1.0 comes when every part up there has been printed and has done some real work. Until then the number goes up a little whenever a part changes, and this is where I'll write which part it was, and whether your old screws still fit.

## Make your own part

The sources are [OpenSCAD](https://openscad.org) files, one for each part, with the sizes at the top. Two things matter: the part is 6 mm high where the screw goes through, and its holes are 8, 16, 24 … mm apart. Leave room for the head of the screw, and the rest is up to you. This is a complete part:

```openscad
include <lib/system.scad>

difference() {
  union() {
    cylinder(r = EYE_R, h = FOOT_H);              // the foot, round the screw
    translate([0, -5, 0]) cube([25, 10, 2]);      // your masterpiece goes here
  }
  screw_hole();                                   // the hole that every part has
}
```

So far it holds nothing, but it holds it very firmly.

- [`scad/template.scad`](scad/template.scad) is a good file to start from.
- [`scad/tray.scad`](scad/tray.scad) turns a list of numbers into a tray for another board.
- [`scad/example.scad`](scad/example.scad) puts parts on a plate, so you find out on the screen that there's no room for the screw, and not after printing.
- [`docs/design-rules.md`](docs/design-rules.md) has all the sizes, with reasons, in case you don't believe me.
- `python3 scad/export.py` writes the STL files.

## Contribute

New parts, fixes and photos of your builds are all welcome. What's missing most are holders for the Arduino Nano, the Raspberry Pi Pico, ESP32 boards and the D1 mini, so basically everything people actually own. [CONTRIBUTING.md](CONTRIBUTING.md) has the wish list and a few rules.

## Licence

[Creative Commons Attribution-NonCommercial-ShareAlike 4.0](LICENSE) for everything here. Without the lawyer:

- **Yes:** print it, use it, change it, share your changes. Name **madequate**, link to this page, and share under the same licence.
- **No:** don't sell it. That goes for the files, for prints of them, and for changed versions. One moved hole doesn't make it yours.

If you'd like to sell prints, ask me first, [on Printables](https://www.printables.com/@madequate). My other models live there too.
