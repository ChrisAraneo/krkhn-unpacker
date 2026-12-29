# `BitmapScan`

How far the reading of the bitmaps in a rule base has come.

| Field   | Type                    | Meaning                                                                |
| ------- | ----------------------- | ---------------------------------------------------------------------- |
| `at`    | `number`                | The offset of the next bitmap, which is the offset of its length byte. |
| `found` | `readonly Uint8Array[]` | The bitmaps read so far, in the order of the file.                     |

Every bitmap is stored as one byte with its length, followed by that many bytes.
The lengths differ, so the position of a bitmap cannot be calculated. It is only
known after the bitmap in front of it was read.

The reader starts with `at` at the first bitmap and an empty `found`. For each
bitmap it makes a new `BitmapScan`:

1. It reads the length at `at`.
2. It adds the bytes behind the length to `found`.
3. It moves `at` forward by the length plus one.

A `BitmapScan` exists only while the table is read. The object carries the state
from one step of a `reduce` to the next, so no variable has to change. At the
end `found` becomes the `bitmaps` of a [`BitmapTable`](./bitmap-table.md) and
the scan is thrown away.

For example, the bytes `02 aa bb 01 cc` are two bitmaps, and they are read like
this:

| Step  | `at` | `found`          |
| ----- | ---- | ---------------- |
| Start | `0`  | nothing          |
| 1     | `3`  | `aa bb`          |
| 2     | `5`  | `aa bb` and `cc` |
