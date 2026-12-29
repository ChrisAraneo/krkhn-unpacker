# `DeltaStates`

The current level of each channel while a compressed sound is decoded.

| Field    | Type     | Meaning                                                          |
| -------- | -------- | ---------------------------------------------------------------- |
| `first`  | `number` | The level of the first channel. A mono sound uses only this one. |
| `second` | `number` | The level of the second channel.                                 |

In a compressed sound each byte says how much the sound changes, so the decoder
has to remember the level it has reached. In a stereo sound the bytes of the two
channels alternate:

```text
first, second, first, second, ...
```

The channels have nothing to do with each other, and each one needs a level of
its own. For every byte the decoder makes a new `DeltaStates` in which only the
level of that byte's channel is different. That level is also the decoded
sample.

Both levels start at `INITIAL_STATE`. How a byte changes a level is explained in
[the delta constants](../consts.md).

A `DeltaStates` is only needed while a compressed sound is decoded, from a WAV
file or from the soundtrack of a video. The object carries the two levels from
one step of a `reduce` to the next.

For example, this is how the stereo bytes `01 02 01 02` are decoded. The byte
`01` means a change of 5 and `02` a change of 10:

| Byte  | `first` | `second` | Sample |
| ----- | ------- | -------- | ------ |
| Start | 0       | 0        |        |
| `01`  | 5       | 0        | 5      |
| `02`  | 5       | 10       | 10     |
| `01`  | 9       | 10       | 9      |
| `02`  | 9       | 19       | 19     |
