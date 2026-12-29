# `ControlCodes`

The four control codes that are valid in one video.

| Field     | What the code does                                      | New set | Old set |
| --------- | ------------------------------------------------------- | ------- | ------- |
| `delay`   | Sets the time of this frame and of the frames after it. | `0x3f`  | `0x98`  |
| `hold`    | Sets the time of this frame only.                       | `0x4f`  | `0xa8`  |
| `palette` | Loads a palette.                                        | `0x1f`  | `0xa0`  |
| `end`     | Ends the frame without a picture.                       | `0x2f`  | `0xb8`  |

All fields are `number`.

A video uses one of two sets of codes, and a flag in its header says which. The
codes of the right set are put into a `ControlCodes`. The code that reads a
frame then compares each byte with `codes.delay`, `codes.hold` and so on,
without asking again which set it is.

In the old set a byte has to be masked before it is compared. See
[the info stream constants](../../consts.md) for that and for the constants
behind the values.

The type is used at the start of every frame, while its control codes are read
into a [`FrameControls`](./frame-controls.md).
