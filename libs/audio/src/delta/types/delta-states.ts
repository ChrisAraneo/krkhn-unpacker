/**
 * The integrator of each channel of a delta-coded stream.  A mono stream uses
 * the first alone; a stereo one alternates, a byte of each channel at a time.
 */
export interface DeltaStates {
  first: number;
  second: number;
}
