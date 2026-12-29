# WAV constants

Where things are in the header of a WAV file, and the words and numbers that
belong there.

The sounds of the game are RIFF WAV files with a header of 44 bytes. The samples
follow it. All numbers are little-endian.

| Offset | Bytes | Constant for the offset     | Content                                             |
| ------ | ----- | --------------------------- | --------------------------------------------------- |
| 0      | 4     | `RIFF_MAGIC_OFFSET`         | The word `RIFF`.                                    |
| 4      | 4     | `RIFF_SIZE_OFFSET`          | The size of everything behind this field.           |
| 8      | 4     | `WAVE_MAGIC_OFFSET`         | The word `WAVE`.                                    |
| 12     | 4     | `FORMAT_MAGIC_OFFSET`       | The word `fmt` and a space.                         |
| 16     | 4     | `FORMAT_SIZE_OFFSET`        | The size of the format chunk, always 16.            |
| 20     | 2     | `FORMAT_TAG_OFFSET`         | How the samples are stored.                         |
| 22     | 2     | `FORMAT_CHANNELS_OFFSET`    | The number of channels.                             |
| 24     | 4     | `FORMAT_RATE_OFFSET`        | The number of samples per second.                   |
| 28     | 4     | `FORMAT_BYTE_RATE_OFFSET`   | The number of bytes per second.                     |
| 32     | 2     | `FORMAT_BLOCK_ALIGN_OFFSET` | The number of bytes for one sample of all channels. |
| 34     | 2     | `FORMAT_DEPTH_OFFSET`       | The number of bits in a sample.                     |
| 36     | 4     | `DATA_MAGIC_OFFSET`         | The word `data`.                                    |
| 40     | 4     | `DATA_SIZE_OFFSET`          | The size of the samples in bytes.                   |

The fields from offset 20 to 35 are the [`WavFormat`](./types/wav-format.md).

These are the words and numbers that belong in the header:

| Constant             | Value             | Meaning                                                                                                               |
| -------------------- | ----------------- | --------------------------------------------------------------------------------------------------------------------- |
| `RIFF_MAGIC`         | `RIFF`            | The word at the start of the file.                                                                                    |
| `WAVE_MAGIC`         | `WAVE`            | Says that the RIFF file contains sound.                                                                               |
| `FORMAT_MAGIC`       | `fmt` and a space | The name of the format chunk. All these names have four characters.                                                   |
| `DATA_MAGIC`         | `data`            | The name of the chunk with the samples.                                                                               |
| `MAGIC_SIZE`         | `4`               | The length of each of these four words.                                                                               |
| `FORMAT_SIZE`        | `16`              | The size that is written for the format chunk.                                                                        |
| `HEADER_SIZE`        | `44`              | The size of the header. The samples start here.                                                                       |
| `RIFF_SIZE_OVERHEAD` | `36`              | What is added to the size of the samples to get the size at offset 4. It is the header without its first 8 bytes.     |
| `FORMAT_TAG_PCM`     | `1`               | The tag for plain samples.                                                                                            |
| `FORMAT_TAG_DELTA`   | `0x8013`          | The tag for the game's own compression, see [the delta constants](../delta/consts.md). Other programs cannot play it. |
| `DEPTH_EIGHT`        | `8`               | Eight bits in a sample.                                                                                               |
| `DEPTH_SIXTEEN`      | `16`              | Sixteen bits in a sample.                                                                                             |

When a sound is read, the four words are checked first. The game expects the
format chunk directly at the start and the samples right behind it, so a file
with another order is refused. This is why fixed offsets are enough, although
WAV files can be more complicated in general.

Two things need care:

- The size at `DATA_SIZE_OFFSET` can be larger than what the file really
  contains. The game plays what is there, and the reader does the same.
- More chunks can follow behind the samples. The game ignores them, but they are
  kept, so that an unchanged sound comes back byte for byte.

A sound that was edited or decompressed gets a new header when it is written.
The header is put together from these words and numbers.
