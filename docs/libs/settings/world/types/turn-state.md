# `TurnState`

Whose turn it is, and whose view the screen shows.

Both fields are the number of a player slot. They are stored as signed 32-bit
numbers, eight bytes at `0x23ec3` in the world.

| Field           | Meaning                                                                    |
| --------------- | -------------------------------------------------------------------------- |
| `currentPlayer` | The player whose turn it is.                                               |
| `viewPlayer`    | The human player whose fog, minimap and scroll position are on the screen. |

While a human plays, both are the same player. When the computer players take
their turns, `currentPlayer` goes through them one after another, and
`viewPlayer` stays on the last human. The person at the screen keeps seeing
their own map and never the view of an opponent.

When a save is unpacked, both numbers are written into the JSON file. When the
save is packed, they are written back.

The offsets are listed in [the world constants](../consts.md).
