# `SaveGame`

A saved game, split into its name and its world.

| Field   | Type         | Meaning                                |
| ------- | ------------ | -------------------------------------- |
| `name`  | `Uint8Array` | The 16 bytes at the start of the file. |
| `world` | `Uint8Array` | The state of the game, 586398 bytes.   |

Both fields are raw bytes, exactly as the `.DAT` file holds them.

- **`name` is not a `string` on purpose.** The bytes behind the name are
  leftovers of the save dialog, and as a text they would be lost. A save that
  nobody renamed keeps them and comes back byte for byte. A renamed save gets a
  clean field with zeros behind the new name, because the leftovers can contain
  the old one.
- **`world` is not decoded here.** Functions that need something from it read it
  at an offset from [the world constants](../../world/consts.md) and write it
  back in the same place. Everything they do not know stays as it was.

**The facts that the AI works with are not in here.** The game stores them in a
separate file next to the save. It ends in `.FAC` and is plain text.

The type is used in both directions:

- **Unpacking.** The interesting numbers, such as the turn, the players and the
  harbour, are written into a JSON file, and the world is saved next to it as it
  is.
- **Packing.** The numbers are written back into the world, and the name and the
  world are joined into one file again.

The sizes are listed in [the save constants](../consts.md).
