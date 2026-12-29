# `createFilledBytes`

Creates a byte array of a given length with the same value in every position.

```ts
createFilledBytes(count: number, value: number): Uint8Array
```

| Name    | Description                                                         |
| ------- | ------------------------------------------------------------------- |
| `count` | The length of the new array, in bytes.                              |
| `value` | The byte to put in every position. Only its lowest 8 bits are kept. |
| returns | A new array of `count` bytes.                                       |

`new Uint8Array(count)` allocates `count` bytes, all of them zero.
`.fill(value)` then writes `value` into every position and returns the same
array, so nothing is copied.

The function is used whenever something needs a blank area of a known size to
start from:

- **A picture that is painted later.** A sheet of sprites starts as an area
  filled with colour index 0, which is the transparent one. The first frame of a
  video is drawn on a picture where every pixel is 0.
- **A file of a fixed size with no original behind it.** An installer
  configuration made from nothing starts as 157 zero bytes, see
  [the install cfg constants](../../settings/install-cfg/consts.md).
- **Test data.** Specs use it to build small fake files.

The usual filler is `NUL_BYTE` from [the byte and word constants](./consts.md).

Unusual inputs give these results:

| Input                               | Result                                                            |
| ----------------------------------- | ----------------------------------------------------------------- |
| `count` is `0`                      | An empty array.                                                   |
| `value` is above `255` or below `0` | The value wraps around: `256` becomes `0` and `-1` becomes `255`. |
| `count` is negative                 | Throws a `RangeError`.                                            |

For example:

```ts
createFilledBytes(3, 0xff); // [255, 255, 255]
createFilledBytes(2, 256); // [0, 0] (256 does not fit in a byte)
```
