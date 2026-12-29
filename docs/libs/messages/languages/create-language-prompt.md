# `createLanguagePrompt`

Gives the lines of the question which language to use.

```ts
createLanguagePrompt(): readonly string[]
```

| Name    | Description                                                |
| ------- | ---------------------------------------------------------- |
| returns | Three lines: the question, and one line for each language. |

The function returns a fixed list of lines. The question has to be asked in
**both** languages, because it is asked before the answer is known. English and
Polish therefore share the first line, and each language in the list is written
in its own language: a user who only reads Polish looks for `Polski` and not for
`Polish`.

The function does not print anything and does not read the answer. The caller
decides where the lines go, which also makes them easy to test.

The question is asked at the beginning of a run, after the legal note was
accepted and before anything else is printed. From then on the program only
speaks the language that was chosen. The answer stands for one of
[the language constants](./consts.md).

For example:

```ts
createLanguagePrompt();
// Choose a language / Wybierz język:
//   1) English
//   2) Polski
```
