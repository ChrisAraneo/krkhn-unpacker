# Delta constants

The numbers behind the sound compression of the game.

The game stores many of its sounds with **one byte for each 16-bit sample**, so
they take half the space. A byte does not say how loud the sound is at that
moment. It says how much the sound **changes** since the last sample. That
change is called a delta.

These constants describe the scheme:

| Constant           | Value                | Meaning                                                                                         |
| ------------------ | -------------------- | ----------------------------------------------------------------------------------------------- |
| `MAGNITUDE_COUNT`  | `128`                | How many different sizes of change there are.                                                   |
| `MAGNITUDE_LIMIT`  | `32768`              | The sizes are chosen from the numbers below this one, the positive half of a 16-bit number.     |
| `MAGNITUDE_FACTOR` | `0.0441257584114727` | How fast the distance between two sizes grows.                                                  |
| `MAGNITUDE_BIAS`   | `4`                  | The smallest distance between two sizes is this number plus one.                                |
| `MAGNITUDE_START`  | `-5`                 | What the first number is compared with. It is just low enough for `0` to become the first size. |
| `TABLE_SIZE`       | `256`                | The entries of the finished table, one for each value of a byte.                                |
| `NEGATIVE_BASE`    | `128`                | The bytes from here on stand for negative changes.                                              |
| `LEAK_SHIFT`       | `10`                 | How strongly the sound falls back towards zero with every sample.                               |
| `INITIAL_STATE`    | `0`                  | The level that every sound starts from.                                                         |

Small changes need precision and large ones do not. The sizes of change are
therefore close together at the beginning and far apart at the end:

```text
0, 5, 10, 15, 20, 26, 32, 38, 44, 51, ... 27346, 28613, 29939, 31326
```

To get them, the numbers from `0` to `MAGNITUDE_LIMIT - 1` are checked in order.
A number is kept when this result is larger than the last number that was kept:

```ts
value - Math.trunc(value * MAGNITUDE_FACTOR + MAGNITUDE_BIAS);
```

Exactly `MAGNITUDE_COUNT` numbers pass this test.

The finished table has one entry for each byte and says which change it stands
for. The first half contains the sizes. The second half contains them again as
negative numbers, and each one is lower by one:

| Byte   | Change   |
| ------ | -------- |
| `0x00` | `0`      |
| `0x01` | `5`      |
| `0x7f` | `31326`  |
| `0x80` | `-1`     |
| `0x81` | `-6`     |
| `0xff` | `-31327` |

Without the "lower by one", `0x00` and `0x80` would both mean `0` and one byte
would be wasted.

To decode a sound, the decoder remembers one number, the current level. It
starts at `INITIAL_STATE`. For each byte:

1. The level loses about a thousandth of itself, so that a long run of equal
   changes cannot drift away without a limit. It is multiplied by 1023/1024 and
   rounded down, which is done with shifts:
   `((state << LEAK_SHIFT) - state) >> LEAK_SHIFT`.
2. The change that belongs to the byte is added.
3. The new level is the next sample.

Because of the first step, equal bytes do not give equal steps. The bytes
`01 01 01` become the samples `5`, `9`, `13` and not `5`, `10`, `15`.

A sound with two channels needs two levels, see
[`DeltaStates`](./types/delta-states.md).

Encoding goes the other way. For each sample the encoder takes the byte that
brings the level closest to it. That is rarely exact. A sample of `3` at the
start of a sound is stored as a change of `5`, for example. An edited sound
therefore changes a little when it is packed. A sound that was only decoded and
encoded again gives the same bytes as before.

The game uses this compression in two places:

- For WAV sounds with the format tag `FORMAT_TAG_DELTA`, see
  [the WAV constants](../wav/consts.md).
- For the soundtrack of videos that have the flag `FLAG_DELTA`, see
  [the info stream constants](../../video/infostream/consts.md).

The table is always the same, so it is built only once.
