# `AudioFormat`

What kind of sound the soundtrack of a video is.

| Field      | Type      | Meaning                                                          |
| ---------- | --------- | ---------------------------------------------------------------- |
| `type`     | `number`  | The number that the player gives to the sound mixer of the game. |
| `channels` | `number`  | `1` for mono, `2` for stereo.                                    |
| `bits`     | `number`  | The size of a sample as it is stored, `8` or `16`.               |
| `delta`    | `boolean` | Whether the sound is compressed.                                 |
| `rate`     | `number`  | Samples per second.                                              |

The other fields are what `type` means, spelled out:

| `type` | `channels` | `bits` | `delta` | Sound                        |
| ------ | ---------- | ------ | ------- | ---------------------------- |
| `0`    | 0          | 0      | `false` | None. `rate` is `0` as well. |
| `1`    | 1          | 8      | `false` | Plain, mono.                 |
| `2`    | 1          | 16     | `false` | Plain, mono.                 |
| `3`    | 2          | 8      | `false` | Plain, stereo.               |
| `4`    | 2          | 16     | `false` | Plain, stereo.               |
| `5`    | 1          | 8      | `true`  | Compressed, mono.            |
| `6`    | 2          | 8      | `true`  | Compressed, stereo.          |

The format comes from the flags in the header of the video: is there any sound,
is it compressed, is it stereo, does it have 16 bits. For compressed sound the
16-bit flag is ignored. Such a sound always takes 8 bits for each sample in the
file and becomes 16-bit sound when it is decoded.

**`rate` is not in the file.** The player always sets the mixer to 22050 samples
per second, whatever the video contains.

The format is needed for three things:

- To decide whether the soundtrack has to be decompressed first.
- To write the soundtrack into a WAV file with the right header.
- To work out how long the soundtrack is.

The flags and the numbers are listed in
[the info stream constants](../consts.md). The compression is explained in
[the delta constants](../../../audio/delta/consts.md).
