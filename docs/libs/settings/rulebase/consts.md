# Rule base constants

Where things are at the front of the file with the rules of the computer
players.

The rules are in the folder `STRATEG`. The file is a CLIPS 6.00 `bsave` image, a
memory dump that the expert system CLIPS writes and loads, and the AI of the
game is loaded from it.

Only the tables at the front of the image are read, the so-called atom tables.
They are enough to make a readable list of what the rules mention. The rules,
joins and classes behind the tables are compiled structures and are not
decompiled. The image is written back exactly as it was read.

The image is laid out like this:

| Position | Bytes  | Content                                                 |
| -------- | ------ | ------------------------------------------------------- |
| `0x00`   | 9      | The bytes 1, 2, 3 and 4, followed by the word `CLIPS`.  |
| `0x0a`   | 6      | The version with a NUL at the end, for example `V6.00`. |
| `0x10`   | varies | The names of the functions.                             |
| next     | varies | The symbols.                                            |
| next     | varies | The floating-point numbers.                             |
| next     | varies | The whole numbers.                                      |
| next     | varies | The bitmaps.                                            |
| next     | 4      | The number of expressions.                              |

The tables follow each other directly, and there is no list of their positions.
The only way to find a table is to read the one in front of it, and this is why
every table type has a field `end`. One table read wrongly moves all the tables
behind it.

There are three kinds of tables:

| Kind    | Starts with                                                     | Type                                              |
| ------- | --------------------------------------------------------------- | ------------------------------------------------- |
| Names   | The number of items and the size in bytes.                      | [`NameTable`](./internal/types/name-table.md)     |
| Numbers | The number of items only, because all items have the same size. | [`ValueTable`](./internal/types/value-table.md)   |
| Bitmaps | The number of items and the size in bytes.                      | [`BitmapTable`](./internal/types/bitmap-table.md) |

These are the constants:

| Constant                | Value                    | Meaning                                                                                                                        |
| ----------------------- | ------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| `RULE_BASE_PREFIX`      | bytes 1 to 4 and `CLIPS` | What every image starts with.                                                                                                  |
| `PREFIX_OFFSET`         | `0x00`                   | Where the prefix is.                                                                                                           |
| `PREFIX_SIZE`           | `9`                      | How long it is.                                                                                                                |
| `VERSION_OFFSET`        | `0x0a`                   | Where the version is.                                                                                                          |
| `VERSION_SIZE`          | `6`                      | The space for the version, including its NUL.                                                                                  |
| `FUNCTION_TABLE_OFFSET` | `0x10`                   | Where the first table starts. It is the only table with a fixed position.                                                      |
| `COUNT_SIZE`            | `4`                      | The size of the number of items at the start of a table.                                                                       |
| `TABLE_HEAD_SIZE`       | `8`                      | The size of the number of items and the size in bytes together. The content of a table of names or bitmaps starts behind them. |
| `PRIORITY_COMMENT`      | `;;;`                    | Starts a comment in the text file `STRATEG/PRIOR`. It does not belong to the image, see [`Priority`](./types/priority.md).     |

When the image is read, the prefix is compared first. It is the only check there
is, and a file without it is not a rule base. Then the version is read, and
after it the tables from the first to the last. The result is a
[`RuleBase`](./types/rule-base.md).
