# `readYesNo`

Tells whether an answer means yes, no, or neither, in English or in Polish.

```ts
readYesNo(answer: string | undefined): boolean | undefined
```

| Name     | Description                                                    |
| -------- | -------------------------------------------------------------- |
| `answer` | What the user typed. `undefined` counts as an empty answer.    |
| returns  | `true` for yes, `false` for no, `undefined` for anything else. |

The answer is read in three steps:

1. A missing answer is replaced with an empty text.
2. Spaces around the answer are removed and capital letters become small ones.
3. What is left is compared with the words below. The whole answer has to match,
   so `yes please` is not a yes.

| Result      | Words                  |
| ----------- | ---------------------- |
| `true`      | `yes`, `y`, `tak`, `t` |
| `false`     | `no`, `n`, `nie`       |
| `undefined` | everything else        |

The words of both languages are always accepted, whichever language the program
is speaking.

The function is used after every question that takes a yes or a no. The third
result is what makes it useful there: `undefined` means that the answer was not
understood, and the question is asked again.

**An empty line is also neither yes nor no.** A question shows in brackets what
it will keep when the user just presses Enter. Keeping that value is the job of
the code that asked the question, because `readYesNo` does not know what was
offered. The caller has to deal with an empty line itself.

For the legal note use [`readAcceptance`](../legal/read-acceptance.md). It is
stricter and treats everything that is not a yes as a no.

For example:

```ts
readYesNo('TAK'); // true
readYesNo('  no  '); // false
readYesNo('maybe'); // undefined
readYesNo(''); // undefined
```
