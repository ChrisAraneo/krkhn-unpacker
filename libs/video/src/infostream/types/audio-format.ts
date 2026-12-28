/**
 * What the soundtrack of a stream is: the sample type the player hands to the
 * mixer, and what that type means.  The rate is not in the file -- the player
 * writes 22050 Hz into the mixer whatever the stream says.
 */
export interface AudioFormat {
  type: number;
  channels: number;
  bits: number;
  delta: boolean;
  rate: number;
}
