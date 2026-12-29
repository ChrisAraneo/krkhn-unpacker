# `VideoFrame`

One decoded frame of a video.

| Field     | Type         | Meaning                                                                                                                                                                          |
| --------- | ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pixels`  | `Uint8Array` | The whole picture at this moment. Each byte is one pixel, an index into the palette.                                                                                             |
| `palette` | `Uint8Array` | The colours, 768 bytes: red, green and blue for each of the 256 colours. They go from 0 to 63, as the graphics card expects them, and have to be scaled up for a modern picture. |
| `delay`   | `number`     | The time that the frames after this one use, unless they set their own.                                                                                                          |
| `ticks`   | `number`     | How long this frame stays on the screen, in 70ths of a second. It is at least `1`.                                                                                               |
| `changed` | `boolean`    | Whether the frame brought a picture.                                                                                                                                             |
| `end`     | `number`     | The offset where the data of the frame ended.                                                                                                                                    |

**A frame can only be decoded with the frame before it.** The file stores the
changes and leaves out columns and whole rows that stay the same. Those pixels
come from the previous frame. `pixels` is therefore always the complete picture
and never just the changes.

The other values are inherited in the same way:

- A frame without a new palette has the palette of the frame before it.
- A frame without a time of its own uses the `delay` of the frame before it.
- A frame without a picture has the same `pixels` as the frame before it, and
  `changed` is `false`.

The first frame has nothing before it. It starts from a frame with black
colours, where every pixel is `0` and `delay` comes from the header of the
video.

The type is used when the unpacker writes the frames of a video as pictures. The
frames are decoded in order, and each one is passed on to decode the next.

`end` should be the end of the record. If it is not, the frame was not decoded
correctly.
