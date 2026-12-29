# `toUtf8Bytes`

Turns text into UTF-8 bytes.

```ts
toUtf8Bytes(text: string): Uint8Array
```

| Name    | Description                         |
| ------- | ----------------------------------- |
| `text`  | The text to encode.                 |
| returns | A new array with the text as UTF-8. |

`Buffer.from(text, 'utf8')` encodes the text, and `new Uint8Array(...)` copies
the result into a plain array. An ASCII character takes one byte and a Polish
letter takes two, so the array can be longer than the text.

There are two ways to turn text into bytes in this project, and they are not
interchangeable:

- The game's own files hold one byte a character.
  [`toBytesFromText`](./to-bytes-from-text.md) is for them.
- `toUtf8Bytes` is for what the unpacker writes beside those files: JSON files,
  text listings, and the lines it prints. A Polish text taken out of the game's
  executable has to survive being read by any program, and UTF-8 is what every
  program understands.

[`toTextFromUtf8`](./to-text-from-utf8.md) does the opposite.

An empty text gives an empty array.

For example:

```ts
toUtf8Bytes('Kot'); // [0x4b, 0x6f, 0x74]
toUtf8Bytes('ż'); // [0xc5, 0xbc] (one letter, two bytes)
```
