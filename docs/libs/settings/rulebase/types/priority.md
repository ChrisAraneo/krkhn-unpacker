# `Priority`

One line of `STRATEG/PRIOR`: a type of object and how much it is worth as a
target.

| Field    | Type     | Meaning                                                                                                                                                  |
| -------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `type`   | `number` | The id of a type of object.                                                                                                                              |
| `weight` | `number` | The weight that the scoring of targets was meant to give this type. It can have a fraction. The scoring is part of the game itself and not of the rules. |

`PRIOR` is a text file with one entry on each line: the type, the weight and a
comment that starts with `;;;`.

```text
2 20.0    ;;; a comment
```

To read a line, everything from `;;;` on is removed and the rest is split at its
spaces. The first two parts have to be numbers. A line without two numbers, such
as an empty one, is not an entry and is skipped.

The file is read when the AI files of the game are unpacked. The entries are a
list **for reading only**, for two reasons:

- The game never manages to open the file, because the path in its executable is
  wrong. The weights have no effect. This is why the scoring was only _meant_ to
  use them.
- The comments are not part of an entry. Writing the file from the entries would
  lose them, so the original text is written back.

`PRIORITY_COMMENT` is described in [the rule base constants](../consts.md).

For example:

```ts
const priority: Priority = { type: 2, weight: 20 };
```
