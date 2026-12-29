# `toBytesFromText`

Turns text into bytes, one byte for each character.

```ts
toBytesFromText(text: string): Uint8Array
```

| Name    | Description                                   |
| ------- | --------------------------------------------- |
| `text`  | The text to convert.                          |
| returns | A new array with one byte for each character. |

`Buffer.from(text, 'latin1')` takes the lowest byte of every character code, and
`new Uint8Array(...)` copies the result into a plain array.

In Latin-1 the character code **is** the byte value, so characters with codes
from `0` to `255` are converted exactly. A character with a higher code loses
its upper part without any error. The Polish letter `ż` has the code `0x17c` and
ends up as `0x7c`, which is the character `|`.

The function is for text inside the game's own files, which hold one byte a
character: markers such as `llrs` or `RIFF`, the names of files in an archive,
the paths in the installer's configuration, the name of a save.

For files that the unpacker writes next to the game's resources use
[`toUtf8Bytes`](./to-utf8-bytes.md), which keeps every letter.

[`toTextFromBytes`](./to-text-from-bytes.md) does the opposite.

Unusual inputs give these results:

| Input                               | Result                                               |
| ----------------------------------- | ---------------------------------------------------- |
| An empty text                       | An empty array.                                      |
| A character with a code above `255` | Only its lowest byte is kept, so the letter is lost. |

For example:

```ts
toBytesFromText('llrs'); // [0x6c, 0x6c, 0x72, 0x73]
toBytesFromText('ż'); // [0x7c] (the letter is lost)
```
