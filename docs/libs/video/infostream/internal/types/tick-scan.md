# `TickScan`

A running total of the length of a video.

| Field   | Type     | Meaning                                                          |
| ------- | -------- | ---------------------------------------------------------------- |
| `delay` | `number` | The time that applies to the next frame, unless it sets its own. |
| `ticks` | `number` | The time of all frames so far, in 70ths of a second.             |

The time of a frame is not always stored with it. A frame can set a delay that
stays valid until another frame sets a new one, so the frames have to be visited
in order and the current delay has to be carried along.

The count starts with the delay from the header and `0` ticks. For each frame
its [`FrameControls`](./frame-controls.md) are read, its ticks are added, and
its delay is handed on. A frame counts for at least one tick, however small its
number is.

At the end `ticks` divided by `TICK_RATE` (`70`) is the length of the video in
seconds.

A `TickScan` exists only while the length is added up. The object carries the
state from one step of a `reduce` to the next, so no variable has to change.
