# `toTextFromBytes`

Turns bytes into text, one character for each byte.

```ts
toTextFromBytes(data: Uint8Array): string
```

| Name    | Description                                        |
| ------- | -------------------------------------------------- |
| `data`  | The bytes to convert.                              |
| returns | A text with as many characters as there are bytes. |

The bytes are wrapped in a Node.js `Buffer` that looks at the same memory, and
`toString('latin1')` turns each byte into the character with that code.

Every byte value has a character, so nothing is lost:
[`toBytesFromText`](./to-bytes-from-text.md) gives back exactly the same bytes.
The letters above code 127 may not be the ones the author of the file had in
mind, because old files often use another code page. The bytes behind them are
still right.

The function is for text inside the game's own files, which hold one byte a
character: the marker at the start of a file, the name of an archive entry, a
path in the installer's configuration.

It converts every byte it is given. A text field that ends at a NUL byte has to
be cut there first, or the NUL and everything after it end up in the text.

For files that the unpacker wrote itself use
[`toTextFromUtf8`](./to-text-from-utf8.md).

An empty array gives an empty text.

For example:

```ts
toTextFromBytes(new Uint8Array([0x6c, 0x6c, 0x72, 0x73])); // 'llrs'
toTextFromBytes(new Uint8Array([0xa2])); // '¢'
```
