# `cloneBytes`

Makes an independent copy of a byte array.

```ts
cloneBytes(data: Uint8Array): Uint8Array
```

| Name    | Description                                              |
| ------- | -------------------------------------------------------- |
| `data`  | The bytes to copy. They are read, never changed.         |
| returns | A new array with the same bytes, held in its own memory. |

`Uint8Array.from(data)` creates a new array and copies every byte into it. The
copy has its own buffer, so a change in the copy never shows up in the original,
and a change in the original never shows up in the copy.

The result is always a plain `Uint8Array` that is exactly as long as the input.
This also holds when the input is a Node.js `Buffer`, or a small view of a large
file made with [`sliceBytes`](./slice-bytes.md).

It is used in three situations:

- **Before bytes are changed.** Functions in this project do not modify their
  input. To change something, the bytes are cloned first and the change is
  written into the clone. A list of [`BytePatch`](./types/byte-patch.md) objects
  is applied this way.
- **When a parsed file keeps its original bytes.** Some parsed objects carry the
  raw file next to the fields that were read from it, for example `data` in
  [`RuleBase`](../../settings/rulebase/types/rule-base.md) and
  [`InstallConfig`](../../settings/install-cfg/types/install-config.md). The
  copy protects them from later changes to the array the caller passed in.
- **When a video frame is decoded.** A frame only stores what changed since the
  frame before it, so the previous picture is cloned and the changes are drawn
  on the clone.

An empty input gives a new empty array.

For example:

```ts
const original = new Uint8Array([1, 2, 3]);
const copy = cloneBytes(original);

copy.set([9], 0);

copy; // [9, 2, 3]
original; // [1, 2, 3]
```
