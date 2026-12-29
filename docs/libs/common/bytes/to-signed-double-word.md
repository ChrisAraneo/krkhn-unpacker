# `toSignedDoubleWord`

Reads an unsigned 32-bit number as a signed one.

```ts
toSignedDoubleWord(doubleWord: number): number
```

| Name         | Description                                                            |
| ------------ | ---------------------------------------------------------------------- |
| `doubleWord` | A 32-bit number, usually from [`getDoubleWord`](./get-double-word.md). |
| returns      | The same 32 bits as a number from `-2147483648` to `2147483647`.       |

`doubleWord | 0` looks like it does nothing, and for the bits that is true. But
every bitwise operator in JavaScript first converts its operands to signed
32-bit integers. The conversion is the whole effect.

Numbers up to `0x7fffffff` stay the same. From `0x80000000` up the highest bit
counts as the sign, and the result is the number minus 2<sup>32</sup>.

The function is used for fields that the game stores as signed numbers.
[`getDoubleWord`](./get-double-word.md) always gives an unsigned number, so a
stored `-1` arrives as `4294967295`. Several fields use `-1` for "nothing here":
the mission of a game that is not a campaign, or the position of a harbour on a
map that has none. See [the world constants](../../settings/world/consts.md).

Unusual inputs give these results:

| Input                                 | Result                            |
| ------------------------------------- | --------------------------------- |
| A number that does not fit in 32 bits | Only its lowest 32 bits are used. |
| A number with a fraction              | The fraction is dropped.          |

For example:

```ts
toSignedDoubleWord(1299); // 1299
toSignedDoubleWord(0x7fffffff); // 2147483647
toSignedDoubleWord(0x80000000); // -2147483648
toSignedDoubleWord(0xffffffff); // -1
```
