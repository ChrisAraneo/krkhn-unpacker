# `formatMessage`

Fills in the `{name}` places of a message.

```ts
formatMessage(
  message: string,
  values: Readonly<Record<string, string | number>>,
): string
```

| Name      | Description                                                |
| --------- | ---------------------------------------------------------- |
| `message` | A text with places to fill in, such as `Unpacking {game}`. |
| `values`  | The values, by the name of their place.                    |
| returns   | The message with the values in it.                         |

`toPairs` turns the values into a list of names and values. `reduce` goes
through that list and starts with the message. In each step it replaces `{name}`
with the value and passes the new text on to the next step.

**A place without a value is left as it is.** If the code passes the wrong
values, the user sees `{game}` in the output. That shows that something is
wrong, while an empty space would hide it.

The function is used for every message that contains a value: a path, a number
of files, a size. The messages themselves are described by
[`UnpackMessages`](./types/unpack-messages.md),
[`PackMessages`](./types/pack-messages.md),
[`ProblemMessages`](./types/problem-messages.md) and
[`QuestionMessages`](./types/question-messages.md). The names of the places are
the same in both languages, so the code that fills them in does not need to know
which language it is.

Unusual inputs give these results:

| Input                                                               | Result                                                                                                                                                                               |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| A value that no place asks for                                      | It is ignored.                                                                                                                                                                       |
| The same place twice in one message                                 | Only the first one is filled in.                                                                                                                                                     |
| A value that contains the place of a **later** value, such as `{b}` | Only the first `{b}` in the text is filled in, and that can be the one inside the value instead of the real one.                                                                     |
| A value with `$$` or `$&` in it                                     | `$$` becomes `$`, and `$&` becomes the place itself, because JavaScript gives them a special meaning in a replacement. An ordinary path with a `$`, like `C:\$Recycle.Bin`, is safe. |

For example:

```ts
formatMessage('{entries} entries', { entries: 801 }); // '801 entries'
formatMessage('Unpacking {game}', {}); // 'Unpacking {game}'
formatMessage('{a} and {a}', { a: 'x' }); // 'x and {a}'
```
