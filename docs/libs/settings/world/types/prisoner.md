# `Prisoner`

A captured commander on the way to a castle.

| Field    | Stored as            | Meaning                                                       |
| -------- | -------------------- | ------------------------------------------------------------- |
| `type`   | signed, 8 bits       | The type of the commander. `-1` means that the slot is empty. |
| `owner`  | unsigned, 8 bits     | The owner.                                                    |
| `x`, `y` | signed, 16 bits each | The cell on the map.                                          |

Every player has ten slots for prisoners, and an empty one has the type `-1`.
The game reads the byte as a signed number and compares it with `-1`, so `type`
has to be signed as well. Read as unsigned, an empty slot would look like a
commander of type 255, and that type does not exist.

This also matters when prisoners are written. A free slot has to be filled with
the type `-1` and not with zeros. Zeros would be a commander of type 0 who
stands in the top left corner of the map.

Prisoners are the entries of the prisoner list in a player's record. The list is
read from a save and written into JSON when the save is unpacked, and it goes
the other way when the save is packed.

The offsets are listed in [the world constants](../consts.md).

For example:

```ts
const emptySlot: Prisoner = { type: NO_PRISONER, owner: 0, x: 0, y: 0 };
```
