# World constants

Where everything is in the world, the block of data that holds the state of a
running game.

The world is what a save contains after its 16-byte name, see
[the save constants](../save/consts.md). All offsets on this page are counted
**from the start of the world** and not from the start of the file.

The world consists of these regions:

| Offset    | Bytes  | Region                                              |
| --------- | ------ | --------------------------------------------------- |
| `0x00000` | 140000 | The cells of the map.                               |
| `0x222e0` | 24     | The header: size of the map, season, mission, turn. |
| `0x222f8` | 7115   | The players.                                        |
| `0x23ec3` | 8      | Whose turn it is.                                   |
| `0x23ecb` | 27     | The options of this game.                           |
| `0x23ee6` | 362500 | The units.                                          |
| `0x7c6ea` | 46700  | The buildings.                                      |
| `0x87d56` | 20000  | What stands on each cell.                           |
| `0x8cb76` | 10000  | Which traps each player knows.                      |
| `0x8f286` | 24     | The harbour.                                        |
| `0x8f29e` |        | The end.                                            |

The regions fill the world completely. There is no gap between them.

| Constant     | Value     | Meaning                                    |
| ------------ | --------- | ------------------------------------------ |
| `WORLD_SIZE` | `0x8f29e` | The size of the whole world, 586398 bytes. |

Two rules hold everywhere:

- **Nothing is aligned.** Fields follow each other without padding, so a 32-bit
  number can start at an odd offset.
- **Grids are stored column by column.** All cells with `x` = 0 come first, then
  all cells with `x` = 1, and so on. A step in `y` is small and a step in `x` is
  large. This is called x-major order, and the map files of the game use it too.

The cells of the map come first:

| Constant           | Value     | Meaning                                                                        |
| ------------------ | --------- | ------------------------------------------------------------------------------ |
| `CELLS_OFFSET`     | `0x00000` | Where the cells start.                                                         |
| `CELL_SIZE`        | `0x0e`    | The size of one cell, 14 bytes.                                                |
| `CELL_STRIDE`      | `0x578`   | The size of one column, 1400 bytes. This is the step from one `x` to the next. |
| `CELL_LIMIT`       | `100`     | The number of columns, and the number of cells in a column.                    |
| `CELL_LAYER_COUNT` | `3`       | The number of tile layers in a cell.                                           |

The cell at `x`, `y` starts at:

```ts
CELLS_OFFSET + x * CELL_STRIDE + y * CELL_SIZE;
```

A cell has three layers of two bytes each. Two animation timers of four bytes
each follow them, see [`WorldCell`](./types/world-cell.md).

The header follows the cells:

| Constant              | Offset    | Stored as         | Field in [`WorldHeader`](./types/world-header.md) |
| --------------------- | --------- | ----------------- | ------------------------------------------------- |
| `WIDTH_OFFSET`        | `0x222e0` | signed, 32 bits   | `width`                                           |
| `HEIGHT_OFFSET`       | `0x222e4` | signed, 32 bits   | `height`                                          |
| `VIEW_X_OFFSET`       | `0x222e8` | signed, 32 bits   | `viewX`                                           |
| `VIEW_Y_OFFSET`       | `0x222ec` | signed, 32 bits   | `viewY`                                           |
| `SEASON_OFFSET`       | `0x222f0` | unsigned, 8 bits  | `season`                                          |
| `MISSION_OFFSET`      | `0x222f1` | signed, 32 bits   | `mission`                                         |
| `MISSION_FLAG_OFFSET` | `0x222f5` | unsigned, 8 bits  | `missionFlag`                                     |
| `TURN_OFFSET`         | `0x222f6` | unsigned, 16 bits | `turn`                                            |

The players come after the header:

| Constant           | Value     | Meaning                                          |
| ------------------ | --------- | ------------------------------------------------ |
| `PLAYERS_OFFSET`   | `0x222f8` | Where the first player starts.                   |
| `PLAYER_SIZE`      | `0x58f`   | The size of one player, 1423 bytes.              |
| `PLAYER_COUNT`     | `5`       | The number of player slots.                      |
| `PLAYER_NAME_SIZE` | `11`      | The size of the field with the name of a player. |

Player number `player` starts at `PLAYERS_OFFSET + player * PLAYER_SIZE`. The
offsets in the next table are counted from there.

| Constant                        | Offset  | Stored as          | Meaning                                                   |
| ------------------------------- | ------- | ------------------ | --------------------------------------------------------- |
| `PLAYER_ACTIVE_OFFSET`          | `0x000` | signed, 32 bits    | Whether the slot is in use.                               |
| `PLAYER_NAME_OFFSET`            | `0x004` | 11 characters      | The name of the player.                                   |
| `PLAYER_VIEW_X_OFFSET`          | `0x00f` | signed, 32 bits    | The scroll position of the player's view, `x`.            |
| `PLAYER_VIEW_Y_OFFSET`          | `0x013` | signed, 32 bits    | The scroll position of the player's view, `y`.            |
| `PLAYER_MINIMAP_OFFSET`         | `0x017` | signed, 32 bits    | Whether the minimap is on.                                |
| `PLAYER_HUMAN_OFFSET`           | `0x01b` | signed, 32 bits    | Whether a human plays this slot.                          |
| `PLAYER_INTELLIGENCE_OFFSET`    | `0x01f` | signed, 32 bits    | The intelligence setting.                                 |
| `PLAYER_SHOW_EVENTS_OFFSET`     | `0x023` | signed, 32 bits    | Whether events are shown.                                 |
| `PLAYER_CHRISTIAN_OFFSET`       | `0x027` | signed, 32 bits    | Whether the player is Christian.                          |
| `PLAYER_MAIN_CASTLE_OFFSET`     | `0x02b` | signed, 32 bits    | The main castle, or `NO_CASTLE`.                          |
| `PLAYER_TECH_LEVEL_OFFSET`      | `0x02f` | unsigned, 8 bits   | The technology level.                                     |
| `PLAYER_TECH_SEEN_OFFSET`       | `0x030` | unsigned, 8 bits   | The technology level the player has already seen.         |
| `PLAYER_BATTLE_ACTED_OFFSET`    | `0x031` | signed, 32 bits    | Battle state: acted.                                      |
| `PLAYER_BATTLE_IDLE_OFFSET`     | `0x035` | signed, 32 bits    | Battle state: idle.                                       |
| `PLAYER_VISIBLE_OFFSET`         | `0x039` | 1300 bytes of bits | Which cells the player has explored.                      |
| `PLAYER_PRISONERS_OFFSET`       | `0x54d` | 10 × 6 bytes       | The prisoners.                                            |
| `PLAYER_BATTLE_SCORE_OFFSET`    | `0x589` | signed, 16 bits    | The battle score.                                         |
| `PLAYER_QUEEN_MOOD_OFFSET`      | `0x58b` | signed, 8 bits     | The mood of the queen. `-1` means that there is no queen. |
| `PLAYER_QUEEN_PORTRAIT_OFFSET`  | `0x58c` | unsigned, 8 bits   | The portrait of the queen.                                |
| `PLAYER_QUEEN_NEXT_TURN_OFFSET` | `0x58d` | unsigned, 16 bits  | The turn in which the queen acts next.                    |

A name of 11 characters fills its field and has no NUL at the end. The bytes
behind a shorter name are leftovers, and they have to stay when a save is
written back, or the file is no longer the same.

The fields of an unused slot contain random leftovers from the memory of the
game. They are harmless, but they mean nothing.

These constants describe which cells a player has explored:

| Constant                | Value   | Meaning                                  |
| ----------------------- | ------- | ---------------------------------------- |
| `PLAYER_VISIBLE_SIZE`   | `0x514` | The size of the whole field, 1300 bytes. |
| `PLAYER_VISIBLE_STRIDE` | `13`    | The bytes for one column.                |

Each cell is one bit. The 100 cells of a column need 100 bits, which is 13 bytes
with four bits to spare. The cell at `x`, `y` is bit `y & 7` of the byte at:

```ts
PLAYER_VISIBLE_OFFSET + x * PLAYER_VISIBLE_STRIDE + (y >> 3);
```

For computer players every bit is set, because the game shows them the whole map
from the start.

These constants describe the prisoners of a player:

| Constant                | Value  | Meaning                                            |
| ----------------------- | ------ | -------------------------------------------------- |
| `PRISONER_SIZE`         | `6`    | The size of one prisoner.                          |
| `PRISONER_COUNT`        | `10`   | The number of slots for each player.               |
| `PRISONER_TYPE_OFFSET`  | `0x00` | Signed, 8 bits. `NO_PRISONER` marks an empty slot. |
| `PRISONER_OWNER_OFFSET` | `0x01` | Unsigned, 8 bits.                                  |
| `PRISONER_X_OFFSET`     | `0x02` | Signed, 16 bits.                                   |
| `PRISONER_Y_OFFSET`     | `0x04` | Signed, 16 bits.                                   |

The offsets are counted from the start of the slot. The fields are described in
[`Prisoner`](./types/prisoner.md).

The turn state and the options follow the players:

| Constant                | Value     | Meaning                                                                                                            |
| ----------------------- | --------- | ------------------------------------------------------------------------------------------------------------------ |
| `CURRENT_PLAYER_OFFSET` | `0x23ec3` | Signed, 32 bits. The player whose turn it is.                                                                      |
| `VIEW_PLAYER_OFFSET`    | `0x23ec7` | Signed, 32 bits. The player whose view the screen shows, see [`TurnState`](./types/turn-state.md).                 |
| `OPTIONS_OFFSET`        | `0x23ecb` | The options of this game, stored like in `OPTIONS.CFG`, see [the options cfg constants](../options-cfg/consts.md). |

Then come the units and the buildings:

| Constant           | Value     | Meaning                              |
| ------------------ | --------- | ------------------------------------ |
| `UNITS_OFFSET`     | `0x23ee6` | Where the units start.               |
| `UNIT_SIZE`        | `0x2d5`   | The size of one unit, 725 bytes.     |
| `UNIT_COUNT`       | `500`     | The number of units.                 |
| `BUILDINGS_OFFSET` | `0x7c6ea` | Where the buildings start.           |
| `BUILDING_SIZE`    | `0x1d3`   | The size of one building, 467 bytes. |
| `BUILDING_COUNT`   | `100`     | The number of buildings.             |

This library does not decode units and buildings, their layout is documented
elsewhere. Their bytes are passed on as they are, so a save that is read and
written again contains exactly the same units and buildings. The constants only
say where they are.

The next region is a grid that says what stands on each cell:

| Constant                  | Value     | Meaning                                         |
| ------------------------- | --------- | ----------------------------------------------- |
| `OCCUPANCY_OFFSET`        | `0x87d56` | Where the grid starts.                          |
| `OCCUPANCY_STRIDE`        | `200`     | The size of one column: 100 cells of two bytes. |
| `OCCUPANCY_BUILDING_FLAG` | `0x8000`  | What is added to the number of a building.      |

The entry for `x`, `y` is a signed 16-bit number at
`OCCUPANCY_OFFSET + x * OCCUPANCY_STRIDE + y * 2`. Its sign tells the cases
apart:

| Entry                     | Meaning                                            |
| ------------------------- | -------------------------------------------------- |
| `0` or more               | A unit. The entry is its number.                   |
| `-1`                      | Nothing, this is `NO_OCCUPANT`.                    |
| any other negative number | A building. Its number is the entry plus `0x8000`. |

The game builds this grid from the units and buildings, so there is no need to
ever write it.

Another grid says which traps each player knows:

| Constant            | Value     | Meaning                                        |
| ------------------- | --------- | ---------------------------------------------- |
| `TRAP_KNOWN_OFFSET` | `0x8cb76` | Where the grid starts.                         |
| `TRAP_KNOWN_STRIDE` | `100`     | The size of one column: 100 cells of one byte. |

The byte for `x`, `y` is at `TRAP_KNOWN_OFFSET + x * TRAP_KNOWN_STRIDE + y`.
Each player has one bit in it. If bit number `player` is set, that player knows
the trap on this cell. For the others it stays hidden.

The last region is the harbour:

| Constant              | Value     | Field in [`PortState`](./types/port-state.md) |
| --------------------- | --------- | --------------------------------------------- |
| `PORT_OFFSET`         | `0x8f286` | The start of the harbour.                     |
| `PORT_X_OFFSET`       | `0x00`    | `x`                                           |
| `PORT_Y_OFFSET`       | `0x04`    | `y`                                           |
| `PORT_ARRIVAL_OFFSET` | `0x08`    | `arrivalTurn`                                 |
| `PORT_EXISTS_OFFSET`  | `0x0c`    | `exists`                                      |
| `PORT_SUPPLY_OFFSET`  | `0x10`    | `supply`                                      |
| `PORT_SHIP_OFFSET`    | `0x14`    | `shipPresent`                                 |

All fields are signed 32-bit numbers. Their offsets are counted from
`PORT_OFFSET`.

Four constants stand for "nothing here":

| Constant      | Value | Where it is found                                                   |
| ------------- | ----- | ------------------------------------------------------------------- |
| `NO_MISSION`  | `-1`  | In `mission`, when the game is not part of a campaign.              |
| `NO_CASTLE`   | `-1`  | At `PLAYER_MAIN_CASTLE_OFFSET`, when the player has no main castle. |
| `NO_PRISONER` | `-1`  | In the type of a prisoner, when the slot is empty.                  |
| `NO_OCCUPANT` | `-1`  | In the grid of what stands on a cell, when the cell is empty.       |

They only work when the field is read as a **signed** number. Read as unsigned,
`-1` turns into 255, 65535 or 4294967295, depending on the size of the field.

A save is never decoded as a whole. A function that needs one piece of the world
reads it at its offset, and a function that changes one piece writes only those
bytes into a copy. Everything else stays exactly as the game wrote it, including
the parts that are not decoded.
