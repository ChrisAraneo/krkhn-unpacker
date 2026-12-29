# `toBytesFromBase64`

Turns base64 text back into the bytes it stands for.

```ts
toBytesFromBase64(text: string): Uint8Array
```

| Name    | Description                                     |
| ------- | ----------------------------------------------- |
| `text`  | Base64 text.                                    |
| returns | The decoded bytes, in a new plain `Uint8Array`. |

`Buffer.from(text, 'base64')` decodes the text, and `new Uint8Array(...)` copies
the bytes into a plain array so the caller does not get a `Buffer`.

**The decoder never throws.** It skips characters that do not belong to base64,
does not need the `=` at the end, and also accepts the `-` and `_` of the
URL-safe alphabet. Damaged text therefore gives wrong or missing bytes and not
an error. When the length of the result matters, the caller has to check it.

The function is used when edited resources are packed back into the game. It
reads the raw bytes that [`toBase64FromBytes`](./to-base64-from-bytes.md) stored
in a JSON file during unpacking.

Unusual inputs give these results:

| Input                                                     | Result            |
| --------------------------------------------------------- | ----------------- |
| An empty text                                             | An empty array.   |
| Text with spaces, line breaks or other foreign characters | They are ignored. |

For example:

```ts
toBytesFromBase64('bGxycw=='); // [0x6c, 0x6c, 0x72, 0x73]
toBytesFromBase64('bGxy cw'); // [0x6c, 0x6c, 0x72, 0x73] (still readable)
```
