/**
 * The 24 bytes at world+0x222e0.  The width and height are the playable extent
 * the loader worked out from the base terrain layer, not anything the map file
 * states.
 */
export interface WorldHeader {
  width: number;
  height: number;
  viewX: number;
  viewY: number;
  season: number;
  mission: number;
  missionFlag: number;
  turn: number;
}
