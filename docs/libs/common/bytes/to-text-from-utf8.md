# `toTextFromUtf8`

Reads UTF-8 bytes as text. UTF-8 is how the unpacker's own files are stored.

```ts
toTextFromUtf8(data: Uint8Array): string
```

| Name    | Description       |
| ------- | ----------------- |
| `data`  | UTF-8 bytes.      |
| returns | The decoded text. |

The bytes are wrapped in a Node.js `Buffer` that looks at the same memory, and
`toString('utf8')` decodes them. In UTF-8 a character takes one to four bytes,
so the text can have fewer characters than there are bytes.

**Invalid bytes do not throw.** Each one is replaced with the character `�`. The
original bytes cannot be recovered from the text after that.

The function is used for reading back what the unpacker wrote and a person may
have edited, such as the JSON files next to the resources, and for reading an
answer typed in the console.

It is the wrong function for the game's own files. They hold one byte a
character, which is what [`toTextFromBytes`](./to-text-from-bytes.md) is for.

[`toUtf8Bytes`](./to-utf8-bytes.md) does the opposite.

Unusual inputs give these results:

| Input                          | Result                                       |
| ------------------------------ | -------------------------------------------- |
| An empty array                 | An empty text.                               |
| A byte that is not valid UTF-8 | The character `�`.                           |
| A byte order mark at the start | It stays in the text as its first character. |

For example:

```ts
toTextFromUtf8(new Uint8Array([0x4b, 0x6f, 0x74])); // 'Kot'
toTextFromUtf8(new Uint8Array([0xc5, 0xbc])); // 'ż' (one letter, two bytes)
toTextFromUtf8(new Uint8Array([0x4b, 0xff])); // 'K�'
```
