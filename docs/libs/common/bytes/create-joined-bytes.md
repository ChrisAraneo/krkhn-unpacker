# `createJoinedBytes`

Joins a list of byte arrays into one new array, in the order they are given.

```ts
createJoinedBytes(parts: readonly Uint8Array[]): Uint8Array
```

| Name    | Description                                                    |
| ------- | -------------------------------------------------------------- |
| `parts` | The arrays to join. None of them is changed.                   |
| returns | One new array with the bytes of every part, one after another. |

The function works in three steps:

1. Every part is wrapped in a Node.js `Buffer` that looks at the same memory.
   The offset and the length of the part are passed along on purpose: a part can
   be a view of a larger array, and without them the whole larger array would be
   joined instead of the view.
2. `Buffer.concat` allocates one block that is big enough for all the parts and
   copies them into it, each one right behind the previous one.
3. `new Uint8Array(...)` copies the result into a plain array, so the caller
   does not get a `Buffer` back.

It is used for:

- **Writing a file format.** Each field is turned into bytes on its own and the
  fields are then joined in the order the format wants them. The header of a WAV
  file is made this way: `RIFF`, the size, `WAVE`, and so on. See
  [the WAV constants](../../audio/wav/consts.md).
- **Putting a file back together from its pieces**, for example the 16-byte name
  and the world of a [`SaveGame`](../../settings/save/types/save-game.md).
- **Collecting data that is spread over a file.** The soundtrack of a video is
  stored in slices, one in each record. Joining the slices gives the whole
  soundtrack.

Unusual inputs give these results:

| Input                 | Result                               |
| --------------------- | ------------------------------------ |
| An empty list         | An empty array.                      |
| A part that is empty  | It adds nothing to the result.       |
| A part that is a view | Only the bytes of the view are used. |

For example:

```ts
createJoinedBytes([new Uint8Array([1, 2]), new Uint8Array([3])]); // [1, 2, 3]

const view = new Uint8Array([1, 2, 3, 4]).subarray(1, 3);

createJoinedBytes([view, new Uint8Array([9])]); // [2, 3, 9]
```
