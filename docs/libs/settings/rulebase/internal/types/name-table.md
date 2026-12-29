# `NameTable`

A list of names from a rule base, and where their table ends.

| Field   | Type                | Meaning                                                                     |
| ------- | ------------------- | --------------------------------------------------------------------------- |
| `names` | `readonly string[]` | The names in the order of the file, without the NUL at the end.             |
| `count` | `number`            | How many names the table says it has.                                       |
| `end`   | `number`            | The offset of the first byte behind the table. The next table starts there. |

In the file the table is stored like this:

| Bytes  | Content                                                                    |
| ------ | -------------------------------------------------------------------------- |
| 4      | The number of names.                                                       |
| 4      | The size of all the names together, in bytes.                              |
| varies | The names, one after another. Each one ends with a NUL, also the last one. |

The text is split at every NUL. Because the last name has a NUL too, the split
leaves one empty piece at the end, and that piece is dropped. An empty piece in
the **middle** is kept. It is a real name, because CLIPS can hold an empty text.

The names are found by their NULs and not with `count`. The two can therefore be
compared to check that a table was read correctly.

Two tables of a rule base have this shape:

- the functions that the rules call,
- the symbols, which also contain the texts, the names of instances and the
  names of global variables.

They become `functions` and `symbols` in [`RuleBase`](../../types/rule-base.md).
