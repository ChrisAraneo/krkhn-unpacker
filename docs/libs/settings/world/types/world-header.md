# `WorldHeader`

General facts about a running game: the size of the map, the view, the season,
the mission and the turn.

| Field             | Stored as         | Meaning                                                                     |
| ----------------- | ----------------- | --------------------------------------------------------------------------- |
| `width`, `height` | signed, 32 bits   | The size of the playable part of the map, in cells.                         |
| `viewX`, `viewY`  | signed, 32 bits   | The scroll position of the map.                                             |
| `season`          | unsigned, 8 bits  | The number of the season.                                                   |
| `mission`         | signed, 32 bits   | The number of the mission, or `-1` when the game is not part of a campaign. |
| `missionFlag`     | unsigned, 8 bits  | A flag that belongs to the mission.                                         |
| `turn`            | unsigned, 16 bits | The number of the turn.                                                     |

Two things are easy to miss:

- **`width` and `height` are not in the map file.** The game works them out from
  the base terrain layer when it loads a map. The grid itself always has 100 ×
  100 cells, and these two fields say how much of it is used.
- **The fields are not aligned.** The header takes 24 bytes at `0x222e0` in the
  world. `season` is a single byte, so `mission` starts right behind it at an
  odd offset. Code that assumes padding would read `mission` from the wrong
  place.

When a save is unpacked, the header is written into the JSON file, where the
turn or the season can be edited. When the save is packed, all eight fields are
written back in one piece.

The offsets are listed in [the world constants](../consts.md).
