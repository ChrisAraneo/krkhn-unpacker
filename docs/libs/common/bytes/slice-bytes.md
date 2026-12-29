# `sliceBytes`

Gives a part of a byte array: `count` bytes that start at `offset`.

```ts
sliceBytes(data: Uint8Array, offset: number, count: number): Uint8Array
```

| Name     | Description                                 |
| -------- | ------------------------------------------- |
| `data`   | The bytes to take a part of.                |
| `offset` | The position of the first byte of the part. |
| `count`  | How many bytes to take.                     |
| returns  | A view of that part of `data`.              |

The function calls `data.subarray(offset, offset + count)`. The difference from
`subarray` is the last argument: here it is a **length** and not an end
position, because a length is what file formats store.

**Nothing is copied.** The result is a window on the same memory. That makes it
cheap for a part of any size, which matters for archives of many megabytes. It
also means that a change in `data` shows up in the part, and the other way
round. Use [`cloneBytes`](./clone-bytes.md) when an independent copy is needed.

It is used for cutting a field or a block out of a file: a text field of a fixed
length, the 768 bytes of a palette, the slice of sound in a video record, or one
file out of an archive. The part is then handed to the function that understands
it, such as [`toTextFromBytes`](./to-text-from-bytes.md).

Unusual inputs give these results:

| Input                        | Result                                                                                                         |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `count` is `0`               | An empty array.                                                                                                |
| `count` reaches past the end | Only the bytes that are there, so the result is shorter than `count`.                                          |
| `offset` is past the end     | An empty array.                                                                                                |
| `offset` is negative         | Not supported. `subarray` counts negative positions from the end, so the result is not the part you asked for. |

For example:

```ts
const data = new Uint8Array([1, 2, 3, 4, 5]);

sliceBytes(data, 1, 3); // [2, 3, 4]
sliceBytes(data, 3, 9); // [4, 5] (shorter than asked for)

const part = sliceBytes(data, 0, 2);

data.set([9], 0);

part; // [9, 2] (the same memory)
```
