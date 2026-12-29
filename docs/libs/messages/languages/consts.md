# Language constants

The two languages the program speaks, and the line it draws around the legal
note.

| Constant           | Value      | Meaning                                          |
| ------------------ | ---------- | ------------------------------------------------ |
| `LANGUAGE_ENGLISH` | `'en'`     | The code for English.                            |
| `LANGUAGE_POLISH`  | `'pl'`     | The code for Polish.                             |
| `LANGUAGE_RULE`    | 74 hyphens | A horizontal line that separates blocks of text. |

- **The codes** stand for a language everywhere in the program: as the result of
  the language question, and to pick the texts that are printed after it. They
  are the usual two-letter ISO 639-1 codes. Use the constants and not the plain
  text, so that a typing mistake is found by the compiler.
- **The line** is printed above, between and below the two versions of the legal
  note, see [`LEGAL_NOTE_ENGLISH`](../legal/english-note.md) and
  [`LEGAL_NOTE_POLISH`](../legal/polish-note.md). It is 74 characters long,
  which is the length of the longest line of the note. Keep that in mind when
  the note is edited.
