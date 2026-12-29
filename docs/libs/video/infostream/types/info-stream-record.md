# `InfoStreamRecord`

Where the parts of one frame are in an `.IS` video.

A record is one frame. It holds a slice of the soundtrack and then the picture.

All fields are `number`. Offsets are counted from the start of the file.

| Field         | Meaning                                                                           |
| ------------- | --------------------------------------------------------------------------------- |
| `at`          | The offset of the record.                                                         |
| `size`        | The length of the whole record in bytes.                                          |
| `statistic`   | A number that the encoder left for itself. The player never reads it.             |
| `audioAt`     | The offset of the sound data, or `0` when there is none.                          |
| `audioSize`   | The number of bytes of sound, or `0` when there is none.                          |
| `pictureAt`   | The offset where the frame itself starts: the control codes and then the picture. |
| `pictureSize` | The number of bytes from there to the end of the record.                          |

The record contains only positions. The sound and the pictures stay in the file
and are read when they are needed, because all pictures of a video together
would take too much memory.

`size` leads from one record to the next: the following record starts at
`at + size`. The walk through the file stops early when a record would be
shorter than its own header or would reach past the end of the file. A damaged
video is read as far as it goes.

**Not every record has sound**, even in a video with a soundtrack. A record has
sound only when the byte behind its header is the tag of an audio block. The
flag in the header of the video is not enough to know that.

A record is used for two things:

- To decode a frame, starting at `pictureAt`.
- To collect the soundtrack: the slices of all records are joined, see
  [`createJoinedBytes`](../../../common/bytes/create-joined-bytes.md).

The layout of a record is shown in [the info stream constants](../consts.md).
