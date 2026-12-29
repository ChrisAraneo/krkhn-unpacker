# `getDoubleWord`

Reads four bytes as one unsigned 32-bit number, lowest byte first.

```ts
getDoubleWord(data: Uint8Array, offset: number): number
```

| Name     | Description                                  |
| -------- | -------------------------------------------- |
| `data`   | The bytes to read from.                      |
| `offset` | The position of the first of the four bytes. |
| returns  | A number from `0` to `0xffffffff`.           |

The game's files are little-endian: the byte with the lowest value comes first.
The four bytes are read with [`getByte`](./get-byte.md), each one is shifted to
its place, and `|` puts them together:

| Byte at      | Shifted left by | Fills bits |
| ------------ | --------------- | ---------- |
| `offset`     | 0               | 0 to 7     |
| `offset + 1` | 8               | 8 to 15    |
| `offset + 2` | 16              | 16 to 23   |
| `offset + 3` | 24              | 24 to 31   |

Bitwise operators in JavaScript work on **signed** 32-bit integers, so a number
with its highest bit set would come out negative. The `>>> 0` at the end turns
the result into an unsigned number.

For a field that is signed, pass the result to
[`toSignedDoubleWord`](./to-signed-double-word.md).

The function is used for sizes, counts and offsets in binary files, which are
mostly 32-bit numbers: the length of a video record, the number of names in a
rule base table, the size of the samples in a WAV file. It is also used to
compare the first four bytes of a file with a known number.

Bytes past the end of the data count as `0`, because [`getByte`](./get-byte.md)
returns `0` for them. A number that is only partly inside the data is therefore
made of the bytes that are there.

For example:

```ts
const data = new Uint8Array([0x6c, 0x6c, 0x72, 0x73, 0xd0, 0x07, 0x00, 0x00]);

getDoubleWord(data, 0); // 0x73726c6c (the text "llrs" read as a number)
getDoubleWord(data, 4); // 2000
getDoubleWord(new Uint8Array([0x00, 0x00, 0x00, 0xff]), 0); // 0xff000000 (not negative)
getDoubleWord(new Uint8Array([0x11, 0x22]), 1); // 0x22 (three bytes are missing)
```
