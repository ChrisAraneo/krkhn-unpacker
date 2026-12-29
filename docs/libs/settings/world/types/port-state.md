# `PortState`

The harbour of the map.

All fields are stored as signed 32-bit numbers, in this order.

| Field         | Meaning                                                                    |
| ------------- | -------------------------------------------------------------------------- |
| `x`, `y`      | The cell of the harbour. An `x` of `-1` means that the map has no harbour. |
| `arrivalTurn` | The turn in which a ship arrives.                                          |
| `exists`      | Whether there is a harbour.                                                |
| `supply`      | The supply of the harbour.                                                 |
| `shipPresent` | Whether a ship is in the harbour, `0` or `1`.                              |

Three things are good to know:

- These are the last 24 bytes of the world.
- There is room for **one** harbour. On a map with several, this is the last one
  that the game found when it loaded the map.
- `x` has to be read as a signed number. As an unsigned one, `-1` would be a
  very large coordinate and not a missing harbour.

When a save is unpacked, the harbour is written into the JSON file and can be
edited there. When the save is packed, the 24 bytes are written back in one
piece.

The offsets are listed in [the world constants](../consts.md).
