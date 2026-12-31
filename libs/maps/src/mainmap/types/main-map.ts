import type { TileGrid } from '../../grid/types/tile-grid';

export interface MainMap {
  layers: readonly TileGrid[];
  traps: Uint8Array;
  season: number;
}
