# `createAcceptancePrompt`

Gives the lines that ask the user to accept the legal note.

```ts
createAcceptancePrompt(): readonly string[]
```

| Name    | Description                                                                       |
| ------- | --------------------------------------------------------------------------------- |
| returns | Two lines that say the same thing, the first in English and the second in Polish. |

The function returns a fixed list of lines. They are in both languages for the
same reason the note itself is printed in both: at this point the user has not
chosen a language yet, and everybody should be able to read what they are asked
to accept.

The function does not print anything and does not read the answer.

The question is asked in every run, right after the legal note
([English](./english-note.md), [Polish](./polish-note.md)) and before the
program goes on. The answer is read with
[`readAcceptance`](./read-acceptance.md). Everything except a clear yes stops
the program.

For example:

```ts
createAcceptancePrompt();
// Type yes to accept and go on, anything else to stop.
// Wpisz tak, aby zaakceptować i kontynuować; cokolwiek innego przerwie pracę.
```
