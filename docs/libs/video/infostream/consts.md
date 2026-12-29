# Info stream constants

Everything that is needed to read the game's own video format: where the fields
are, what the flags mean, and the codes that a picture is built from.

The files end in `.IS` and start with the word `iNFOSTREAM`. A file is a header
of 95 bytes and then one record for each frame:

```text
header | record 0 | record 1 | record 2 | ...
```

A record holds a slice of the soundtrack and then the picture. The picture is
stored as rows of blocks that are 4 pixels tall, and it only contains what
changed since the frame before it. The last record ends exactly at the end of
the file.

All numbers in the file are little-endian.

These constants describe the header:

| Constant        | Value        | Meaning                                                         |
| --------------- | ------------ | --------------------------------------------------------------- |
| `STREAM_MAGIC`  | `iNFOSTREAM` | The word at the start of every file.                            |
| `MAGIC_OFFSET`  | `0x00`       | Where that word is.                                             |
| `MAGIC_SIZE`    | `10`         | How long it is.                                                 |
| `TEXT_OFFSET`   | `0x0c`       | Where the free text starts.                                     |
| `TEXT_SIZE`     | `0x45`       | The space for the text, 69 bytes. A NUL ends a shorter text.    |
| `FLAGS_OFFSET`  | `0x56`       | The flags, 8 bits.                                              |
| `FRAMES_OFFSET` | `0x57`       | The number of frames, 16 bits.                                  |
| `WIDTH_OFFSET`  | `0x59`       | The width of the picture, 16 bits.                              |
| `HEIGHT_OFFSET` | `0x5b`       | The number of rows of the picture, 16 bits.                     |
| `DELAY_OFFSET`  | `0x5d`       | How long a frame is shown, 16 bits.                             |
| `HEADER_SIZE`   | `0x5f`       | The size of the header, 95 bytes. The first record starts here. |

The few bytes between these fields are not read. The fields become an
[`InfoStreamHeader`](./types/info-stream-header.md).

The player of the game never checks the word at the start. The unpacker does,
because a tool that gets the wrong file should say so and not decode noise.

Each flag is one bit of the byte at `FLAGS_OFFSET`.

| Constant            | Value  | Bit | Meaning when it is set                                                                                                     |
| ------------------- | ------ | --- | -------------------------------------------------------------------------------------------------------------------------- |
| `FLAG_DOUBLED_ROWS` | `0x01` | 0   | The player writes the stored rows to every other row of the screen, so the picture is shown twice as tall as it is stored. |
| `FLAG_AUDIO`        | `0x02` | 1   | The video has a soundtrack.                                                                                                |
| `FLAG_NEW_OPS`      | `0x04` | 2   | The video uses the new set of codes. Otherwise it uses the old one.                                                        |
| `FLAG_DELTA`        | `0x20` | 5   | The soundtrack is compressed, see [the delta constants](../../audio/delta/consts.md).                                      |
| `FLAG_SIXTEEN_BIT`  | `0x40` | 6   | The samples have 16 bits. It has no meaning together with `FLAG_DELTA`.                                                    |
| `FLAG_STEREO`       | `0x80` | 7   | The soundtrack has two channels.                                                                                           |

`FLAG_NEW_OPS` is the most important one. The two sets have different codes for
the pictures, for the start of a frame **and** for the start of the sound. A
file that is read with the wrong set takes its soundtrack for a picture.

A record starts with a few fields:

| Constant                  | Value | Meaning                                                                        |
| ------------------------- | ----- | ------------------------------------------------------------------------------ |
| `RECORD_HEADER_SIZE`      | `7`   | The size of the fields at the start of a record.                               |
| `RECORD_SIZE_OFFSET`      | `1`   | The length of the whole record, 32 bits. It leads to the next record.          |
| `RECORD_STATISTIC_OFFSET` | `5`   | A number that the encoder left for itself, 16 bits. The player never reads it. |

If the record carries sound, an audio block follows directly:

| Constant            | Value  | Meaning                                                            |
| ------------------- | ------ | ------------------------------------------------------------------ |
| `AUDIO_TAG_NEW`     | `0x5f` | The byte that starts an audio block in the new set.                |
| `AUDIO_TAG_OLD`     | `0xb0` | The same for the old set.                                          |
| `AUDIO_SIZE_OFFSET` | `1`    | Where the number of sound bytes is, 32 bits, counted from the tag. |
| `AUDIO_HEADER_SIZE` | `5`    | The tag and the number together. The sound starts behind them.     |

Then comes the picture, up to the end of the record. The result is an
[`InfoStreamRecord`](./types/info-stream-record.md).

These constants are for the sound and the time:

| Constant                   | Value   | Meaning                                                                                                                     |
| -------------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------- |
| `SAMPLE_RATE`              | `22050` | Samples per second. The player sets the sound mixer to this rate itself, the file does not say it.                          |
| `TICK_RATE`                | `70`    | Ticks per second of the timer that runs the video, the same for every video. The time of a frame is counted in these ticks. |
| `MONO`                     | `1`     | One channel.                                                                                                                |
| `STEREO`                   | `2`     | Two channels.                                                                                                               |
| `EIGHT_BIT`                | `8`     | Bits in a small sample.                                                                                                     |
| `SIXTEEN_BIT`              | `16`    | Bits in a large sample.                                                                                                     |
| `SAMPLE_TYPE_PCM_8_MONO`   | `1`     | The player's number for plain 8-bit sound with one channel.                                                                 |
| `SAMPLE_TYPE_PCM_8_STEREO` | `3`     | The same with two channels.                                                                                                 |
| `SAMPLE_TYPE_DELTA_MONO`   | `5`     | The player's number for compressed sound with one channel.                                                                  |
| `SAMPLE_TYPE_DELTA_STEREO` | `6`     | The same with two channels.                                                                                                 |

The numbers `2` and `4` have no constant. They stand for plain 16-bit sound and
are made by adding 1 to `SAMPLE_TYPE_PCM_8_MONO` and `SAMPLE_TYPE_PCM_8_STEREO`.
The whole list is in [`AudioFormat`](./types/audio-format.md).

A frame can start with control codes. They are read one after another until a
byte is not a control code. That byte is the beginning of the picture.

| Code    | New                          | Old                          | What follows | Effect                                                  |
| ------- | ---------------------------- | ---------------------------- | ------------ | ------------------------------------------------------- |
| Delay   | `CONTROL_DELAY_NEW` `0x3f`   | `CONTROL_DELAY_OLD` `0x98`   | 1 byte       | Sets the time of this frame and of the frames after it. |
| Hold    | `CONTROL_HOLD_NEW` `0x4f`    | `CONTROL_HOLD_OLD` `0xa8`    | 2 bytes      | Sets the time of this frame only.                       |
| Palette | `CONTROL_PALETTE_NEW` `0x1f` | `CONTROL_PALETTE_OLD` `0xa0` | 768 bytes    | Loads new colours.                                      |
| End     | `CONTROL_END_NEW` `0x2f`     | `CONTROL_END_OLD` `0xb8`     | nothing      | Ends the frame. It has no picture.                      |

| Constant           | Value  | Meaning                                                                                     |
| ------------------ | ------ | ------------------------------------------------------------------------------------------- |
| `CONTROL_OLD_MASK` | `0xb8` | Is applied to a byte before it is compared with the old codes.                              |
| `PALETTE_SIZE`     | `768`  | The size of a palette: red, green and blue for 256 colours. Each of them goes from 0 to 63. |

In the new set a byte has to be equal to the code. In the old set only the bits
of `CONTROL_OLD_MASK` count, so 16 different bytes stand for each code. This is
why the old set has only these four codes, and why they are not the four of the
new set.

The result is a [`FrameControls`](./internal/types/frame-controls.md).

The picture itself is built from blocks:

| Constant       | Value | Meaning                                   |
| -------------- | ----- | ----------------------------------------- |
| `BLOCK_HEIGHT` | `4`   | The height of a row of blocks, in pixels. |

The picture is read from top to bottom in rows that are 4 pixels tall. A row is
filled from left to right. Each code covers a number of **columns**, and a
column is 1 pixel wide and 4 pixels tall. The row is finished when the columns
reach the width of the picture.

One byte holds both the kind of the code and the number of columns:

|              | New set                                     | Old set                                     |
| ------------ | ------------------------------------------- | ------------------------------------------- |
| Kind         | the bits of `OP_MASK_NEW` `0x70`            | the bits of `OP_MASK_OLD` `0xb8`            |
| Number       | the bits of `COUNT_MASK_NEW` `0x0f`         | the bits of `COUNT_MASK_OLD` `0x07`         |
| Large number | when the bit `WIDE_COUNT_NEW` `0x80` is set | when the bit `WIDE_COUNT_OLD` `0x40` is set |
| Columns      | the number **plus 1**                       | the number as it is                         |

For a large number one more byte follows. The bits from the first byte are the
high part and the second byte is the low part.

| Kind            | New                        | Old                            | What follows                                                         |
| --------------- | -------------------------- | ------------------------------ | -------------------------------------------------------------------- |
| One colour      | `OP_FILL` `0x00`           | `OP_FILL_OLD` `0x00`           | The colour.                                                          |
| Two colours     | `OP_TWO_COLORS` `0x10`     | `OP_TWO_COLORS_OLD` `0x08`     | 2 colours, then 1 bit for each pixel. One byte covers two columns.   |
| Four colours    | `OP_FOUR_COLORS` `0x20`    | `OP_FOUR_COLORS_OLD` `0x10`    | 4 colours, then 2 bits for each pixel. One byte covers one column.   |
| Sixteen colours | `OP_SIXTEEN_COLORS` `0x30` | `OP_SIXTEEN_COLORS_OLD` `0x18` | 16 colours, then 4 bits for each pixel. Two bytes cover one column.  |
| Raw             | `OP_RAW` `0x40`            | `OP_RAW_OLD` `0x20`            | The colour of every pixel: the top line first, then the other three. |
| Skip columns    | `OP_SKIP` `0x50`           | `OP_SKIP_OLD` `0x90`           | Nothing. The columns keep what the last frame had.                   |
| Skip rows       | `ROW_SKIP_NEW` `0x0f`      | `OP_ROW_SKIP_OLD` `0x88`       | Whole rows of blocks keep what the last frame had.                   |

- **Bits of a column.** The highest bits belong to the top pixel. With two
  colours the first column uses the upper half of the byte and the second column
  the lower half. If the number of columns is odd, the lower half of the last
  byte is not used.
- **Skipping rows.** In the new set the next byte says how many rows are
  skipped. `ROW_SKIP_NEW` is a complete byte and is checked before everything
  else, because it would otherwise look like 16 columns of one colour. In the
  old set the number of the code itself is the number of rows. The current row
  is counted in both cases.

All the code that reads a video uses these constants: to split the file into
records, to collect the soundtrack, to add up the length, and to decode the
pictures. When a header is written back, the same offsets say where its fields
go.
