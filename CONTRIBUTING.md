# Contributing

There are three ways to help, and two of them need no CAD, only an opinion or a camera.

## Something doesn't fit?

[Open an issue](https://github.com/madequate/screwboard/issues/new/choose). "Too tight" is a start. "The wedge is 0.3 mm too tight, in PETG, on this printer, here's a photo" makes my day.

## You use it?

Show it. A photo of a real build helps everybody. Don't tidy up first, nobody would believe it. Put it in an issue, or post it as a make on Printables.

## You have a new part?

### Wanted

- Trays for more boards with pins below: Arduino Nano, D1 mini, and the ESP32 boards that aren't 28 mm wide. The Pico and the two most common ESP32 boards [have theirs](docs/using-it.md#boards-with-pins-below).
- Trays for other boards ([how to draw one](docs/design-rules.md#a-tray-for-another-board)). For a small board its width, height and thickness are often enough. Tell me which board and which numbers.
- Holders for push buttons, switches and potentiometers.
- Holders for the 20 mm gearmotor and for brushless motors.
- Wheels for the yellow motor and for micro motors, with a rubber band as the tyre. The [servo wheel](docs/using-it.md#servo-wheel) shows how.
- More things with teeth. A pair of bevel gears would be nice, so a machine can go round a corner.

Something else is fine too. If it's a large part, open an issue first. Otherwise two people draw the same thing and then have to be polite about it.

### Rules

1. It follows the [design rules](docs/design-rules.md): 6 mm high at the screw and the common hole. With two screws or more it has [long holes](docs/design-rules.md#two-screws-or-more), so it fits both kinds of plates.
2. It prints without supports.
3. It works with printed screws. If it also needs something from a shop, say so.
4. You have printed it and used it. Looking good on a screen doesn't count, I have plenty of parts that can do that.
5. You drew it yourself. No copies of other people's models, and no CAD files from a manufacturer.

### Steps

1. Fork the repository and put the STL file of your part into `stl/`, lying the way it should print. Name it like the others, for example `tray-d1-mini.stl`.
2. Add a row to the table in [README.md](README.md).
3. Put a picture of 600 × 450 pixels into `docs/images/parts/`, with the name of your part. The boring bit, its entry in the [catalogue](https://screwboard.org/), is mine.
4. Open a pull request with a photo of the printed part. Say what it's for, how it prints, which way up it's used, and your name if you like.
5. If you publish it on Printables or elsewhere too, put "for Screwboard" into its name and add the tag `screwboard`. Then people find it.

## Licence

Everything here is under [CC BY-NC-SA 4.0](LICENSE), and so is what you add: others may use it and change it, with your name on it, but not sell it.

One exception, and it's me: by sending a part you also allow me to sell it as part of Screwboard, or to let others sell it. If somebody else takes over Screwboard one day, that goes for them too. If you don't want that, say so in the pull request and yours stays out.
