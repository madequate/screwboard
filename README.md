<h1 align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/logo-dark.png">
    <img src="docs/images/logo.png" alt="Screwboard" width="480">
  </picture>
</h1>

<p align="center"><b>Breadboard for the wires. Screwboard for everything else.</b></p>

<p align="center"><a href="https://madequate.github.io/screwboard/"><b>Find your board and turn every part in 3D</b></a></p>

Every project starts tidy. An hour later the Raspberry Pi hangs from its own USB cable and the servo has walked off the table.

Screwboard is a 3D-printed plate for Arduino, Raspberry Pi and ESP32 projects, with a thread in every hole. You screw things down and they stay where you left them. The screws are printed too: drop one behind the desk and you print another.

![A Raspberry Pi Zero, a camera gimbal and a motor on plate M](docs/images/overview.jpg)

- **One screw for everything.** No box of M2, M2.5 and M3 to dig through. Two fingers turn it in, a Phillips screwdriver (PH2) does the last bit.
- **A hole every 8 mm, all with the same thread,** in the plates, the parts and the standoffs. What fits one hole fits all of them.
- **Boards are held by their edges or by their own holes.** Sockets and pins stay free. A board you can't plug anything into is a coaster.
- **Both sides work.** Motors and cables below, electronics on top, and more plates above when the project gets ideas.

> **Early version.** Most parts have only behaved well on a screen so far, and the pictures are renders of the print files, not photos. If something doesn't fit, [tell me](https://github.com/madequate/screwboard/issues).

## Start here

1. Print [`starter-set.3mf`](3mf/starter-set.3mf): plate S, four standoffs as feet, a corner piece, two wedges and eight screws. 37 g of PETG.
2. Screw the feet into the plate from below.
3. Put your board on the plate as in the picture: the corner piece at one corner, a wedge on each of the two opposite sides.

[**Using it**](docs/using-it.md) shows every step, and which holes to take for common boards. Plate S takes boards up to 65 × 33 mm, plate M up to 113 × 65 mm, so an Arduino Uno needs plate M.

The ESP32 in the picture has its pins on top. Boards with long pins below, like most Arduino Nanos, go into a [breadboard](docs/using-it.md#breadboards) for now. A holder for them is next on the list.

![An ESP32 board held by a corner piece and two wedges](docs/images/esp32.jpg)

## Parts

`3mf` has print files with the right settings and the screws included, `stl` the single parts, `scad` the sources.

In the pictures every type of part has its own colour: plates grey, screws yellow, standoffs, hinges and feet purple, everything that holds a board or a screen orange, servo and camera parts white, motor holders blue, wires and power green. Yours can be whatever is on the spool.

### Base

| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | Part | Files |
|:-:|---|---|
| <img src="docs/images/parts/plate.jpg" width="160" alt=""> | **Plates S, M, L**<br>6 mm thick. The long side of one is as long as the short side of the next.<br>88 × 56, 136 × 88, 216 × 136 mm. 17, 42, 102&nbsp;g | 3MF: [S](3mf/plate-S.3mf), [M](3mf/plate-M.3mf), [L](3mf/plate-L.3mf)<br>[STL](stl/plate-S.stl) (only S, the others are too big)<br>[SCAD](scad/plate.scad) |
| <img src="docs/images/parts/round-plate.jpg" width="160" alt=""> | **Round plate**<br>For robots that turn on the spot. Two slots for 32 mm wheels, and a rim that goes past chair legs. 144 mm across, 180 holes, 54&nbsp;g | [3MF](3mf/round-plate.3mf)<br>(too big as STL)<br>[SCAD](scad/round-plate.scad) |
| <img src="docs/images/parts/screw.jpg" width="160" alt=""> | **Screw**<br>Holds everything. Only the gimbal insists on two short ones of its own. Head 9 mm wide, 7 mm tall. 0.8&nbsp;g | [3MF](3mf/screws-and-standoffs.3mf)<br>[STL](stl/screw.stl)<br>[SCAD](scad/screw.scad) |
| <img src="docs/images/parts/standoff.jpg" width="160" alt=""> | **Standoff**<br>From below it's a foot, from above a pillar for the next plate. 20 mm high, two on each other give 40. 2.5&nbsp;g | [3MF](3mf/screws-and-standoffs.3mf)<br>[STL](stl/standoff.stl)<br>[SCAD](scad/standoff.scad) |
| <img src="docs/images/parts/standoff-long.jpg" width="160" alt=""> | **Long standoff**<br>Goes through a plate into the standoff below. For the third level and up, until it counts as furniture. 2.6&nbsp;g | [3MF](3mf/screws-and-standoffs.3mf)<br>[STL](stl/standoff-long.stl)<br>[SCAD](scad/standoff.scad) |
| <img src="docs/images/parts/hinge.jpg" width="160" alt=""> | **Hinge**, for 20, 40 or 60 mm between two plates<br>Two of them replace the standoffs at the back, and the upper plate opens like a lid and stays open by itself. 3.7, 5.3, 7.0&nbsp;g | 3MF: [20 mm](3mf/hinges-20mm.3mf), [40 mm](3mf/hinges-40mm.3mf), [60 mm](3mf/hinges-60mm.3mf)<br>STL: [20 mm](stl/hinge-20mm.stl), [40 mm](stl/hinge-40mm.stl), [60 mm](stl/hinge-60mm.stl)<br>[SCAD](scad/hinge.scad) |
| <img src="docs/images/parts/angle-piece.jpg" width="160" alt=""> | **Angle piece**<br>Two of them hold a plate upright on another one: a front panel, or a wall for sensors. 11 × 21 mm, 23 mm high, 2.9&nbsp;g | [3MF](3mf/angle-pieces.3mf)<br>[STL](stl/angle-piece.stl)<br>[SCAD](scad/angle-piece.scad) |

### Boards

| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | Part | Files |
|:-:|---|---|
| <img src="docs/images/parts/corner.jpg" width="160" alt=""> | **Corner piece**<br>Holds one corner of nearly any board. 14 × 13 mm, 0.6&nbsp;g | [3MF](3mf/starter-set.3mf)<br>[STL](stl/corner.stl)<br>[SCAD](scad/corner.scad) |
| <img src="docs/images/parts/wedge.jpg" width="160" alt=""> | **Wedge**<br>Push it along the board's edge: it comes up to 8 mm closer, presses, and stays. So it fits every width. 30 × 17 mm, 1.9&nbsp;g | [3MF](3mf/starter-set.3mf)<br>[STL](stl/wedge.stl)<br>[SCAD](scad/wedge.scad) |
| <img src="docs/images/parts/tray-pi-3-4-5.jpg" width="160" alt=""> | **Trays** for Raspberry Pi 3, 4 and 5, Raspberry Pi Zero, Arduino Uno and Mega<br>For the board you use all the time. Two screws hold the tray and the board, no counting holes. 3.2 to 5.2&nbsp;g | 3MF: [Pi 3, 4, 5](3mf/raspberry-pi-tray.3mf), [Pi Zero](3mf/raspberry-pi-zero-tray.3mf), [Uno](3mf/arduino-uno-tray.3mf), [Mega](3mf/arduino-mega-tray.3mf)<br>STL: [Pi 3, 4, 5](stl/tray-pi-3-4-5.stl), [Pi Zero](stl/tray-pi-zero.stl), [Uno](stl/tray-arduino-uno.stl), [Mega](stl/tray-arduino-mega.stl)<br>[SCAD](scad/tray.scad) |
| <img src="docs/images/parts/bar.jpg" width="160" alt=""> | **Bar**<br>A fixed edge with a groove all round, for a board on each side. Two of them also join two plates. 29 × 13 mm, 1.6&nbsp;g | [3MF](3mf/bars.3mf)<br>[STL](stl/bar.stl)<br>[SCAD](scad/bar.scad) |
| <img src="docs/images/parts/sticky-foot.jpg" width="160" alt=""> | **Sticky foot**<br>The sticky pad below a breadboard works exactly once. Stick it to two of these, and two screws take the breadboard off as often as you like. With double-sided tape also for other flat things. 44 × 23 mm, 1.7&nbsp;g | [3MF](3mf/breadboard-feet.3mf)<br>[STL](stl/sticky-foot.stl)<br>[SCAD](scad/sticky-foot.scad) |

### Sensors and screens

![Two screens on tilting feet, two sensors flat on the plate](docs/images/small-screens.jpg)

| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | Part | Files |
|:-:|---|---|
| <img src="docs/images/parts/small-tray.jpg" width="160" alt=""> | **Small trays** for Qwiic boards (25 × 25 mm), STEMMA QT boards (25 × 18 mm), the HC-SR04, OLEDs of 0.96 and 1.3 inch, and the LCD 1602<br>Two screws hold the tray and the board. For another board, type three numbers into the source. 2.0 to 4.6&nbsp;g | 3MF: [Qwiic](3mf/qwiic-25x25-tray.3mf), [STEMMA QT](3mf/stemma-qt-25x18-tray.3mf), [HC-SR04](3mf/hc-sr04-tray.3mf), [OLED 0.96](3mf/oled-0.96-tray.3mf), [OLED 1.3](3mf/oled-1.3-tray.3mf), [LCD 1602](3mf/lcd-1602-tray.3mf)<br>STL: [Qwiic](stl/tray-qwiic-25x25.stl), [STEMMA QT](stl/tray-stemma-qt-25x18.stl), [HC-SR04](stl/tray-hc-sr04.stl), [OLED 0.96](stl/tray-oled-0.96.stl), [OLED 1.3](stl/tray-oled-1.3.stl), [LCD 1602](stl/tray-lcd-1602.stl)<br>[SCAD](scad/small-tray.scad) |
| <img src="docs/images/parts/tilting-foot.jpg" width="160" alt=""> | **Tilting foot**, plain or with a lock<br>Two of them carry a small tray. Push the screen and it clicks to 45, 60, 75 or 90 degrees. One more screw locks it. 3.3 and 3.8&nbsp;g | [3MF](3mf/tilting-feet.3mf)<br>STL: [plain](stl/tilting-foot.stl), [with lock](stl/tilting-foot-lock.stl)<br>[SCAD](scad/tilting-foot.scad) |

### Servos and camera

| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | Part | Files |
|:-:|---|---|
| <img src="docs/images/parts/servo-stand.jpg" width="160" alt=""> | **Servo stand**<br>For a 9&nbsp;g servo (SG90, MG90), its shaft pointing up. 34 × 42 mm, 21 mm high, 6.3&nbsp;g | [3MF](3mf/servo-stand-and-gimbal.3mf)<br>[STL](stl/servo-stand.stl)<br>[SCAD](scad/servo-stand.scad) |
| <img src="docs/images/parts/servo-stand-standard.jpg" width="160" alt=""> | **Standard servo stand**<br>For the big ones (MG996R, DS3218, S3003), shaft pointing up. 42 × 59 mm, 31 mm high, 15.5&nbsp;g | [3MF](3mf/standard-servo-stand.3mf)<br>[STL](stl/servo-stand-standard.stl)<br>[SCAD](scad/servo-stand-standard.scad) |
| <img src="docs/images/parts/servo-clamp.jpg" width="160" alt=""> | **Servo clamps**, for a servo on its side<br>For wheels, legs and arms, in 9&nbsp;g and standard size. Wheels need a servo that turns all the way round, like the FS90R. 3.2 and 6.3&nbsp;g | 3MF: [9 g](3mf/lying-servos-9g.3mf), [standard](3mf/lying-servos-standard.3mf)<br>STL: [9 g](stl/servo-clamp-9g.stl), [standard](stl/servo-clamp-standard.stl)<br>[SCAD](scad/servo-clamp.scad) |
| <img src="docs/images/parts/gimbal.jpg" width="160" alt=""> | **Camera gimbal**<br>Turns and tilts a Raspberry Pi AI Camera with two 9&nbsp;g servos. Stands on the servo stand. 13.7&nbsp;g | [3MF](3mf/servo-stand-and-gimbal.3mf)<br>STL: [U](stl/gimbal-u.stl), [camera holder](stl/gimbal-camera-holder.stl), [short screw](stl/gimbal-short-screw.stl)<br>[SCAD](scad/gimbal) |

### Motors

| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | Part | Files |
|:-:|---|---|
| <img src="docs/images/parts/motor-clamp.jpg" width="160" alt=""> | **Motor clamps**, no metal screws<br>For micro (N20), 25 mm, 37 mm and yellow TT gearmotors. 2.6 to 10.9&nbsp;g | 3MF: [micro](3mf/motor-micro.3mf), [25 mm](3mf/motor-25mm.3mf), [37 mm](3mf/motor-37mm.3mf), [TT](3mf/motor-yellow-tt.3mf)<br>STL: [micro](stl/motor-clamp-micro.stl), [25 mm](stl/motor-clamp-25mm.stl), [37 mm](stl/motor-clamp-37mm.stl), [TT](stl/motor-clamp-yellow-tt.stl)<br>[SCAD](scad/motor-clamp.scad) |
| <img src="docs/images/parts/motor-bracket.jpg" width="160" alt=""> | **Motor brackets**, with the motor's own metal screws<br>Same motors, same holes, for people who trust metal more. 1.9 to 7.1&nbsp;g | 3MF: the same files<br>STL: [micro](stl/motor-bracket-micro.stl), [25 mm](stl/motor-bracket-25mm.stl), [37 mm](stl/motor-bracket-37mm.stl), [TT](stl/motor-bracket-yellow-tt.stl)<br>[SCAD](scad/motor-bracket.scad) |
| <img src="docs/images/parts/stepper-clamp.jpg" width="160" alt=""> | **Stepper clamps**, no metal screws<br>For the 28BYJ-48 and for NEMA 17 motors of any length. In PETG: steppers get hot even when they do nothing. 4.7 and 9.6&nbsp;g | 3MF: [28BYJ-48](3mf/stepper-28byj-48.3mf), [NEMA 17](3mf/stepper-nema17.3mf)<br>STL: [28BYJ-48](stl/stepper-clamp-28byj-48.stl), [NEMA 17](stl/stepper-clamp-nema17.stl)<br>[SCAD](scad/stepper-clamp.scad) |

### Wires and power

![A battery, two lever connectors, an Arduino Uno and a breadboard on plate L](docs/images/wires-and-power.jpg)

| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | Part | Files |
|:-:|---|---|
| <img src="docs/images/parts/wago-holder.jpg" width="160" alt=""> | **WAGO holder**, for lever connectors with 2, 3 or 5 wires (221-412, -413, -415)<br>One for plus, one for minus. The levers stay free, the connector stays put. 2.5 to 3.0&nbsp;g | 3MF: [2](3mf/wago-holders-2.3mf), [3](3mf/wago-holders-3.3mf), [5 wires](3mf/wago-holders-5.3mf)<br>STL: [2](stl/wago-holder-2.stl), [3](stl/wago-holder-3.stl), [5 wires](stl/wago-holder-5.stl)<br>[SCAD](scad/wago-holder.scad) |
| <img src="docs/images/parts/wire-hook.jpg" width="160" alt=""> | **Wire hook**<br>Holds about thirty jumper wires, and you don't have to unplug one to get it in. 25 × 9 mm, 1.3&nbsp;g | [3MF](3mf/wire-hooks-and-cable-clamps.3mf)<br>[STL](stl/wire-hook.stl)<br>[SCAD](scad/wire-hook.scad) |
| <img src="docs/images/parts/cable-clamp.jpg" width="160" alt=""> | **Cable clamp**<br>Takes the pull of a cable, so the plug doesn't have to. For cables of 3 to 6.5 mm. 25 × 9 mm, 0.8&nbsp;g | [3MF](3mf/wire-hooks-and-cable-clamps.3mf)<br>[STL](stl/cable-clamp.stl)<br>[SCAD](scad/cable-clamp.scad) |
| <img src="docs/images/parts/box-clamp.jpg" width="160" alt=""> | **Box clamp**<br>Two of them hold a battery holder for two 18650 cells (78 × 41 × 21.5 mm), and the cells still come out. For another box, type three numbers into the source. Not for bare LiPo cells. 4.0&nbsp;g each | [3MF](3mf/battery-2x18650.3mf)<br>[STL](stl/box-clamp-2x18650.stl)<br>[SCAD](scad/box-clamp.scad) |

## Print settings

The `3mf` files were made with PrusaSlicer for a 0.4 mm nozzle. For other printers and slicers:

| | Small parts | Plates |
|---|---|---|
| Material | PETG | PETG |
| Layers | 0.2 mm | 0.2 mm |
| Perimeters | 3 (gimbal: 4) | 2 |
| Infill | 100 %, rectilinear | 15 %, gyroid |
| Supports | none | none |

- Every STL file already lies the way it should print. Leave it like that, or the part breaks along its layers.
- Your slicer may offer supports for the screw's cross and the standoffs. Thank it and decline.
- The TT motor bracket stands on a small foot: give it a brim of 3 mm.
- Hinges and tilting feet come off the bed in one piece. Turn them firmly once and they move.

## Make your own part

The sources are [OpenSCAD](https://openscad.org) files, one for each part, with the sizes at the top. A new part fits if it is 6 mm high where the screw goes through, and if its holes are 8, 16, 24 … mm apart. That's all the maths. This is a complete one:

```openscad
include <lib/system.scad>

difference() {
  union() {
    cylinder(r = EYE_R, h = FOOT_H);              // the foot, round the screw
    translate([0, -5, 0]) cube([25, 10, 2]);      // your own shape
  }
  screw_hole();                                   // the hole that every part has
}
```

- [`scad/template.scad`](scad/template.scad) is a good file to start from.
- [`scad/tray.scad`](scad/tray.scad) makes a tray for another board from a list of numbers.
- [`scad/example.scad`](scad/example.scad) puts parts on a plate, to see if there is room for the screws.
- [`docs/design-rules.md`](docs/design-rules.md) has all the sizes and the reasons behind them.
- `python3 scad/export.py` writes the STL files.

## Contribute

New parts, fixes and photos of your builds are welcome, messy desks included. Holders for more boards are needed most: Arduino Nano, Raspberry Pi Pico, ESP32, D1 mini. [CONTRIBUTING.md](CONTRIBUTING.md) has the wish list and the few rules.

## Licence

[Creative Commons Attribution-NonCommercial-ShareAlike 4.0](LICENSE) for everything here. In plain words:

- **Yes:** print it, use it, change it, share your changes. Name **madequate** and link to this page, and share under the same licence.
- **No:** don't sell it. Not the files, not prints of them, not changed versions.

You'd like to sell prints? Ask me first, [on Printables](https://www.printables.com/@madequate). My other models live there too.
