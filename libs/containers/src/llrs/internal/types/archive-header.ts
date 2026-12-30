export interface ArchiveHeader {
  name: string;
  data: Uint8Array;
  version: number;
  slotCount: number;
  usedCount: number;
}
