# `getByte`

Reads one byte at an offset. Gives `0` when there is no byte there.

```ts
getByte(data: Uint8Array, offset: number): number
```

| Name     | Description                                 |
| -------- | ------------------------------------------- |
| `data`   | The bytes to read from.                     |
| `offset` | The position of the byte, counted from `0`. |
| returns  | A number from `0` to `255`.                 |

Reading a `Uint8Array` outside its bounds does not throw, it gives `undefined`.
`data[offset] ?? 0` replaces that `undefined` with `0`, so the result is always
a number.

A byte that is missing and a byte that really is `0` look the same to the
caller. Code that has to tell them apart must check the length of the data
itself.

`getByte` is the lowest level of reading, and larger numbers are built on top of
it. [`getDoubleWord`](./get-double-word.md) is four calls of `getByte`.

It is called directly for fields that are a single byte: the flags of a video
header, the two speeds in
[`GameOptions`](../../settings/options-cfg/types/game-options.md), or the length
in front of a bitmap in the rule base.

The `0` for a missing byte keeps parsing predictable when a file is cut short.
No `undefined` or `NaN` gets into later calculations, and nothing throws halfway
through a file. It is a safety net and not a way to detect a broken file. For
that, a parser checks the size or the first bytes of the file before it reads
the fields.

Unusual inputs give these results:

| Input                    | Result |
| ------------------------ | ------ |
| `offset` is past the end | `0`    |
| `offset` is negative     | `0`    |
| `data` is empty          | `0`    |

For example:

```ts
const data = new Uint8Array([0x00, 0x7f, 0xff]);

getByte(data, 1); // 0x7f
getByte(data, 2); // 0xff
getByte(data, 9); // 0 (past the end)
```
