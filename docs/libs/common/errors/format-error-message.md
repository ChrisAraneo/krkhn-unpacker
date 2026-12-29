# `formatErrorMessage`

Gets a readable message out of anything that was thrown.

```ts
formatErrorMessage(error: unknown): string
```

| Name    | Description                              |
| ------- | ---------------------------------------- |
| `error` | Whatever was caught.                     |
| returns | A message that can be shown to the user. |

JavaScript can throw any value and not only an `Error`, so a caught value has
the type `unknown`. The function checks what it got with `match` from
`ts-pattern`, in this order:

1. An `Error`, or any class that extends it: its `message`.
2. A string: the string itself.
3. Anything else: the fixed text `Unknown error`, which the file keeps in the
   constant `UNKNOWN_ERROR`.

The function is used where a caught error has to become a line for the user, for
example the `{reason}` in a line of
[`ProblemMessages`](../../messages/catalogue/types/problem-messages.md). The
code that prints the line does not have to know what was thrown.

The stack trace and the type of the error are left out. For debugging, look at
the error itself.

Unusual inputs give these results:

| Input                                 | Result                                         |
| ------------------------------------- | ---------------------------------------------- |
| `undefined` or `null`                 | `Unknown error`                                |
| A plain object with a `message` field | `Unknown error`, because it is not an `Error`. |
| An `Error` without a message          | An empty text.                                 |

For example:

```ts
formatErrorMessage(new Error('not an llrs archive')); // 'not an llrs archive'
formatErrorMessage('file is missing'); // 'file is missing'
formatErrorMessage({ code: 5 }); // 'Unknown error'
```
