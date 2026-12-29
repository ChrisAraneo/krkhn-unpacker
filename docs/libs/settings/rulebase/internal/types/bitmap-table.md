# `BitmapTable`

The bitmaps of a rule base, and where their table ends.

A bitmap is not a picture here. It is a small block of raw bits that CLIPS keeps
for its compiled rules.

| Field     | Type                    | Meaning                                                           |
| --------- | ----------------------- | ----------------------------------------------------------------- |
| `bitmaps` | `readonly Uint8Array[]` | The bitmaps in the order of the file, without their length bytes. |
| `end`     | `number`                | The offset of the first byte behind the table.                    |

In the file the table is stored like this:

| Bytes  | Content                                                     |
| ------ | ----------------------------------------------------------- |
| 4      | The number of bitmaps.                                      |
| 4      | The size of everything that follows, in bytes.              |
| varies | The bitmaps. Each one is a length byte and that many bytes. |

The bitmaps are collected one after another with a
[`BitmapScan`](./bitmap-scan.md). `end` does not come from that walk. It is
calculated from the size at the start of the table.

The table is the last of the five tables in a rule base. `end` leads to the
number of expressions, which is stored right behind the table and becomes
`expressionCount` in [`RuleBase`](../../types/rule-base.md). When that number is
right, all the tables in front of it were read correctly.
