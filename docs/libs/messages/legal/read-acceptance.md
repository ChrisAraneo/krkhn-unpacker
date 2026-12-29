# `readAcceptance`

Tells whether an answer accepts the legal note.

```ts
readAcceptance(answer: string | undefined): boolean
```

| Name     | Description                                                    |
| -------- | -------------------------------------------------------------- |
| `answer` | What the user typed. `undefined` counts as an empty answer.    |
| returns  | `true` only when the answer is a clear yes, otherwise `false`. |

The answer is read in three steps:

1. A missing answer is replaced with an empty text.
2. Spaces around the answer are removed and capital letters become small ones.
3. The answer is `true` when what is left is `yes`, `y`, `tak` or `t`.
   Everything else is `false`.

**An empty line does not accept the note.** A user who presses Enter to get past
a prompt has not read the note, so that cannot count as an agreement.

The function is used once in every run, right after
[the question whether the user accepts the note](./create-acceptance-prompt.md).
When the result is `false`, the program stops before it has read or written
anything.

[`readYesNo`](../answers/read-yes-no.md) is not used here, because it knows a
third result for answers it does not understand, and the question is then asked
again. The legal note leaves no room for that. It is either accepted or it is
not, and an unclear answer is not an acceptance.

For example:

```ts
readAcceptance(' Yes '); // true
readAcceptance('tak'); // true
readAcceptance('nie'); // false
readAcceptance('yes please'); // false (not one of the four words)
readAcceptance(''); // false
```
