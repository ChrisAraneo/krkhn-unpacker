# `PicturePixels`

A decoded picture, and where its data ended.

| Field    | Type         | Meaning                                                                                                    |
| -------- | ------------ | ---------------------------------------------------------------------------------------------------------- |
| `pixels` | `Uint8Array` | The whole picture. Each byte is one pixel, an index into the palette, row by row from the top left corner. |
| `end`    | `number`     | The offset of the first byte behind the data of the picture.                                               |

A picture in the file only says what changed. The decoder therefore starts with
a copy of the previous picture and draws the changes on it. Everything that is
skipped keeps its old pixels. `pixels` is that copy, so the previous picture is
never modified.

`end` is known only after the last row was decoded. In a healthy file it is
exactly the end of the record, which makes it a good check for the decoder.

A `PicturePixels` is the result of decoding one picture. Both fields are passed
on into a [`VideoFrame`](../../types/video-frame.md).
