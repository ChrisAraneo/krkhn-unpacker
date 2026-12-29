# `FrameControls`

What the control codes at the start of a frame said, and where they ended.

| Field     | Type                      | Meaning                                                                           |
| --------- | ------------------------- | --------------------------------------------------------------------------------- |
| `palette` | `Uint8Array \| undefined` | The 768 bytes of a new palette, or `undefined` when the frame does not bring one. |
| `delay`   | `number`                  | The time that the frames after this one use, unless they set their own.           |
| `ticks`   | `number`                  | The time of this frame, in 70ths of a second.                                     |
| `at`      | `number`                  | The offset where the codes ended.                                                 |
| `picture` | `boolean`                 | Whether the data of a picture starts at `at`.                                     |

`picture` is `false` when the frame was closed with the end code. The screen
then keeps the picture it already shows.

A frame can have any number of control codes. The reader starts with the delay
that the frames before it left behind, no palette and no picture. For each code
it makes a new object and moves `at` to the next byte:

| Code          | Changes                                                                                                             | Bytes |
| ------------- | ------------------------------------------------------------------------------------------------------------------- | ----- |
| Delay         | `delay` becomes the number behind the code, `ticks` becomes that number minus one.                                  | 2     |
| Hold          | `ticks` becomes the number behind the code minus one. `delay` stays as it was.                                      | 3     |
| Palette       | `palette` becomes the 768 bytes behind the code.                                                                    | 769   |
| End           | `picture` becomes `false` and the reading stops.                                                                    | 1     |
| Anything else | `picture` becomes `true` and the reading stops. `at` stays on this byte, because it already belongs to the picture. | 0     |

"Minus one" is how the player counts the time down.

`ticks` can be zero or less. A frame is still shown for at least one tick, and
the code that uses `ticks` takes care of that.

The type is used for two things:

- **To decode a frame.** `at` and `picture` tell the decoder where the picture
  is, or that there is none.
- **To find the palettes and the length of a video.** The control codes are
  enough for both. Not a single picture has to be decoded, so it is fast.

The codes are listed in [the info stream constants](../../consts.md).
