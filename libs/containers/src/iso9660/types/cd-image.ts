import type { CdEntry } from './cd-entry';
import type { SectorLayout } from './sector-layout';

export interface CdImage {
  volumeName: string;
  layout: SectorLayout;
  entries: CdEntry[];
}
