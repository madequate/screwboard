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

In the pictures every type of part has its own colour: plates grey, screws yellow, standoffs purple, everything that holds a board orange, servo and camera parts white, motor holders blue. Yours can be whatever is on the spool.

| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | Part | Files |
|:-:|---|---|
| <img src="docs/images/parts/plate.jpg" width="160" alt=""> | **Plates S, M, L**<br>6 mm thick. The long side of one is as long as the short side of the next.<br>88 × 56, 136 × 88, 216 × 136 mm. 17, 42, 102 g | 3MF: [S](3mf/plate-S.3mf), [M](3mf/plate-M.3mf), [L](3mf/plate-L.3mf)<br>[STL](stl/plate-S.stl) (only S, the others are too big)<br>[SCAD](scad/plate.scad) |
| <img src="docs/images/parts/screw.jpg" width="160" alt=""> | **Screw**<br>Holds everything. Only the gimbal insists on two short ones of its own. Head 9 mm wide, 7 mm tall. 0.8 g | [3MF](3mf/screws-and-standoffs.3mf)<br>[STL](stl/screw.stl)<br>[SCAD](scad/screw.scad) |
| <img src="docs/images/parts/standoff.jpg" width="160" alt=""> | **Standoff**<br>From below it's a foot, from above a pillar for the next plate. 20 mm high, two on each other give 40. 2.5 g | [3MF](3mf/screws-and-standoffs.3mf)<br>[STL](stl/standoff.stl)<br>[SCAD](scad/standoff.scad) |
| <img src="docs/images/parts/standoff-long.jpg" width="160" alt=""> | **Long standoff**<br>Goes through a plate into the standoff below. For the third level and up, until it counts as furniture. 2.6 g | [3MF](3mf/screws-and-standoffs.3mf)<br>[STL](stl/standoff-long.stl)<br>[SCAD](scad/standoff.scad) |
| <img src="docs/images/parts/corner.jpg" width="160" alt=""> | **Corner piece**<br>Holds one corner of nearly any board. 14 × 13 mm, 0.6 g | [3MF](3mf/starter-set.3mf)<br>[STL](stl/corner.stl)<br>[SCAD](scad/corner.scad) |
| <img src="docs/images/parts/wedge.jpg" width="160" alt=""> | **Wedge**<br>Push it along the board's edge: it comes up to 8 mm closer, presses, and stays. So it fits every width. 30 × 17 mm, 1.9 g | [3MF](3mf/starter-set.3mf)<br>[STL](stl/wedge.stl)<br>[SCAD](scad/wedge.scad) |
| <img src="docs/images/parts/tray-pi-3-4-5.jpg" width="160" alt=""> | **Trays** for Raspberry Pi 3, 4 and 5, Raspberry Pi Zero, Arduino Uno and Mega<br>For the board you use all the time. Two screws hold the tray and the board, no counting holes. 3.2 to 5.2 g | 3MF: [Pi 3, 4, 5](3mf/raspberry-pi-tray.3mf), [Pi Zero](3mf/raspberry-pi-zero-tray.3mf), [Uno](3mf/arduino-uno-tray.3mf), [Mega](3mf/arduino-mega-tray.3mf)<br>STL: [Pi 3, 4, 5](stl/tray-pi-3-4-5.stl), [Pi Zero](stl/tray-pi-zero.stl), [Uno](stl/tray-arduino-uno.stl), [Mega](stl/tray-arduino-mega.stl)<br>[SCAD](scad/tray.scad) |
| <img src="docs/images/parts/bar.jpg" width="160" alt=""> | **Bar**<br>A fixed edge with a groove all round, for a board on each side. Two of them also join two plates. 29 × 13 mm, 1.6 g | [3MF](3mf/bars.3mf)<br>[STL](stl/bar.stl)<br>[SCAD](scad/bar.scad) |
| <img src="docs/images/parts/sticky-foot.jpg" width="160" alt=""> | **Sticky foot**<br>The sticky pad below a breadboard works exactly once. Stick it to two of these, and two screws take the breadboard off as often as you like. With double-sided tape also for other flat things. 44 × 23 mm, 1.7 g | [3MF](3mf/breadboard-feet.3mf)<br>[STL](stl/sticky-foot.stl)<br>[SCAD](scad/sticky-foot.scad) |
| <img src="docs/images/parts/servo-stand.jpg" width="160" alt=""> | **Servo stand**<br>For a 9 g servo (SG90, MG90), its shaft pointing up. 34 × 42 mm, 21 mm high, 6.3 g | [3MF](3mf/servo-stand-and-gimbal.3mf)<br>[STL](stl/servo-stand.stl)<br>[SCAD](scad/servo-stand.scad) |
| <img src="docs/images/parts/gimbal.jpg" width="160" alt=""> | **Camera gimbal**<br>Turns and tilts a Raspberry Pi AI Camera with two 9 g servos. Stands on the servo stand. 13.7 g | [3MF](3mf/servo-stand-and-gimbal.3mf)<br>STL: [U](stl/gimbal-u.stl), [camera holder](stl/gimbal-camera-holder.stl), [short screw](stl/gimbal-short-screw.stl)<br>[SCAD](scad/gimbal) |
| <img src="docs/images/parts/motor-clamp.jpg" width="160" alt=""> | **Motor clamps**, no metal screws<br>For micro (N20), 25 mm, 37 mm and yellow TT gearmotors. 2.6 to 10.9 g | 3MF: [micro](3mf/motor-micro.3mf), [25 mm](3mf/motor-25mm.3mf), [37 mm](3mf/motor-37mm.3mf), [TT](3mf/motor-yellow-tt.3mf)<br>STL: [micro](stl/motor-clamp-micro.stl), [25 mm](stl/motor-clamp-25mm.stl), [37 mm](stl/motor-clamp-37mm.stl), [TT](stl/motor-clamp-yellow-tt.stl)<br>[SCAD](scad/motor-clamp.scad) |
| <img src="docs/images/parts/motor-bracket.jpg" width="160" alt=""> | **Motor brackets**, with the motor's own metal screws<br>Same motors, same holes, for people who trust metal more. 1.9 to 7.1 g | 3MF: the same files<br>STL: [micro](stl/motor-bracket-micro.stl), [25 mm](stl/motor-bracket-25mm.stl), [37 mm](stl/motor-bracket-37mm.stl), [TT](stl/motor-bracket-yellow-tt.stl)<br>[SCAD](scad/motor-bracket.scad) |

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
