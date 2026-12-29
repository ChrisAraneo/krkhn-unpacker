# `matchBytes`

Tells whether two byte arrays hold exactly the same bytes.

```ts
matchBytes(left: Uint8Array, right: Uint8Array): boolean
```

| Name            | Description                                                         |
| --------------- | ------------------------------------------------------------------- |
| `left`, `right` | The two arrays to compare. The order does not matter.               |
| returns         | `true` when the length and every byte are equal, otherwise `false`. |

The comparison has two steps:

1. The lengths are compared first. When they differ, the answer is `false` and
   no byte is looked at.
2. Otherwise `every` goes through the arrays position by position and stops at
   the first pair of bytes that differ.

The `===` operator is not enough here. For two arrays it only says whether they
are the same object, not whether their contents are equal.

The function is used for:

- **Finding out whether a file was edited.** When resources are packed back, a
  file in the unpacked folder is compared with what the unpacker writes for the
  original resource. If the bytes are the same, nobody changed the file and the
  original can go back untouched.
- **Recognising a file by its first bytes**, such as the signature of a PNG
  picture.
- **Checking a round trip.** Reading a file and writing it back without a change
  should give the same bytes.

Unusual inputs give these results:

| Input                                             | Result                                                |
| ------------------------------------------------- | ----------------------------------------------------- |
| Arrays of different lengths                       | `false`, even when one is the beginning of the other. |
| Two empty arrays                                  | `true`                                                |
| A `Buffer` and a `Uint8Array` with the same bytes | `true`                                                |

For example:

```ts
matchBytes(new Uint8Array([1, 2]), new Uint8Array([1, 2])); // true
matchBytes(new Uint8Array([1, 2]), new Uint8Array([1, 3])); // false
matchBytes(new Uint8Array([1]), new Uint8Array([1, 2])); // false
```
