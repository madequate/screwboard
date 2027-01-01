<h1 align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/logo-dark.png">
    <img src="docs/images/logo.png" alt="Screwboard.org" width="547">
  </picture>
</h1>

<p align="center"><b>Breadboard for the wires. Screwboard for everything else.</b></p>

<p align="center"><a href="https://screwboard.org/"><b>Look up your board and spin the parts around in 3D</b></a></p>

> [!IMPORTANT]
> **Version 0.9.1.** There's a full plate on my desk, and most of it works very well. Not every device has been tested, because I don't own all of them (yet). If yours doesn't fit, [tell me](https://github.com/madequate/screwboard/issues). The pictures are renders, my desk isn't that tidy. What's new is in the [change log](CHANGELOG.md).

All I wanted was a small camera gimbal with a Raspberry Pi. But everything slid off everything, there were cables everywhere, and at some point it looked easier to invent a plate than to keep holding the Pi down with my elbow.

This is the plate. It's 3D-printed, it has a thread in every hole, and it's for Arduino, Raspberry Pi and ESP32 projects, or for whatever else keeps falling off your desk. You screw it all down and it stays there, even when somebody needs the table for dinner. The screws are printed too. If one rolls under the fridge, let it live there and print another.

(The gimbal is in here as well, further down. It had to wait.)

![Loose printed parts on a white floor, and behind them row after row of small builds on grey plates, up to the horizon](docs/images/overview.jpg)

- There's one screw for nearly everything. It has a short cousin for places where its head is in the way, and a fussy one for when a millimetre matters. You can stop digging for the M2.5 ones. Two fingers turn it in, and a Phillips screwdriver (PH2) does the last bit.
- The holes are 8 mm apart and all have the same thread, in the plates, in the parts and in the standoffs. If something doesn't line up, count again. If it still doesn't, it's my fault. (There's a [second kind of plate](#two-kinds-of-plates) for laser beds and other things with a hole every 25 mm.)
- Boards are held by their edges or by their own holes, so you can still get at the sockets and pins. A board you can't plug anything into is a coaster.
- Both sides work, so motors and cables can go below. If the top is full, add a floor.
- Not everything here needs a plug. There are [cogs, and a few things to play with](docs/cogs-and-games.md), and those even work during a power cut.

## Start here

1. Print [`starter-set.3mf`](3mf/starter-set.3mf): plate S, four standoffs as feet, a corner piece, two wedges and eight screws. It's 37 g of PETG, so if I'm wrong about all this, you find out cheaply. (The [fit test](3mf/fit-test.3mf) is 9 g with its two screws, if you'd rather begin by doubting your printer.) For a laser bed, or anything else with a hole every 25 mm, take [`starter-set-8.33.3mf`](3mf/starter-set-8.33.3mf) instead.
2. Screw the feet into the plate from below.
3. Put your board on the plate like the ESP32 below: the corner piece at one corner, a wedge on each of the two sides it doesn't touch.

[**Using it**](docs/using-it.md) shows every step, and which holes to use for common boards. Read it now, or in ten minutes, when the wedge is on backwards.

Plate S takes boards up to 65 × 33 mm, plate M up to 113 × 65 mm. An Arduino Uno needs plate M.

The ESP32 in the picture has its pins on top. Most ESP32 boards and Arduino Nanos come with long pins below, and they can't lie down with those. ESP32 boards and the Raspberry Pi Pico stand in [a tray of their own](docs/using-it.md#boards-with-pins-below). The Nano still has to sit in a [breadboard](docs/using-it.md#breadboards). I know.

![An ESP32 board held by a corner piece and two wedges](docs/images/esp32.jpg)

## Two kinds of plates

There are plates with a hole every 8 mm and plates with a hole every 8.33 mm. They look the same, so the spacing is written on the edge. Two plates only fit on each other if they're the same kind. For everything else:

| | 8 mm plate | 8.33 mm plate |
|---|---|---|
| Parts from version 0.2 or newer | yes | yes |
| Parts from version 0.1 | yes | only those with one screw |
| [Cogs](docs/cogs-and-games.md), everything else with teeth, and the table of the [small scissor lift](docs/cogs-and-games.md#scissor-lift-to-go) | the ones that say 8 | the ones that say 8.33 |

If you don't know which one you need, it's 8 mm. The other kind is for people who own something with a hole every 25 mm, like the bed of a laser engraver, because there every third hole meets one. Tell the [catalogue page](https://screwboard.org/) once which kind you have, and it only shows you what fits.

![One row of each kind of plate beside a laser bed. With 8 mm every third hole is one more millimetre off, with 8.33 mm every third hole fits](docs/images/two-kinds.svg)

| | 8 mm | 8.33 mm |
|---|---|---|
| Three holes further is | 24 mm | exactly 25 mm |
| Plate S | 88 × 56 mm, 10 × 6 holes, 17&nbsp;g | 91 × 66 mm, 10 × 7 holes, 21&nbsp;g |
| Plate M | 136 × 88 mm, 16 × 10 holes, 42&nbsp;g | 141 × 91 mm, 16 × 10 holes, 45&nbsp;g |
| Plate L | 216 × 136 mm, 26 × 16 holes, 102&nbsp;g | 216 × 141 mm, 25 × 16 holes, 106&nbsp;g |
| Round plate | 144 mm across, 180 holes, 54&nbsp;g | 146 mm across, 172 holes, 55&nbsp;g |
| Print files | [S](3mf/plate-S.3mf), [M](3mf/plate-M.3mf), [L](3mf/plate-L.3mf), [round](3mf/round-plate.3mf), [starter set](3mf/starter-set.3mf) | [S](3mf/plate-S-8.33.3mf), [M](3mf/plate-M-8.33.3mf), [L](3mf/plate-L-8.33.3mf), [round](3mf/round-plate-8.33.3mf), [starter set](3mf/starter-set-8.33.3mf) |

### Other systems with the same holes

You may already own something with its holes in the right places, under one name or another.

| On the 8 mm plates | Also called | It has a hole every | So it meets |
|---|---|---|---|
| LEGO Technic | its beams are liftarms, and 8 mm is a stud, a module or 1 M | 8 mm | every hole |
| Bitbeam | – | 8 mm | every hole |
| goBILDA | goBILDA pattern (NASA's Open Source Rover is built from it) | 8 mm, for M4 | every hole |
| REV DUO | REV 15 mm system | 8 mm, for M3 | every hole |
| Makeblock | – | 8 or 16 mm, for M4 | every hole, or every second |
| TETRIX | TETRIX MAX | 16 mm | every second hole |
| The rows of holes inside your cupboard | System 32, 32 mm system, European system | 32 mm, 5 mm wide | every fourth hole |
| IKEA SKÅDIS | – | 40 mm | every fifth hole |

| On the 8.33 mm plates | Also called | It has a hole every | So it meets |
|---|---|---|---|
| Bed of a laser engraver (galvo, fiber, UV) | fixture plate, grid plate | 25 mm, sometimes 50, for M6 | every third hole, or every sixth |
| Optical table | optical breadboard, optical bench | 25 mm, for M6 | every third hole |
| Back of a monitor | VESA mount, FDMI, MIS-D | 75 or 100 mm, for M4 | every ninth hole (plates M and L), or every twelfth (plate L) |
| Multiboard | MultiBuild, its new name (25 mm is 1 MU) | 25 mm, with its own thread | every third hole |
| Pegboard with metric holes | Peg-Board, perforated hardboard | 25 mm | every third hole |
| STEMFIE | 12.5 mm is 1 BU | 12.5 mm | every third of ours is every second of theirs |

The printed screws only hold in their own thread, so for all of these you need metal ones. Up to M4 they fit through the holes in the plate. M6 doesn't, so for a laser bed or an optical table there are two [pins](docs/using-it.md#on-a-laser-bed) that keep the plate in its place. **If you have a laser, keep the beam off the plate. It's plastic, so it melts and can burn.**

Holes in inches never line up: American pegboard, inch optical tables, Meccano (also called Erector). Gridfinity and openGrid have their own ideas too. All these names belong to other people, who have nothing to do with this and probably don't know it exists.

## Parts

`3mf` has the print files, with the right settings and the screws already in them. `stl` has the single parts, and `scad` is for when you know better than me.

The colours in the pictures are a system: plates grey, screws yellow, standoffs, hinges and feet purple, everything that holds a board or a screen orange, servo and camera parts white, motor holders blue, wires and power green, cogs and ropes red, toys pink. Yours will be whatever is left on the spool.

### Base

| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | Part | Files |
|:-:|---|---|
| <img src="docs/images/parts/plate.jpg" width="160" alt=""> | **Plates S, M, L**<br>Like T-shirts, except that these fit each other: the long side of one is as long as the short side of the next. 6 mm thick, with a hole every 8 mm or [every 8.33 mm](#two-kinds-of-plates).<br>88 × 56, 136 × 88, 216 × 136 mm. 17, 42, 102&nbsp;g | 3MF: [S](3mf/plate-S.3mf), [M](3mf/plate-M.3mf), [L](3mf/plate-L.3mf)<br>3MF, 8.33 mm: [S](3mf/plate-S-8.33.3mf), [M](3mf/plate-M-8.33.3mf), [L](3mf/plate-L-8.33.3mf)<br>STL: [S](stl/plate-S.stl), [S 8.33 mm](stl/plate-S-8.33.stl) (the others are too big)<br>[SCAD](scad/plate.scad) |
| <img src="docs/images/parts/round-plate.jpg" width="160" alt=""> | **Round plate**<br>For robots that turn on the spot. It has two slots for 32 mm wheels, and no corners to get stuck on a chair leg. 144 mm across, 180 holes, 54&nbsp;g | 3MF: [8 mm](3mf/round-plate.3mf), [8.33 mm](3mf/round-plate-8.33.3mf)<br>(too big as STL)<br>[SCAD](scad/round-plate.scad) |
| <img src="docs/images/parts/your-plate.jpg" width="160" alt=""> | **Your own plate**<br>S, M and L don't fit everybody. Choose a shape (rectangle, L, U, frame or round) and a size, put a few words on the front edge if you like, and your browser draws the plate with all its threads. It knows how big your printer is, as long as you tell it. | [Make one](https://screwboard.org/#your-plate) |
| <img src="docs/images/parts/fit-test.jpg" width="160" alt=""> | **Fit test**<br>Eight grams that can save you a whole plate. It has holes in three widths, and two dots mark the ones that every part here has. If a screw goes through those with your fingers, your printer is ready. The studs on the other half are for toy bricks, in three sizes. 7.8&nbsp;g | [3MF](3mf/fit-test.3mf), with two screws<br>[STL](stl/fit-test.stl)<br>[SCAD](scad/fit-test.scad) |
| <img src="docs/images/parts/screw.jpg" width="160" alt=""> | **Screw**<br>Holds nearly everything. Head 9 mm wide, 7 mm tall, 0.8&nbsp;g. Print a few extra, you know what happens to screws. | [3MF](3mf/screws-and-standoffs.3mf)<br>[STL](stl/screw.stl)<br>[SCAD](scad/screw.scad) |
| <img src="docs/images/parts/short-screw.jpg" width="160" alt=""> | **Short screw**<br>For places where the tall one bumps its head: beside a servo, below its horn, in the vise. The thread is the same, the head is 11 mm wide and flat. 0.5&nbsp;g | [3MF](3mf/short-screws.3mf)<br>[STL](stl/short-screw.stl)<br>[SCAD](scad/short-screw.scad) |
| <img src="docs/images/parts/full-thread-screw.jpg" width="160" alt=""> | **Full-thread screw**<br>The normal screw has a thin neck, so in a plain hole there's nearly 1 mm of air around it. This one has thread all the way up and fills the hole. The [fence](docs/using-it.md#fence) wants two of them, and bars and motor holders like them too. Parts with a thread of their own need the normal one. 0.8&nbsp;g | [3MF](3mf/full-thread-screws.3mf)<br>[STL](stl/full-thread-screw.stl)<br>[SCAD](scad/full-thread-screw.scad) |
| <img src="docs/images/parts/paper-screw.jpg" width="160" alt=""> | **Paper screw**<br>A drawing pin with a career. It ends inside the plate, so nothing sticks out on the other side, and it holds paper and cardboard. Make a hole with a pencil, two turns, done. 0.4&nbsp;g | [3MF](3mf/paper-screws.3mf)<br>[STL](stl/paper-screw.stl)<br>[SCAD](scad/short-screw.scad) |
| <img src="docs/images/parts/key.jpg" width="160" alt=""> | **Key**<br>For everyone who can't find the screwdriver, or is still too small for it. One end takes the head of a screw, the other a standoff. 25 mm across, 5.0&nbsp;g | [3MF](3mf/key.3mf)<br>[STL](stl/key.stl)<br>[SCAD](scad/key.scad) |
| <img src="docs/images/parts/standoff.jpg" width="160" alt=""> | **Standoff**<br>Screw it in from below and it's a foot, from above and it's a pillar for the next plate. Step on one barefoot and you'll remember it. 12, 15, 20, 25, 30, 40 or 50 mm high, 1.4 to 6.5&nbsp;g | 3MF, with long ones: [12](3mf/standoffs-12mm.3mf), [15](3mf/standoffs-15mm.3mf), [20](3mf/standoffs-20mm.3mf), [25](3mf/standoffs-25mm.3mf), [30](3mf/standoffs-30mm.3mf), [40](3mf/standoffs-40mm.3mf), [50](3mf/standoffs-50mm.3mf)<br>STL: [12](stl/standoff-12mm.stl), [15](stl/standoff-15mm.stl), [20](stl/standoff-20mm.stl), [25](stl/standoff-25mm.stl), [30](stl/standoff-30mm.stl), [40](stl/standoff-40mm.stl), [50](stl/standoff-50mm.stl)<br>[SCAD](scad/standoff.scad) |
| <img src="docs/images/parts/standoff-long.jpg" width="160" alt=""> | **Long standoff**<br>Goes through a plate into the standoff below, for the third level and up. I won't tell you when to stop, but at some point it's furniture. The same heights, 1.6 to 6.6&nbsp;g | 3MF: the same files<br>STL: [12](stl/standoff-long-12mm.stl), [15](stl/standoff-long-15mm.stl), [20](stl/standoff-long-20mm.stl), [25](stl/standoff-long-25mm.stl), [30](stl/standoff-long-30mm.stl), [40](stl/standoff-long-40mm.stl), [50](stl/standoff-long-50mm.stl)<br>[SCAD](scad/standoff.scad) |
| <img src="docs/images/parts/soft-foot.jpg" width="160" alt=""> | **Soft foot**, in TPU<br>Quiet shoes for loud projects. It goes into the open end of a standoff or straight into the plate from below, and then nothing slides across the desk. 14 mm across, 0.7&nbsp;g | [3MF](3mf/soft-feet.3mf)<br>[STL](stl/soft-foot.stl)<br>[SCAD](scad/soft-foot.scad) |
| <img src="docs/images/parts/marble-foot.jpg" width="160" alt=""> | **Marble foot**<br>A third wheel, and for once that's a compliment. A robot with two wheels leans on a glass marble of 16 mm, so it can turn on the spot. The plate is its lid, or it gets one of its own and hangs lower. 2.9&nbsp;g, the lid 1.2&nbsp;g | [3MF](3mf/marble-foot.3mf)<br>STL: [foot](stl/marble-foot.stl), [lid](stl/marble-foot-lid.stl)<br>[SCAD](scad/marble-foot.scad) |
| <img src="docs/images/parts/hinge.jpg" width="160" alt=""> | **Hinge**, for 20, 40 or 60 mm between two plates<br>Two of them replace the standoffs at the back, and the upper plate opens like the hood of a car. It stays up by itself while you look inside and pretend to know what's wrong. 3.7, 5.3, 7.0&nbsp;g | 3MF: [20 mm](3mf/hinges-20mm.3mf), [40 mm](3mf/hinges-40mm.3mf), [60 mm](3mf/hinges-60mm.3mf)<br>STL: [20 mm](stl/hinge-20mm.stl), [40 mm](stl/hinge-40mm.stl), [60 mm](stl/hinge-60mm.stl)<br>[SCAD](scad/hinge.scad) |
| <img src="docs/images/parts/angle-piece.jpg" width="160" alt=""> | **Angle piece**<br>Two of them hold a plate upright on another one, for a front panel or a wall of sensors. One alone just spins. 11 × 21 mm, 23 mm high, 3.0&nbsp;g | [3MF](3mf/angle-pieces.3mf)<br>[STL](stl/angle-piece.stl)<br>[SCAD](scad/angle-piece.scad) |
| <img src="docs/images/parts/leg.jpg" width="160" alt=""> | **Leg**<br>Two of them and one screw each, and plate M or L stands up, leaning back like a painting on an easel. [Everything with cogs](docs/cogs-and-games.md) belongs up there. 118 mm long, 14&nbsp;g | [3MF](3mf/legs.3mf), two with screws<br>[STL](stl/leg.stl)<br>[SCAD](scad/leg.scad) |
| <img src="docs/images/parts/bed-pin.jpg" width="160" alt=""> | **Bed pins**<br>For the bed of a laser engraver or an optical table, with an M6 hole every 25 mm. One round and one flat pin go through the plate into two of these holes, and it comes back to the same place every time, which is more than I can say about my scissors. [How it works, and what the beam must not touch](docs/using-it.md#on-a-laser-bed). 0.7&nbsp;g | [3MF](3mf/bed-pins.3mf), two of each<br>STL: [round](stl/bed-pin.stl), [flat](stl/bed-pin-flat.stl)<br>[SCAD](scad/bed-pin.scad) |

### Boards

| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | Part | Files |
|:-:|---|---|
| <img src="docs/images/parts/corner.jpg" width="160" alt=""> | **Corner piece**<br>Holds one corner of nearly any board. The other three are the wedges' problem. 14 × 13 mm, 0.6&nbsp;g | [3MF](3mf/starter-set.3mf)<br>[STL](stl/corner.stl)<br>[SCAD](scad/corner.scad) |
| <img src="docs/images/parts/wedge.jpg" width="160" alt=""> | **Wedge**<br>Push it along the edge of the board and it comes up to 8.5 mm closer, presses, and stays there once its screw is tight. So it fits every width. 31 × 19 mm, 1.9&nbsp;g | [3MF](3mf/starter-set.3mf)<br>[STL](stl/wedge.stl)<br>[SCAD](scad/wedge.scad) |
| <img src="docs/images/parts/side-screw.jpg" width="160" alt=""> | **Side screw**<br>The smallest vise on your desk. Turn the screw that lies flat and the jaw pushes the board, 1.5 mm for every turn. Turn it back and the jaw comes along. It needs 15 mm of free edge, a wedge wants 26. 34 × 27 mm, 2.8&nbsp;g | [3MF](3mf/side-screws.3mf)<br>STL: [base](stl/side-screw-base.stl), [jaw](stl/side-screw-jaw.stl), [long screw](stl/side-screw-long-screw.stl)<br>[SCAD](scad/side-screw.scad) |
| <img src="docs/images/parts/vise.jpg" width="160" alt=""> | **Vise**<br>For everything you'd need a third hand for. The screw lies flat and moves one jaw, the other jaw goes into any row of holes. Boards go into the groove, round things into the notch, and the jaws are only 10 mm high. It opens to 44, 92 or 172 mm on plate S, M or L. 21&nbsp;g with its screws | [3MF](3mf/vise.3mf)<br>STL: [base](stl/vise-base.stl), [moving jaw](stl/vise-jaw.stl), [fixed jaw](stl/vise-fixed-jaw.stl), [long screw](stl/vise-screw.stl)<br>[SCAD](scad/vise.scad) |
| <img src="docs/images/parts/vise-to-go.jpg" width="160" alt=""> | **Vise to go**<br>The other vise lives at the edge. This one stands anywhere, and when you undo its two screws it leaves in one piece, with your work still in it. It opens to 30 mm, 3 mm for every turn. 48 × 63 mm, 18 mm high, 28&nbsp;g with its screws | [3MF](3mf/vise-to-go.3mf)<br>STL: [body](stl/vise-to-go-body.stl), [jaw](stl/vise-to-go-jaw.stl), [thick screw](stl/vise-to-go-screw.stl)<br>[SCAD](scad/vise-to-go.scad) |
| <img src="docs/images/parts/fence.jpg" width="160" alt=""> | **Fence**<br>That's what carpenters call a straight edge you push things against. No cows involved. It moves in steps of 1 mm, although the plate only has a hole every 8, and two of them make a corner, so every piece lies where the last one was. 100, 150, 200 or 250 mm long, 13 to 28&nbsp;g | 3MF, with screws: [100](3mf/fence-100mm.3mf), [150](3mf/fence-150mm.3mf), [200](3mf/fence-200mm.3mf), [250](3mf/fence-250mm.3mf)<br>STL: [100](stl/fence-100mm.stl), [150](stl/fence-150mm.stl), [200](stl/fence-200mm.stl), [250](stl/fence-250mm.stl)<br>[SCAD](scad/fence.scad) |
| <img src="docs/images/parts/rest.jpg" width="160" alt=""> | **Rest**, with a nut<br>An L on the head of a screw. It holds up one edge of something slanted until the thing lies level, and the nut keeps it there. One turn is 1.5 mm. 1.3&nbsp;g, the nut 0.6&nbsp;g | [3MF](3mf/rests.3mf), four with nuts and screws<br>STL: [rest](stl/rest.stl), [nut](stl/nut.stl)<br>[SCAD](scad/rest.scad) |
| <img src="docs/images/parts/tray-pi-3-4-5.jpg" width="160" alt=""> | **Trays** for Raspberry Pi 3, 4 and 5, Raspberry Pi Zero, Arduino Uno and Mega<br>For the board you use all the time. Two screws hold the tray and the board, and nobody has to count holes. 3.3 to 5.4&nbsp;g | 3MF: [Pi 3, 4, 5](3mf/raspberry-pi-tray.3mf), [Pi Zero](3mf/raspberry-pi-zero-tray.3mf), [Uno](3mf/arduino-uno-tray.3mf), [Mega](3mf/arduino-mega-tray.3mf)<br>STL: [Pi 3, 4, 5](stl/tray-pi-3-4-5.stl), [Pi Zero](stl/tray-pi-zero.stl), [Uno](stl/tray-arduino-uno.stl), [Mega](stl/tray-arduino-mega.stl)<br>[SCAD](scad/tray.scad) |
| <img src="docs/images/parts/tray-esp32.jpg" width="160" alt=""> | **Trays for boards with pins below**: ESP32 with 30 or 38 pins<br>The pins were already soldered, weren't they? The tray stands on two [tilting feet](#sensors-and-screens), and behind it every pin has room for a plug. [Count yours first](docs/using-it.md#boards-with-pins-below). 2.4 and 3.4&nbsp;g | 3MF: [30 pins](3mf/esp32-30-pins-tray.3mf), [38 pins](3mf/esp32-38-pins-tray.3mf)<br>STL: [30 pins](stl/tray-esp32-30-pins.stl), [38 pins](stl/tray-esp32-38-pins.stl)<br>SCAD: [30 pins](scad/small-tray.scad), [38 pins](scad/pin-tray.scad) |
| <img src="docs/images/parts/tray-pi-pico.jpg" width="160" alt=""> | **Tray for the Raspberry Pi Pico**, with pins below<br>It has forty legs and can't stand. This helps, together with two tilting feet. For the Pico, Pico W and Pico 2. 2.9&nbsp;g | [3MF](3mf/pi-pico-tray.3mf)<br>[STL](stl/tray-pi-pico.stl)<br>[SCAD](scad/pin-tray.scad) |
| <img src="docs/images/parts/tray-l298n.jpg" width="160" alt=""> | **Tray for the L298N motor driver**<br>The red board with the black heat sink, 43 × 43 mm. It does the heavy lifting between an Arduino and two motors, and now it can't slide against the battery while it's at it. 3.0&nbsp;g | [3MF](3mf/l298n-tray.3mf)<br>[STL](stl/tray-l298n.stl)<br>[SCAD](scad/tray.scad) |
| <img src="docs/images/parts/bar.jpg" width="160" alt=""> | **Bar**<br>A fixed edge with a groove all round, for a board on each side. The wedges still do the pressing. Two short bars also join two plates. 30, 46, 63, 80 or 96 mm long, 1.7 to 6.3&nbsp;g | 3MF: [30](3mf/bars-30mm.3mf), [46](3mf/bars-46mm.3mf), [63](3mf/bars-63mm.3mf), [80](3mf/bars-80mm.3mf), [96](3mf/bars-96mm.3mf)<br>STL: [30](stl/bar-30mm.stl), [46](stl/bar-46mm.stl), [63](stl/bar-63mm.stl), [80](stl/bar-80mm.stl), [96](stl/bar-96mm.stl)<br>[SCAD](scad/bar.scad) |
| <img src="docs/images/parts/sticky-foot.jpg" width="160" alt=""> | **Sticky foot**<br>The sticky pad below a breadboard works exactly once, and you were about to waste it on the desk. Stick it to two of these, and from then on two screws take the breadboard off as often as you like. With double-sided tape they also hold other flat things. 44 × 23 mm, 1.7&nbsp;g | [3MF](3mf/breadboard-feet.3mf)<br>[STL](stl/sticky-foot.stl)<br>[SCAD](scad/sticky-foot.scad) |

### Sensors and screens

![Two screens on tilting feet, two sensors flat on the plate](docs/images/small-screens.jpg)

| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | Part | Files |
|:-:|---|---|
| <img src="docs/images/parts/small-tray.jpg" width="160" alt=""> | **Small trays** for Qwiic boards (25 × 25 mm), STEMMA QT boards (25 × 18 mm), the HC-SR04, OLEDs of 0.96 and 1.3 inch, and the LCD 1602<br>Two screws hold the tray and the board. If yours isn't on the list, type three numbers into the source, and now it is. 2.0 to 4.6&nbsp;g | 3MF: [Qwiic](3mf/qwiic-25x25-tray.3mf), [STEMMA QT](3mf/stemma-qt-25x18-tray.3mf), [HC-SR04](3mf/hc-sr04-tray.3mf), [OLED 0.96](3mf/oled-0.96-tray.3mf), [OLED 1.3](3mf/oled-1.3-tray.3mf), [LCD 1602](3mf/lcd-1602-tray.3mf)<br>STL: [Qwiic](stl/tray-qwiic-25x25.stl), [STEMMA QT](stl/tray-stemma-qt-25x18.stl), [HC-SR04](stl/tray-hc-sr04.stl), [OLED 0.96](stl/tray-oled-0.96.stl), [OLED 1.3](stl/tray-oled-1.3.stl), [LCD 1602](stl/tray-lcd-1602.stl)<br>[SCAD](scad/small-tray.scad) |
| <img src="docs/images/parts/tilting-foot.jpg" width="160" alt=""> | **Tilting foot**, plain or with a lock<br>Two of them carry a small tray. Push the screen and it clicks to 45, 60, 75 or 90 degrees. One more screw locks it, for homes with little brothers. 4.0 and 4.5&nbsp;g | 3MF: [two with lock](3mf/tilting-feet.3mf)<br>STL: [plain](stl/tilting-foot.stl), [with lock](stl/tilting-foot-lock.stl)<br>[SCAD](scad/tilting-foot.scad) |

### Servos and camera

| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | Part | Files |
|:-:|---|---|
| <img src="docs/images/parts/servo-stand.jpg" width="160" alt=""> | **Servo stand**<br>Holds a 9&nbsp;g servo (SG90, MG90S and their cousins) by its ears, the two tabs with the holes. It sounds worse than it is. Shaft pointing up. 35 × 49 mm, 23 mm high, 7.6&nbsp;g | [3MF](3mf/servo-stand.3mf)<br>[STL](stl/servo-stand.stl)<br>[SCAD](scad/servo-stand.scad) |
| <img src="docs/images/parts/servo-stand-standard.jpg" width="160" alt=""> | **Standard servo stand**<br>The same for the big ones (MG996R, DS3218, S3003), shaft pointing up. 43 × 59 mm, 31 mm high, 15.6&nbsp;g | [3MF](3mf/standard-servo-stand.3mf)<br>[STL](stl/servo-stand-standard.stl)<br>[SCAD](scad/servo-stand-standard.scad) |
| <img src="docs/images/parts/servo-clamp.jpg" width="160" alt=""> | **Servo clamps**, for a servo on its side<br>For wheels, legs and arms, in 9&nbsp;g and standard size. Wheels need a servo that turns all the way round, like the FS90R. A normal one does half a turn and considers the job done. 3.3 and 6.5&nbsp;g | 3MF: [9 g](3mf/lying-servos-9g.3mf), [standard](3mf/lying-servos-standard.3mf)<br>STL: [9 g](stl/servo-clamp-9g.stl), [standard](stl/servo-clamp-standard.stl)<br>[SCAD](scad/servo-clamp.scad) |
| <img src="docs/images/parts/gimbal.jpg" width="160" alt=""> | **Camera gimbal**<br>Turns and tilts a Raspberry Pi AI Camera with two 9&nbsp;g servos, and stands on the servo stand. It sits on the bare shafts of the servos or on [the horns from their bags](docs/using-it.md#shaft-or-horn), and so do the next two. 13 or 16&nbsp;g | 3MF, with the stand: [shaft](3mf/servo-stand-and-gimbal.3mf), [horn](3mf/servo-stand-and-gimbal-horn.3mf)<br>STL: [U, shaft](stl/gimbal-u.stl), [U, horn](stl/gimbal-u-horn.stl), [camera holder](stl/gimbal-camera-holder.stl)<br>[SCAD](scad/gimbal) |
| <img src="docs/images/parts/sensor-arm.jpg" width="160" alt=""> | **Sensor arm**<br>A small upright plate on a servo. Put the distance sensor on it, and your robot can look left and right before it crosses the living room. 50 × 19 mm, 26 mm high, 5.4 or 6.8&nbsp;g | 3MF: [shaft](3mf/sensor-arm.3mf), [horn](3mf/sensor-arm-horn.3mf)<br>STL: [shaft](stl/sensor-arm.stl), [horn](stl/sensor-arm-horn.stl)<br>[SCAD](scad/sensor-arm.scad) |
| <img src="docs/images/parts/turntable.jpg" width="160" alt=""> | **Turntable**<br>A tiny stage with a servo below it. Whatever has screws can ride on it, and with the longest bar it's a barrier for toy cars. 46 mm across, 16 holes, 7&nbsp;g | 3MF: [shaft](3mf/turntable.3mf), [horn](3mf/turntable-horn.3mf)<br>STL: [shaft](stl/turntable.stl), [horn](stl/turntable-horn.stl)<br>[SCAD](scad/turntable.scad) |
| <img src="docs/images/parts/servo-wheel.jpg" width="160" alt=""> | **Servo wheel**<br>For 9&nbsp;g servos that turn round and round, like the FS90R. A normal one goes forward half a turn and then thinks better of it. Two rubber bands are the tyre. 55 mm across, 9.0&nbsp;g | [3MF](3mf/servo-wheels.3mf), two of them<br>[STL](stl/servo-wheel.stl)<br>[SCAD](scad/servo-wheel.scad) |
| <img src="docs/images/parts/claw.jpg" width="160" alt=""> | **Claw**<br>One 9&nbsp;g servo turns the first finger, and the teeth at its root take the second one along. It opens to 92 mm at the tips and holds a table tennis ball. 29&nbsp;g | [3MF](3mf/claw.3mf), with axle and screws<br>STL: [stand](stl/claw-stand.stl), [first finger](stl/claw-driven-finger.stl), [second finger](stl/claw-second-finger.stl)<br>[SCAD](scad/claw.scad) |

### Motors

| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | Part | Files |
|:-:|---|---|
| <img src="docs/images/parts/motor-clamp.jpg" width="160" alt=""> | **Motor clamps**, no metal screws<br>Two printed screws press it down on the motor. For micro (N20), 25 mm, 37 mm and yellow TT gearmotors. 2.7 to 11.1&nbsp;g | 3MF: [micro](3mf/motor-micro.3mf), [25 mm](3mf/motor-25mm.3mf), [37 mm](3mf/motor-37mm.3mf), [TT](3mf/motor-yellow-tt.3mf)<br>STL: [micro](stl/motor-clamp-micro.stl), [25 mm](stl/motor-clamp-25mm.stl), [37 mm](stl/motor-clamp-37mm.stl), [TT](stl/motor-clamp-yellow-tt.stl)<br>[SCAD](scad/motor-clamp.scad) |
| <img src="docs/images/parts/motor-bracket.jpg" width="160" alt=""> | **Motor brackets**, with the motor's own metal screws<br>Same motors, same holes, for people who don't trust plastic. (The plate is plastic too. Let's not tell them.) 2.0 to 7.3&nbsp;g | 3MF: the same files<br>STL: [micro](stl/motor-bracket-micro.stl), [25 mm](stl/motor-bracket-25mm.stl), [37 mm](stl/motor-bracket-37mm.stl), [TT](stl/motor-bracket-yellow-tt.stl)<br>[SCAD](scad/motor-bracket.scad) |
| <img src="docs/images/parts/stepper-clamp.jpg" width="160" alt=""> | **Stepper clamps**, no metal screws<br>For the 28BYJ-48 and for NEMA 17 motors of any length. Print them in PETG, because a stepper gets hot even while it does nothing, which takes talent. 4.8 and 9.8&nbsp;g | 3MF: [28BYJ-48](3mf/stepper-28byj-48.3mf), [NEMA 17](3mf/stepper-nema17.3mf)<br>STL: [28BYJ-48](stl/stepper-clamp-28byj-48.stl), [NEMA 17](stl/stepper-clamp-nema17.stl)<br>[SCAD](scad/stepper-clamp.scad) |

### Wires and power

![A battery, two lever connectors, an Arduino Uno and a breadboard on plate L](docs/images/wires-and-power.jpg)

| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | Part | Files |
|:-:|---|---|
| <img src="docs/images/parts/wago-holder.jpg" width="160" alt=""> | **WAGO holder**, for lever connectors with 2, 3 or 5 wires (221-412, -413, -415)<br>Your Arduino has one 5V pin and you have four sensors. So you need one connector for plus and one for minus. The holder keeps them on the plate and leaves the levers free. 2.6 to 3.1&nbsp;g | 3MF: [2](3mf/wago-holders-2.3mf), [3](3mf/wago-holders-3.3mf), [5 wires](3mf/wago-holders-5.3mf)<br>STL: [2](stl/wago-holder-2.stl), [3](stl/wago-holder-3.stl), [5 wires](stl/wago-holder-5.stl)<br>[SCAD](scad/wago-holder.scad) |
| <img src="docs/images/parts/wire-hook.jpg" width="160" alt=""> | **Wire hook**<br>Holds about thirty jumper wires, and you don't have to unplug one to get it in. 25 × 9 mm, 1.3&nbsp;g | [3MF](3mf/wire-hooks-and-cable-clamps.3mf)<br>[STL](stl/wire-hook.stl)<br>[SCAD](scad/wire-hook.scad) |
| <img src="docs/images/parts/cable-clamp.jpg" width="160" alt=""> | **Cable clamp**<br>Takes the pull of a cable, so the socket doesn't have to. For cables of 3 to 6.5 mm. 26 × 9 mm, 0.9&nbsp;g | [3MF](3mf/wire-hooks-and-cable-clamps.3mf)<br>[STL](stl/cable-clamp.stl)<br>[SCAD](scad/cable-clamp.scad) |
| <img src="docs/images/parts/box-clamp.jpg" width="160" alt=""> | **Box clamp**<br>Two of them hold a battery holder for two 18650 cells (78 × 41 × 21.5 mm), and the cells still come out. For another box, type three numbers into the source. Never clamp a bare LiPo cell: squeezed, it can catch fire. 4.5&nbsp;g each | [3MF](3mf/battery-2x18650.3mf)<br>[STL](stl/box-clamp-2x18650.stl)<br>[SCAD](scad/box-clamp.scad) |

### Cogs and ropes

![A crane with a crank, a string and a bucket](docs/images/crane.jpg)

What has teeth exists once for each kind of plate, and the number is on it. [How far apart two cogs sit](docs/cogs-and-games.md#cogs) and what to build with all this is in the guide.

| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | Part | Files |
|:-:|---|---|
| <img src="docs/images/parts/cog.jpg" width="160" alt=""> | **Cogs**<br>With 28, 20 or 12 teeth. Count the teeth of two of them, divide by eight, and that's how many holes apart they sit. 60, 44 and 28 mm across. 9.3, 5.5, 2.1&nbsp;g | 3MF: [8 mm](3mf/cogs.3mf), [8.33 mm](3mf/cogs-8.33.3mf)<br>STL, 8 mm: [28](stl/cog-28.stl), [20](stl/cog-20.stl), [12](stl/cog-12.stl)<br>STL, 8.33 mm: [28](stl/cog-28-8.33.stl), [20](stl/cog-20-8.33.stl), [12](stl/cog-12-8.33.stl)<br>[SCAD](scad/cog.scad) |
| <img src="docs/images/parts/axle.jpg" width="160" alt=""> | **Axles**<br>Everything that turns, turns on one of these. Short for one cog, long for the rope drum, and with a wide head for the clock spring. 0.8, 1.5, 2.1&nbsp;g | [3MF](3mf/axles.3mf), all three<br>STL: [short](stl/axle.stl), [long](stl/axle-long.stl), [wide head](stl/axle-wide-head.stl)<br>[SCAD](scad/axle.scad) |
| <img src="docs/images/parts/crank-handle.jpg" width="160" alt=""> | **Crank handle**<br>An engine that runs on breakfast. It goes into a small hole of a cog. Crank to the left, because to the right it comes undone. 2.7&nbsp;g | [3MF](3mf/crank-handles.3mf)<br>[STL](stl/crank-handle.stl)<br>[SCAD](scad/crank-handle.scad) |
| <img src="docs/images/parts/rod-and-lever.jpg" width="160" alt=""> | **Rod and lever**<br>They turn round and round into to and fro. The nearer to its middle the rod pulls, the wider the lever swings. 81 and 92 mm long, 2.9 and 4.8&nbsp;g | [3MF](3mf/rod-and-lever.3mf), with axles and a crank handle<br>STL: [rod](stl/rod.stl), [lever](stl/lever.stl)<br>SCAD: [rod](scad/rod.scad), [lever](scad/lever.scad) |
| <img src="docs/images/parts/rack.jpg" width="160" alt=""> | **Rack**<br>A cog that somebody rolled out flat. The cog turns on the spot, the rack runs nine holes far and back. 175 mm long, 11&nbsp;g | 3MF: [8 mm](3mf/rack.3mf), [8.33 mm](3mf/rack-8.33.3mf)<br>STL: [8 mm](stl/rack.stl), [8.33 mm](stl/rack-8.33.stl)<br>[SCAD](scad/rack.scad) |
| <img src="docs/images/parts/pawl.jpg" width="160" alt=""> | **Pawls**, flat and tall<br>They let a cog turn one way and click while they do it. The flat one is for cogs, the tall one for the rope drum. 1.6 and 2.6&nbsp;g | 3MF: [8 mm](3mf/pawls.3mf), [8.33 mm](3mf/pawls-8.33.3mf)<br>STL, 8 mm: [flat](stl/pawl.stl), [tall](stl/pawl-tall.stl)<br>STL, 8.33 mm: [flat](stl/pawl-8.33.stl), [tall](stl/pawl-tall-8.33.stl)<br>[SCAD](scad/pawl.scad) |
| <img src="docs/images/parts/lift.jpg" width="160" alt=""> | **Lift**<br>Screw it into any hole, and on top you get the same hole again, only higher. Turn its cog by hand, with the crank or with a motor, and it climbs 4 mm for every turn. Two of them carry a whole plate. 22 to 30 mm high or 30 to 46 mm, 8 or 11&nbsp;g | 3MF, 8 mm: [22](3mf/lift-22mm.3mf), [30](3mf/lift-30mm.3mf)<br>3MF, 8.33 mm: [22](3mf/lift-22mm-8.33.3mf), [30](3mf/lift-30mm-8.33.3mf)<br>STL: pin [22](stl/lift-pin-22mm.stl), [30](stl/lift-pin-30mm.stl), post [22](stl/lift-post-22mm.stl), [30](stl/lift-post-30mm.stl)<br>STL, cog, 8 mm: [22](stl/lift-cog-22mm.stl), [30](stl/lift-cog-30mm.stl)<br>STL, cog, 8.33 mm: [22](stl/lift-cog-22mm-8.33.stl), [30](stl/lift-cog-30mm-8.33.stl)<br>[SCAD](scad/lift.scad) |
| <img src="docs/images/parts/scissor-lift.jpg" width="160" alt=""> | **Scissor lift**, for two plates M<br>The bluntest scissors you'll ever own. Turn the handle, and a whole plate goes straight up and stays level, from 30 to 96 mm above the other one, or to 179 mm with [one storey more](docs/cogs-and-games.md#one-storey-more). It stays where you stop. [How to put it together](docs/cogs-and-games.md#scissor-lift). 74&nbsp;g, the storey 30&nbsp;g, the long screw with a small handle 9.8&nbsp;g | [3MF](3mf/scissor-lift.3mf), with its four screws<br>3MF: [one storey more](3mf/scissor-lift-storey.3mf), [small handle](3mf/scissor-lift-small-handle.3mf)<br>STL: [frame](stl/scissor-lift-frame.stl), print two, [block](stl/scissor-lift-block.stl), [slider](stl/scissor-lift-slider.stl), [strip](stl/scissor-lift-strip.stl), [long screw](stl/scissor-lift-screw.stl), [small handle](stl/scissor-lift-screw-small.stl), [horseshoe](stl/scissor-lift-horseshoe.stl), [upper frame](stl/scissor-lift-upper.stl), print two<br>[SCAD](scad/scissor-lift.scad) |
| <img src="docs/images/parts/scissor-lift-to-go.jpg" width="160" alt=""> | **Scissor lift to go**<br>The same scissors, small enough for the middle of a plate. It brings its own table, and two screws hold it. 32 to 60 mm high, or to 102 mm with [one storey more](docs/cogs-and-games.md#one-storey-more). [How to put it together](docs/cogs-and-games.md#scissor-lift-to-go). 47&nbsp;g, the storey 15&nbsp;g | 3MF: [8 mm](3mf/scissor-lift-to-go.3mf), [8.33 mm](3mf/scissor-lift-to-go-8.33.3mf), [one storey more](3mf/scissor-lift-to-go-storey.3mf)<br>STL: table, [8 mm](stl/scissor-lift-to-go-table.stl) or [8.33 mm](stl/scissor-lift-to-go-table-8.33.stl), [frame](stl/scissor-lift-to-go-frame.stl), print two, [block](stl/scissor-lift-to-go-block.stl), [slider](stl/scissor-lift-to-go-slider.stl), [long screw](stl/scissor-lift-to-go-screw.stl), [horseshoe](stl/scissor-lift-to-go-horseshoe.stl), [upper frame](stl/scissor-lift-to-go-upper.stl), print two<br>[SCAD](scad/scissor-lift-to-go.scad) |
| <img src="docs/images/parts/lift-drive.jpg" width="160" alt=""> | **Scissor lift servo**<br>For everyone who'd rather watch. A 9&nbsp;g servo that turns round and round, like the FS90R, takes over the handle of both lifts. [How to put it there](docs/cogs-and-games.md#a-servo-for-the-scissor-lifts). 9.4&nbsp;g with its screws | [3MF](3mf/lift-drive.3mf)<br>STL: [holder](stl/lift-drive-holder.stl), [coupling](stl/lift-drive-coupling.stl)<br>[SCAD](scad/lift-drive.scad) |
| <img src="docs/images/parts/rope-drum.jpg" width="160" alt=""> | **Rope drum**<br>A cog with a drum on its back. It winds up a string, about 55 mm for every turn, and what hangs on the string goes up. 12&nbsp;g | 3MF: [8 mm](3mf/rope-drum.3mf), [8.33 mm](3mf/rope-drum-8.33.3mf)<br>STL: [8 mm](stl/rope-drum.stl), [8.33 mm](stl/rope-drum-8.33.stl)<br>[SCAD](scad/rope-drum.scad) |
| <img src="docs/images/parts/rope-wheel.jpg" width="160" alt=""> | **Rope wheel**<br>Leads a string of up to 2 mm round a corner. It turns on a short axle. 28 mm across, 2.5&nbsp;g | [3MF](3mf/rope-wheels.3mf), two with axles<br>[STL](stl/rope-wheel.stl)<br>[SCAD](scad/rope-wheel.scad) |
| <img src="docs/images/parts/bucket.jpg" width="160" alt=""> | **Bucket**<br>For the end of the string. It holds a few screws, or exactly one very small adventure. 32 mm across, 26 mm high, 4.1&nbsp;g | [3MF](3mf/bucket.3mf)<br>[STL](stl/bucket.stl)<br>[SCAD](scad/bucket.scad) |
| <img src="docs/images/parts/clock-spring.jpg" width="160" alt=""> | **Clock spring** and its wheel<br>Wind it up with the crank, lift the pawl, and it turns the cogs until it's empty. Print it in PETG. It lets go fast enough to hurt, so [read this first](docs/cogs-and-games.md#clock-spring). 17 and 13&nbsp;g | 3MF: [8 mm](3mf/clock-spring.3mf), [8.33 mm](3mf/clock-spring-8.33.3mf)<br>STL, 8 mm: [spring](stl/clock-spring.stl), [wheel](stl/clock-spring-wheel.stl)<br>STL, 8.33 mm: [spring](stl/clock-spring-8.33.stl), [wheel](stl/clock-spring-wheel-8.33.stl)<br>[SCAD](scad/clock-spring.scad) |
| <img src="docs/images/parts/motor-drive.jpg" width="160" alt=""> | **Drive for the yellow TT motor**<br>A holder beside the plate and two cogs for the motor's shaft. For everyone whose arm has given up. 8.4&nbsp;g, the cogs 5.4 and 2.2&nbsp;g | 3MF: [8 mm](3mf/motor-drive.3mf), [8.33 mm](3mf/motor-drive-8.33.3mf)<br>STL, 8 mm: [holder](stl/motor-drive-holder.stl), [20 teeth](stl/motor-drive-cog-20.stl), [12 teeth](stl/motor-drive-cog-12.stl)<br>STL, 8.33 mm: [holder](stl/motor-drive-holder-8.33.stl), [20 teeth](stl/motor-drive-cog-20-8.33.stl), [12 teeth](stl/motor-drive-cog-12-8.33.stl)<br>[SCAD](scad/motor-drive.scad) |
| <img src="docs/images/parts/servo-drive.jpg" width="160" alt=""> | **Drive for a 9&nbsp;g servo**<br>The same for a servo, which stops where your program says. On the bare shaft or [on the horn](docs/using-it.md#shaft-or-horn), and each has its own holder. 6 or 8&nbsp;g, the cogs 5 to 10&nbsp;g | 3MF, 8 mm: [shaft](3mf/servo-drive.3mf), [horn](3mf/servo-drive-horn.3mf)<br>3MF, 8.33 mm: [shaft](3mf/servo-drive-8.33.3mf), [horn](3mf/servo-drive-horn-8.33.3mf)<br>STL, 8 mm: [holder, shaft](stl/servo-drive-holder.stl), [holder, horn](stl/servo-drive-holder-horn.stl), [28, shaft](stl/servo-drive-cog-28.stl), [28, horn](stl/servo-drive-cog-28-horn.stl), [20, shaft](stl/servo-drive-cog-20.stl), [20, horn](stl/servo-drive-cog-20-horn.stl)<br>STL, 8.33 mm: [holder, shaft](stl/servo-drive-holder-8.33.stl), [holder, horn](stl/servo-drive-holder-horn-8.33.stl), [28, shaft](stl/servo-drive-cog-28-8.33.stl), [28, horn](stl/servo-drive-cog-28-horn-8.33.stl), [20, shaft](stl/servo-drive-cog-20-8.33.stl), [20, horn](stl/servo-drive-cog-20-horn-8.33.stl)<br>[SCAD](scad/servo-drive.scad) |

### For play

| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | Part | Files |
|:-:|---|---|
| <img src="docs/images/parts/ramp.jpg" width="160" alt=""> | **Marble ramps**, to the right and to the left<br>Hang them on plate L, one below the other, and gravity does the rest. For marbles of 16 mm. [How to hang them](docs/cogs-and-games.md#marble-run). 92 mm long, 8.1&nbsp;g | [3MF](3mf/ramps.3mf), three of each with screws and standoffs<br>STL: [right](stl/ramp-right.stl), [left](stl/ramp-left.stl)<br>[SCAD](scad/ramp.scad) |
| <img src="docs/images/parts/catapult-arm.jpg" width="160" alt=""> | **Catapult arm**<br>A rubber band, two standoffs and an axle, and paper balls fly across the room. [Paper only](docs/cogs-and-games.md#catapult). 139 mm long, 8.5&nbsp;g | [3MF](3mf/catapult-arm.3mf), with standoffs, axle and screw<br>[STL](stl/catapult-arm.stl)<br>[SCAD](scad/catapult-arm.scad) |
| <img src="docs/images/parts/peg.jpg" width="160" alt=""> | **Pegs** in six shapes<br>Little people for a plate full of holes: noughts and crosses, four in a row, or a game you make up and always win. 0.3 to 0.5&nbsp;g | [3MF](3mf/pegs.3mf), six of each<br>STL: [round](stl/peg-round.stl), [cross](stl/peg-cross.stl), [square](stl/peg-square.stl), [triangle](stl/peg-triangle.stl), [star](stl/peg-star.stl), [heart](stl/peg-heart.stl)<br>[SCAD](scad/peg.scad) |
| <img src="docs/images/parts/face.jpg" width="160" alt=""> | **Faces** for the HC-SR04: cat, dog, monster, robot<br>Your distance sensor was staring anyway. A face slips over its two eyes, and the sensor sees as well as before. 4.2 to 5.1&nbsp;g | [3MF](3mf/faces.3mf), all four<br>STL: [cat](stl/face-cat.stl), [dog](stl/face-dog.stl), [monster](stl/face-monster.stl), [robot](stl/face-robot.stl)<br>[SCAD](scad/face.scad) |

> [!WARNING]
> Axles, pegs, screws and marbles are small enough to choke on. Keep them away from children under three.

## Print settings

The `3mf` files were made with PrusaSlicer for a Prusa CORE One with a 0.4 mm nozzle. If you have another printer, choose it in PrusaSlicer first. If you have another slicer, you get to type:

| | Small parts | Cogs, levers, legs, wheels | Plates |
|---|---|---|---|
| Material | PETG | PETG | PETG |
| Layers | 0.2 mm | 0.2 mm | 0.2 mm |
| Perimeters | 3 (gimbal: 4) | 3 | 2 |
| Infill | 100 %, rectilinear | 25 %, gyroid | 15 %, gyroid |
| Supports | none | none | none |

- Every STL file already lies the way it should print, even if it looks wrong to you. Leave it, or the part breaks along its layers, probably while you're showing it to someone.
- Your slicer may offer supports for the cross in the screw, for the standoffs and for holes that lie on their side. It means well. Say no.
- The TT motor bracket and the standoffs from 30 mm up are tall and have small feet. Give them a brim of 3 mm.
- The vise to go, the scissor lifts and their servo holder get 4 perimeters and 40 % infill. All their screws stay solid, the thick ones too.
- The soft feet want TPU. The clock spring wants PETG, and it means it: PLA cracks when it stays bent.
- Hinges and tilting feet come off the bed in one piece, and stiff. Turn them firmly once, then they move.

## Versions

The [change log](CHANGELOG.md) says what changed, and whether your old parts still fit.

1.0 comes when every holder has met the thing it's supposed to hold. If you own something I don't, a photo of it on the plate gets us there sooner.

## Make your own part

The sources are [OpenSCAD](https://openscad.org) files, one for each part, with the sizes at the top. Make the part 6 mm high where the screw goes through and leave room for the head of the screw. The rest is up to you. (If it has two screws or more, [their holes are a little long](docs/design-rules.md#two-screws-or-more), so the part fits both kinds of plates.) This is a complete part:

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

New parts, fixes and photos of your builds are all welcome. What's missing most are trays for the Arduino Nano and the D1 mini, and holders for buttons and switches, so basically everything people actually own. [CONTRIBUTING.md](CONTRIBUTING.md) has the wish list and a few rules.

## Licence

[Creative Commons Attribution-NonCommercial-ShareAlike 4.0](LICENSE) for everything here. Without the lawyer:

- **Yes:** print it, use it, change it, share your changes. Name **madequate**, link to this page, and share under the same licence.
- **No:** don't sell it. That goes for the files, for prints of them, and for changed versions. One moved hole doesn't make it yours.

If you'd like to sell prints, ask me first, [on Printables](https://www.printables.com/@madequate). My other models live there too.
