export interface PoolLayout {
  at: number;
  size: number;
  used: number;
  bytes: Uint8Array;
  offsets: ReadonlyMap<number, number>;
}
