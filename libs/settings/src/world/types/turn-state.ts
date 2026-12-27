/**
 * The eight bytes at world+0x23ec3.  The view player is the human whose fog,
 * minimap and scroll position the screen shows, which stays on the last human
 * while the computers take their turns.
 */
export interface TurnState {
  currentPlayer: number;
  viewPlayer: number;
}
