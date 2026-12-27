/**
 * A captured commander on his way to a castle.  A type of -1 means the slot is
 * empty; the game compares the sign-extended byte with -1, so the type is read
 * as signed.
 */
export interface Prisoner {
  type: number;
  owner: number;
  x: number;
  y: number;
}
