# `BytePatch`

One change to a file: which bytes to write, and at which offset.

| Field   | Type         | Meaning                                                                               |
| ------- | ------------ | ------------------------------------------------------------------------------------- |
| `at`    | `number`     | The offset of the first byte to overwrite, counted from the start of the file.        |
| `bytes` | `Uint8Array` | The bytes to write there. Their number is also the number of bytes that get replaced. |

Patches are used when only a few places in a file change. The code that works
out the changes does not touch the file. It returns a list of patches, and the
list is applied in one pass afterwards. A file of a megabyte is then copied
**once**, however many places in it change.

Two examples:

- Edited texts in the game's executable. The block that holds the texts is one
  patch. A text that moved adds two more for each pointer to it: one for the
  pointer, and one for the relocation table, which holds the same address and
  would otherwise put the old one back.
- An edited video header. The flags, the frame count, the size and the delay are
  written over the original header, and everything between them stays as it was.

A few rules apply to every patch:

- A patch replaces bytes. It never inserts or removes any, so the length of the
  file does not change.
- A patch has to fit inside the file.
- The order matters when two patches overlap: they are applied from first to
  last, so the later one wins.
- The original file is not modified. The patches are written into a copy, see
  [`cloneBytes`](../clone-bytes.md).

For example:

```ts
const patches: readonly BytePatch[] = [
  { at: 0x56, bytes: new Uint8Array([0x66]) },
  { at: 0x57, bytes: new Uint8Array([0x05, 0x00]) },
];
```
