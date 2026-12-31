# Contributing

There are three ways to help, and two of them need no CAD, only an opinion or a camera.

## Something doesn't fit?

[Open an issue](https://github.com/madequate/screwboard/issues/new/choose). "Too tight" is a start. "The wedge is 0.3 mm too tight, in PETG, on this printer, here's a photo" makes my day.

## You use it?

Show it. A photo of a real build helps everybody. Don't tidy up first, nobody would believe it. Put it in an issue, or post it as a make on Printables.

## You have a new part?

### Wanted

- Trays for more boards with pins below: Arduino Nano, D1 mini, and the ESP32 boards that aren't 28 mm wide. The Pico and the two most common ESP32 boards [have theirs](docs/using-it.md#boards-with-pins-below), and [`scad/pin-tray.scad`](scad/pin-tray.scad) is a good start.
- Trays for other boards ([how to add one](docs/design-rules.md#a-tray-for-another-board)). For a small board three numbers in [`scad/small-tray.scad`](scad/small-tray.scad) are often enough. Tell me which board and which numbers.
- Holders for push buttons, switches and potentiometers.
- Holders for the 20 mm gearmotor and for brushless motors.
- Wheels for the yellow motor and for micro motors, with a rubber band as the tyre. The [servo wheel](scad/servo-wheel.scad) shows how.
- More things with teeth. A pair of bevel gears would be nice, so a machine can go round a corner.

Something else is fine too. If it's a large part, open an issue first. Otherwise two people draw the same thing and then have to be polite about it.

### Rules

1. It follows the [design rules](docs/design-rules.md): 6 mm high at the screw and the common hole. With two screws or more it has [long holes](docs/design-rules.md#two-screws-or-more), so it fits both kinds of plates.
2. It prints without supports.
3. It works with printed screws. If it also needs something from a shop, say so.
4. You have printed it and used it. Looking good on a screen doesn't count, I have plenty of parts that can do that.
5. You drew it yourself. No copies of other people's models, and no CAD files from a manufacturer.

### Steps

1. Fork the repository and copy [`scad/template.scad`](scad/template.scad) to a file with the name of your part, for example `scad/tray-d1-mini.scad`. For a tray only add an entry to [`scad/tray.scad`](scad/tray.scad).
2. Write in the first lines what the part is for, how it prints, and your name if you like. Sizes go to the top of the file, with names that say what they are, and in millimetres.
3. Add a line to `PARTS` in [`scad/export.py`](scad/export.py) and run `python3 scad/export.py your-part`. It needs OpenSCAD 2024 or newer.
4. Add a row to the table in [README.md](README.md).
5. The boring one: add it to the [catalogue page](https://madequate.github.io/screwboard/). Copy the entry of a similar part in [`web/parts.json`](web/parts.json) and change it, and put a picture of 600 × 450 pixels into `docs/images/parts/`, with the `id` of the entry as its name. `turn` says how the part is turned (in degrees, round x, y and z) and moved, from the way it prints to the way it is used. `print`, `scene`, `build` and `guide` can be left out. To see the page, run `python3 -m http.server` in the folder of the repository and open http://localhost:8000.
6. Open a pull request with a photo of the printed part.
7. If you publish it on Printables or elsewhere too, put "for Screwboard" into its name and add the tag `screwboard`. Then people find it.

## Licence

Everything here is under [CC BY-NC-SA 4.0](LICENSE), and so is what you add: others may use it and change it, with your name on it, but not sell it.

One exception, and it's me: by sending a part you also allow me to sell it as part of Screwboard, or to let others sell it. If somebody else takes over Screwboard one day, that goes for them too. If you don't want that, say so in the pull request and yours stays out.
