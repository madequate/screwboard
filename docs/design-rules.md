# Design rules

These numbers make all Screwboard parts fit together. All sizes are in millimetres.

![Cut through a part, its screw, the plate and a board](images/rules.svg)

## Every part

| | |
|---|---|
| Height where the screw goes through | 6.0 |
| Hole | round, radius 3.3, or with the same thread as the plate |
| Distance between two holes | 8, 16, 24 … on one [kind of plate](../README.md#two-kinds-of-plates), 8.33, 16.67, 25 … on the other (25/3, to be exact) |
| Material round the hole | radius 4.7 |
| Room for the screw's head | radius 4.7 from 6.0 upwards, and nothing above it: a screwdriver has to get there |

Most of my parts have a thread too, which looks wrong, since the screw is supposed to clamp them. The trick is the screw's thin neck. Turn it through the part once and the neck sits in the part: the screw hangs in it and turns freely. Its thread is only in the plate, so the head really presses. With a longer or a shorter foot this stops working, so every foot is 6.0 high. No exceptions, not even for yours.

A plain hole works too. Motor holders have it, because their holes lie on their side in the print. Bars have it, because they can take more than two screws, and those are easier to start when the holes don't argue.

If a part has to be exact, use the [full-thread screw](using-it.md#the-screw): plain hole with a radius of 3.25, and above it a steep cone, from radius 4.35 at z = 6 to 4.75 at z = 7.6. The head wedges itself into the cone and ends up in the same place every time. A flat cone of 45° sounds better, but in print it's a staircase, and a head on a stair can wander. The [fence](using-it.md#fence) does it this way. A part that carries a cog wants this screw too, but there a plain hole is enough, without the cone.

## Two screws or more

A part with one screw fits both kinds of plates anyway. With two screws it needs slightly long holes: at one end the screw stands on an 8 mm plate, at the other end on an 8.33 mm plate. The screws are always at the ends, so the part can't slide.

All holes of a part are long by the same rule. Measure from the middle between the screws, then the part stays in the middle. A screw that stands 20 away from it on an 8 mm plate stands 20.83 away on an 8.33 mm plate, so its hole reaches from one place to the other. For any other distance it's the same factor, 25/24.

- A plain long hole ends 0.2 early on both sides, so the screw has less play there.
- Two plain holes that are only two steps apart can stay round. Put them 16.33 apart, half way between the two kinds: that's 0.17 wrong on both plates, and the screws have more play than that.
- The two places may lie in any direction, as long as they move away from the other screw. In the [trays](using-it.md#trays) each screw moves along its own edge of the board.

## On a servo

A 9 g servo turns a part on its bare shaft or on the horn from its bag. For the shaft the part has a round hole, for the horn a groove and threads for two short screws.

- Keep it light, the servo has to swing all of it around. For the shaft the part is 4 thick, for the horn 5 and 14 wide.
- On a horn the tips of the two short screws come out on the other side, up to 8 above the servo's side.
- 4.5 is thick enough for a hole with a thread, if nobody minds the tip of the screw behind it: three turns hold as much as the screw's neck.
- A head of a short screw needs room with a radius of 5.8.
- The [turntable](using-it.md#turntable) is the simplest example.

## Things that turn

These are the sizes for everything that turns on an [axle](cogs-and-games.md#cogs).

| | |
|---|---|
| Thickness of a part that turns | 6.0 |
| Its hole | radius 4.45. The axle has 4.2, and it's 0.5 longer than the part is thick |
| Distance of two axles | the teeth of both cogs divided by eight, in holes |
| Kind of plate | 8 or 25/3. The size of a tooth follows from it, so a cog only fits its own kind. Write the number on it |

- That goes for parts with teeth, and for the rare part that brings its own rows of holes, like the table of the [small scissor lift](cogs-and-games.md#scissor-lift-to-go). A lever or a rope wheel turns on one axle, so it fits both plates and needs no number.
- Threaded holes in a cog are two steps from its middle. The crank handle goes there.
- Fingers hold the crank handle still while the cog turns below it. To the left that tightens its thread, to the right it opens it. So plan your machine to run to the left.

## The edge of a board

- The board lies 3.2 above the plate. That is room for pins and solder joints.
- The groove is 1.0 high, then its upper side rises at 45 degrees. Boards from 1.0 to 1.7 fit without play, and the slope presses them down.
- A board thicker than 1.0 stops a little before the bottom of the groove, 0.6 before it with a board of 1.6.
- The shelf reaches 1.7 under the board, the lip 1.2 over it. Many boards have solder joints and parts 1.5 to 3 mm from the edge, so don't reach further.

The [corner piece and the wedges](using-it.md#corner-piece-and-wedges) have both.

## A tray for another board

A tray is the best way to hold a board you use often. Measure from the board's left front corner, seen from above:

![The tray for the Raspberry Pi Zero from above](images/tray.svg)

1. Look at the board first, the real one, from above and from below. Drawings like to forget the solder joints. Mark all sockets, plugs, card slots and pins. Everything below has to stay out of their way.
2. The **screws** go near two opposite corners, 3.3 to 3.5 outside the edge. Each of them has two places, one for each kind of plate. In the first their distance is a multiple of 8 in both directions, in the second a multiple of 8.33, so move them along the edges until it is. The heads reach about 1 over the board and hold it down, so there can't be a socket or a pin below them.
3. The **pegs** go into the two of the board's own holes that are next to the screws, 0.2 to 0.3 thinner than the hole. They stop the board from sliding. Give them a height a little below the board's upper face: then it comes out with only one screw removed. A board without holes needs walls instead.
4. A **hook** helps where an edge has no screw nearby. It reaches 1.2 over the edge, where no socket is.
5. The **blocks** carry the board, below its corners or its mounting holes, in places without solder joints.
6. **Beams and braces** join everything. Use as few as you can, it's a tray and not a bridge. With solder joints everywhere, as below an Arduino, lead them round the outside of the board and let the blocks reach under its edge.
7. If the board isn't a rectangle, it also needs an **outline**: its corner points.

The board lies a little higher than the feet round the screws (0.2), so the heads press on the board and not only on the tray.

## What makes a part good

- The screw holds it, or solid plastic does. Friction alone doesn't count, and "it's quite tight, actually" is friction. A spring may stop a turn, as in the [tilting foot](using-it.md#tilting-feet), but it never carries the load.
- Nothing turns or slides once the screw is tight. A part with only one screw needs something else that stops it from turning: the board, or a second screw after all.
- It's small, seen from above. Space on the plate is the first thing to run out. Patience is the second.
- Sockets, pins and buttons stay free, and a board comes out with one or two screws.
- It needs no metal. Metal screws are only a second choice, as in the motor brackets.
- It has no feet under the plate. Wheels and motors go there, and standoffs are the feet.

## Printing

- No supports. Undersides rise at 45 degrees or more, or they are short, straight bridges.
- Force goes along the layers. A thin part that stands upright breaks between two layers.
- Holes are round. Only a large, upright hole may need a pointed roof.
- Parts that slide into each other: 0.2 to 0.3 of air on each side.
- The lowest 0.3 is a little smaller, 0.1 all round, so the edge doesn't stand out.
