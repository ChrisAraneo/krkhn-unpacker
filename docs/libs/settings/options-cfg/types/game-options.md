# `GameOptions`

The settings of the game: what is switched on, two speeds and the brightness.

Every field is a `number`, also the ones that are only on or off.

| Field         | Meaning                                                                                                |
| ------------- | ------------------------------------------------------------------------------------------------------ |
| `animations`  | The animated cut-scenes.                                                                               |
| `grid`        | The grid.                                                                                              |
| `debugText`   | The debug text.                                                                                        |
| `fastMove`    | Fast movement.                                                                                         |
| `music`       | The music.                                                                                             |
| `sfx`         | The sound effects.                                                                                     |
| `scrollSpeed` | How fast the map scrolls.                                                                              |
| `mouseSpeed`  | How fast the mouse pointer moves.                                                                      |
| `brightness`  | How much brighter or darker the picture is. `0` changes nothing and a negative number makes it darker. |

The first six are flags: `0` is off and `1` is on.

`OPTIONS.CFG` is a raw structure of 27 bytes. It holds little-endian integers
with no padding between them:

- the six flags take four bytes each and are signed,
- the two speeds take one byte each and are **unsigned**,
- the brightness takes one byte and is **signed**. It is the only field that is
  ever negative: `-64` is stored as `0xc0`.

The width of a field matters when a value is written. A brightness of `200` does
not fit into a signed byte, and the game would read it as `-56`. Edited options
are therefore cut to the width of their fields first, so that the file really
says what the options say.

The offsets are listed in [the options cfg constants](../consts.md).

The type is used in two places:

- For `OPTIONS.CFG`, which the unpacker turns into JSON and back.
- For the copy of the options inside a save. The game makes this copy when a new
  game is started, and the options dialog in a running game changes the copy and
  not the file. While a game is running, the copy is what counts.

For example:

```ts
const options: GameOptions = {
  animations: 1,
  grid: 0,
  debugText: 0,
  fastMove: 0,
  music: 1,
  sfx: 1,
  scrollSpeed: 8,
  mouseSpeed: 8,
  brightness: 0,
};
```
