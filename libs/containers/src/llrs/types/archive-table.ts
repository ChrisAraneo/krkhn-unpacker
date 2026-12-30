export interface ArchiveTable {
  prefix: string;
  regionOffset: number;
  slotsOffset: number;
  slotCount: number;
  bytes: Uint8Array;
}
