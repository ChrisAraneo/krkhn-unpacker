# `WorldCell`

The tiles of one cell of the map.

| Field    | Type                | Meaning                                            |
| -------- | ------------------- | -------------------------------------------------- |
| `layers` | `readonly number[]` | The number of a tile for each of the three layers. |

The map files of the game have three layers as well: the base terrain, an
overlay, and roads with bridges.

A cell takes 14 bytes in the file, and `layers` covers only the first six:

| Bytes | Content                                         |
| ----- | ----------------------------------------------- |
| 3 × 2 | The three tile layers, unsigned 16-bit numbers. |
| 2 × 4 | Two animation timers.                           |

The timers are not part of this type on purpose. The game sets them to zero
whenever it loads a save, so they say nothing about the cell. The code neither
reads nor writes them. Their bytes stay as they are, and a save that is read and
written again is still the same file.

The type is used when the terrain in a save is read or changed, one cell at a
time. The position of a cell in the file is explained in
[the world constants](../consts.md).

For example:

```ts
const cell: WorldCell = { layers: [17, 0, 3] };
```
