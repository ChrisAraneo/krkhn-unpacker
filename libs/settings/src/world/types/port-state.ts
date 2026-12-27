/**
 * The harbour record at the very end of the world, 24 bytes.  An x of -1 means
 * the map has no harbour; where a map has several, this holds the last one the
 * load scan found.
 */
export interface PortState {
  x: number;
  y: number;
  arrivalTurn: number;
  exists: number;
  supply: number;
  shipPresent: number;
}
