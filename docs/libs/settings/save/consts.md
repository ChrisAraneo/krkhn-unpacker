# Save constants

The sizes in a saved game, and the numbers of the save slots.

A save is a `.DAT` file that is always 586414 bytes long. It has no marker, no
version and no checksum.

| Offset | Bytes  | Content                                                   |
| ------ | ------ | --------------------------------------------------------- |
| `0`    | 16     | The name of the save.                                     |
| `16`   | 586398 | The world, see [the world constants](../world/consts.md). |

These are the constants:

| Constant          | Value     | Meaning                                                                                            |
| ----------------- | --------- | -------------------------------------------------------------------------------------------------- |
| `SAVE_SIZE`       | `586414`  | The size of the whole file.                                                                        |
| `SAVE_NAME_SIZE`  | `16`      | The size of the name.                                                                              |
| `WORLD_OFFSET`    | `16`      | Where the world starts, right behind the name.                                                     |
| `WORLD_SIZE`      | `0x8f29e` | The size of the world, 586398 bytes. The world constants have the same number under the same name. |
| `SAVE_SLOT_COUNT` | `10`      | How many save slots there are. Their numbers go from 0 to 9.                                       |
| `DEVELOPER_SLOT`  | `10`      | One more slot behind the normal ones.                                                              |

**The name is not a normal string.** The 16 bytes are a copy of the text field
in the save dialog of the game, taken as it was:

- A name of 16 characters fills the field, so there is no NUL at the end.
- The bytes behind a shorter name are whatever the field contained before, often
  the end of an older name.

To show the name, read up to the first NUL, or all 16 bytes when there is none.

**The developer slot is a leftover.** The command-line switch `a` of the game
loads it, but nothing ever writes it, and the original game does not come with
such a file.

`SAVE_SIZE` is the only check for a save, because there is nothing else to look
at. The other sizes and offsets split the file into the two parts of a
[`SaveGame`](./types/save-game.md) and put it back together.
