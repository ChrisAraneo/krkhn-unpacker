# `WavFormat`

How the samples in a WAV file are stored.

All fields are `number`. They are in the same order as in the file.

| Field           | Stored as | Meaning                                                                           |
| --------------- | --------- | --------------------------------------------------------------------------------- |
| `tag`           | 16 bits   | The kind of samples: `1` for plain ones, `0x8013` for the game's own compression. |
| `channels`      | 16 bits   | `1` for mono, `2` for stereo.                                                     |
| `sampleRate`    | 32 bits   | Samples per second, for example 22050.                                            |
| `byteRate`      | 32 bits   | Bytes per second.                                                                 |
| `blockAlign`    | 16 bits   | Bytes for one sample of all channels together.                                    |
| `bitsPerSample` | 16 bits   | The size of one sample, usually 8 or 16.                                          |

All of them are unsigned. This matters for `tag`, because `0x8013` would be
negative as a signed number.

Two of the fields can be calculated from the others:

- `blockAlign` = `channels` × `bitsPerSample` ÷ 8
- `byteRate` = `sampleRate` × `blockAlign`

The type does not enforce this. A file that is read keeps the numbers it has,
and the code that creates a new format has to calculate them.

The type is used in both directions:

- **Reading.** `tag` tells whether the samples can be used directly or have to
  be decompressed.
- **Writing.** The header of a new WAV file is made from this object and the
  samples.

The offsets and the words around these fields are listed in
[the WAV constants](../consts.md).

For example:

```ts
const format: WavFormat = {
  tag: FORMAT_TAG_PCM,
  channels: 2,
  sampleRate: 22050,
  byteRate: 88200,
  blockAlign: 4,
  bitsPerSample: 16,
};
```
