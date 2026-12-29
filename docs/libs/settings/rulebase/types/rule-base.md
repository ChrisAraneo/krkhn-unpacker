# `RuleBase`

A readable list of what is in the rule base of the computer players.

The rule base is a CLIPS `bsave` image. This type holds the tables at the front
of it. Together they name every function that the rules call, every symbol, text
and global variable they mention, and every number they contain.

| Field             | Type                    | Meaning                                                               |
| ----------------- | ----------------------- | --------------------------------------------------------------------- |
| `data`            | `Uint8Array`            | The image itself, as it was read.                                     |
| `version`         | `string`                | The version of the format, for example `V6.00`.                       |
| `functions`       | `readonly string[]`     | The functions that the rules call.                                    |
| `symbols`         | `readonly string[]`     | The symbols, texts, names of instances and names of global variables. |
| `floats`          | `readonly number[]`     | The floating-point numbers.                                           |
| `integers`        | `readonly number[]`     | The whole numbers.                                                    |
| `bitmaps`         | `readonly Uint8Array[]` | Raw bits that belong to the compiled rules. They are not pictures.    |
| `expressionCount` | `number`                | How many expressions the image contains.                              |

The type is used in both directions:

- **Unpacking.** The lists are written into a text file for people who want to
  understand the AI.
- **Packing.** Only `data` is written back. Nothing is rebuilt from the lists,
  so **a change in them has no effect on the game**. There is no program that
  could write the compiled rules again.

The image is checked by its first nine bytes. Then the five tables are read in
the order of the file, each one from the place where the table before it ended.
`expressionCount` is the number right behind the last table. The layout is
described in [the rule base constants](../consts.md).

`data` is a copy, so later changes to the array that was read do not affect it.
