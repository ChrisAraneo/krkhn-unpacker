# `formatHexText`

Writes a number in hexadecimal, with zeros in front to reach a given width.

```ts
formatHexText(value: number, width: number): string
```

| Name    | Description                                                            |
| ------- | ---------------------------------------------------------------------- |
| `value` | The number to write. It should be a whole number that is not negative. |
| `width` | The smallest number of digits in the result.                           |
| returns | The digits in lower case, without a `0x` in front.                     |

`value.toString(HEX_RADIX)` gives the digits. `HEX_RADIX` is a constant in the
same file with the value `16`, the base of hexadecimal numbers. `padStart` then
adds `PAD_CHARACTER`, a `0`, on the left until the text is `width` characters
long.

The width is a minimum. A number that needs more digits is written in full and
never cut, because a cut number would be a different number.

The function is used where hexadecimal numbers have to line up or form a name of
a fixed length: the address of a text in the game's executable, written with six
digits, or the short code that identifies a palette, which is a two-digit and a
four-digit number written one after the other.

Unusual inputs give these results:

| Input                                  | Result                                                                  |
| -------------------------------------- | ----------------------------------------------------------------------- |
| A number with more digits than `width` | All of its digits.                                                      |
| A negative number                      | Not supported. The minus sign ends up between the zeros and the digits. |

For example:

```ts
formatHexText(0x48, 4); // '0048'
formatHexText(0, 2); // '00'
formatHexText(0x12345, 4); // '12345' (longer than the width)
```
