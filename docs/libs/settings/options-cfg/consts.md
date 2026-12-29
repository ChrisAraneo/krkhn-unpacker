# Options cfg constants

Where things are in `OPTIONS.CFG`, the file with the settings of the game.

The file is a raw structure of 27 bytes. The fields follow each other without
any gaps, numbers are little-endian, and there is no marker and no version.

| Constant              | Offset | Stored as        | Field in [`GameOptions`](./types/game-options.md) |
| --------------------- | ------ | ---------------- | ------------------------------------------------- |
| `ANIMATIONS_OFFSET`   | `0x00` | signed, 32 bits  | `animations`                                      |
| `GRID_OFFSET`         | `0x04` | signed, 32 bits  | `grid`                                            |
| `DEBUG_TEXT_OFFSET`   | `0x08` | signed, 32 bits  | `debugText`                                       |
| `FAST_MOVE_OFFSET`    | `0x0c` | signed, 32 bits  | `fastMove`                                        |
| `MUSIC_OFFSET`        | `0x10` | signed, 32 bits  | `music`                                           |
| `SFX_OFFSET`          | `0x14` | signed, 32 bits  | `sfx`                                             |
| `SCROLL_SPEED_OFFSET` | `0x18` | unsigned, 8 bits | `scrollSpeed`                                     |
| `MOUSE_SPEED_OFFSET`  | `0x19` | unsigned, 8 bits | `mouseSpeed`                                      |
| `BRIGHTNESS_OFFSET`   | `0x1a` | signed, 8 bits   | `brightness`                                      |

These constants are not offsets:

| Constant             | Value | Meaning                                                                                         |
| -------------------- | ----- | ----------------------------------------------------------------------------------------------- |
| `OPTIONS_SIZE`       | `27`  | The size of the structure.                                                                      |
| `DEFAULT_ANIMATIONS` | `1`   | What the game uses for `animations` when there is no `OPTIONS.CFG`.                             |
| `SPEED_LIMIT`        | `16`  | The limit of the two speeds.                                                                    |
| `BRIGHTNESS_LIMIT`   | `64`  | The limit of the brightness in both directions. The slider in the game goes from `-64` to `64`. |

The start values are built into the executable of the game: the cut-scene
animations are on and everything else is off. A game without an `OPTIONS.CFG`
runs with exactly these. That is why there is a constant for the animations
only, all the other start values are `0`.

The two limits describe the game. Reading and writing do not enforce them, so
any value that fits into a byte is kept.

The offsets are counted from the start of the structure and not from the start
of a file, because the same 27 bytes exist in two places:

- in `OPTIONS.CFG`, where the structure starts at `0`,
- inside a save, where it starts at `OPTIONS_OFFSET` from
  [the world constants](../world/consts.md).

`OPTIONS_SIZE` is the only check for `OPTIONS.CFG`. A file with any other length
is not an options file.
