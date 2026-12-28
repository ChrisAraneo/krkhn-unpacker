/**
 * One record of the stream, which is one frame.  A record holds a slice of the
 * soundtrack and then the picture; a few records carry no audio at all, which
 * is why the audio block is recognised by its tag rather than assumed.
 */
export interface InfoStreamRecord {
  at: number;
  size: number;
  statistic: number;
  audioAt: number;
  audioSize: number;
  pictureAt: number;
  pictureSize: number;
}
