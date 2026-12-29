# Byte and word constants

Names for the numbers that keep coming back when binary data is read or written:
how many bits and bytes a value takes, and the masks that cut a number down to
that size.

In this project a **byte** is 8 bits, a **word** is 16 bits and a **double
word** is 32 bits. A **double** is something else: a 64-bit floating-point
number.

| Constant            | Value    | Meaning                                                                                                           |
| ------------------- | -------- | ----------------------------------------------------------------------------------------------------------------- |
| `BYTE_BITS`         | `8`      | Bits in a byte. This is how far a byte is shifted when bytes are joined into a larger number or split out of one. |
| `WORD_BITS`         | `16`     | Bits in a word.                                                                                                   |
| `BYTE_MASK`         | `0xff`   | Keeps the lowest 8 bits of a number, so `value & BYTE_MASK` is its low byte.                                      |
| `WORD_MASK`         | `0xffff` | Keeps the lowest 16 bits of a number.                                                                             |
| `WORD_BYTES`        | `2`      | Bytes in a word, so also the distance between two items in a table of words.                                      |
| `DOUBLE_WORD_BYTES` | `4`      | Bytes in a double word, so also the distance between two items in a table of double words.                        |
| `DOUBLE_BYTES`      | `8`      | Bytes in a double. Do not mix it up with `DOUBLE_WORD_BYTES`.                                                     |
| `NUL_BYTE`          | `0`      | The zero byte. It marks the end of a text in the game's files, and it is the filler for empty space.              |

They are used for these tasks:

- **Joining bytes into a number.** Each following byte is shifted `BYTE_BITS`
  further to the left. [`getDoubleWord`](./get-double-word.md) reads a 32-bit
  number like this.
- **Splitting a number into bytes.** The number is shifted right by a multiple
  of `BYTE_BITS`, and `BYTE_MASK` cuts off everything above the byte that is
  wanted.
- **Reading a signed word.** JavaScript has no 16-bit integers. Shifting a word
  left by `WORD_BITS` and back right copies its sign bit into the upper half,
  which turns `0xffff` into `-1`.
- **Walking through a table.** The item at `index` starts at
  `offset + index * WORD_BYTES`, or at the same formula with the size of another
  type.
- **Handling text fields and blank areas.** A text ends at the first `NUL_BYTE`,
  and unused bytes are filled with it.

For example:

```ts
const word = 0x1234;

word & BYTE_MASK; // 0x34 (the low byte)
(word >>> BYTE_BITS) & BYTE_MASK; // 0x12 (the high byte)
(0xffff << WORD_BITS) >> WORD_BITS; // -1 (a signed word)
```
