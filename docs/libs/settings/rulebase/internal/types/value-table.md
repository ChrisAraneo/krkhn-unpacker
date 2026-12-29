# `ValueTable`

A list of numbers from a rule base, and where their table ends.

| Field    | Type                | Meaning                                                                     |
| -------- | ------------------- | --------------------------------------------------------------------------- |
| `values` | `readonly number[]` | The numbers in the order of the file.                                       |
| `end`    | `number`            | The offset of the first byte behind the table. The next table starts there. |

A table starts with the number of its items in four bytes. The items follow
directly. There is no size in bytes like in a [`NameTable`](./name-table.md),
because all the items are equally long and the size can be calculated:

`end` = start of the table + 4 + number of items × size of an item

Two tables of a rule base have this shape. One type is enough for both, because
JavaScript has only one type for numbers.

| Table      | Size of an item | Stored as                                                                                                    |
| ---------- | --------------- | ------------------------------------------------------------------------------------------------------------ |
| `floats`   | 8 bytes         | A 64-bit floating-point number.                                                                              |
| `integers` | 4 bytes         | A **signed** whole number. The rules use `-1` for "nobody", and read as unsigned it would become 4294967295. |

They become `floats` and `integers` in [`RuleBase`](../../types/rule-base.md).
