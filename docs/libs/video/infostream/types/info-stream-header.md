# `InfoStreamHeader`

The first 95 bytes of an `.IS` video.

| Field    | Type         | Meaning                                                                           |
| -------- | ------------ | --------------------------------------------------------------------------------- |
| `header` | `Uint8Array` | The whole header as it was read.                                                  |
| `text`   | `string`     | A free text, without the spaces around it.                                        |
| `flags`  | `number`     | The flags for the sound, the codes and the doubled rows.                          |
| `frames` | `number`     | The number of frames.                                                             |
| `width`  | `number`     | The width of the picture in pixels.                                               |
| `height` | `number`     | The number of rows of the picture **as they are stored**.                         |
| `delay`  | `number`     | How long a frame is shown, in 70ths of a second, until a frame sets another time. |

Two fields need an explanation:

- **`height` is not always the height on the screen.** When the flag for doubled
  rows is set, the player writes the stored rows to every other row of the
  screen. The picture is then twice as tall as `height`.
- **`header` is kept so that nothing gets lost.** The player reads only the
  flags, the counts and the sizes. The free text and the bytes between the
  fields mean nothing to it, but they are part of the file. There is no checksum
  that would have to be updated.

The type is used in both directions:

- **Reading.** Every part of the video decoder needs it: `flags` chooses the set
  of codes and the kind of sound, `frames` says how many records to expect, and
  `width` and `height` give the size of a picture.
- **Writing.** `flags`, `frames`, `width`, `height` and `delay` are written over
  a copy of `header`. A header that nobody changed comes back byte for byte.
  `text` is only for reading, a change in it is not written.

The offsets and the flags are listed in
[the info stream constants](../consts.md).
