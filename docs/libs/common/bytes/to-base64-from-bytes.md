# `toBase64FromBytes`

Turns bytes into base64 text.

```ts
toBase64FromBytes(data: Uint8Array): string
```

| Name    | Description               |
| ------- | ------------------------- |
| `data`  | The bytes to encode.      |
| returns | The bytes as base64 text. |

The bytes are wrapped in a Node.js `Buffer` that looks at the same memory, and
`toString('base64')` encodes them. Every 3 bytes become 4 letters, so the text
is about a third longer than the data. One or two `=` at the end fill up the
last group.

The offset and the length of `data` are passed to the `Buffer`. When `data` is a
view of a larger array, only the bytes of the view are encoded.

The function is used for storing raw bytes in a JSON file. JSON can only hold
text, but some bytes have to survive unpacking and packing even though they mean
nothing to a reader. Examples are the 16 bytes behind the name of a save, or the
installer's configuration file as it was found. They are written as base64 next
to the readable fields, and [`toBytesFromBase64`](./to-bytes-from-base64.md)
reads them back.

An empty array gives an empty text.

For example:

```ts
toBase64FromBytes(new Uint8Array([0x6c, 0x6c, 0x72, 0x73])); // 'bGxycw=='
```
