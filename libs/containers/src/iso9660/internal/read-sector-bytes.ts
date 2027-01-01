import { match } from 'ts-pattern';
import { SECTOR_SIZE } from '../consts';
import { readRawSectorBytes } from './read-raw-sector-bytes';
import type { ReadImageBytes } from '../types/read-image-bytes';
import type { SectorLayout } from '../types/sector-layout';

export const readSectorBytes = (
  read: ReadImageBytes,
  layout: SectorLayout,
  extent: number,
  count: number,
): Uint8Array =>
  match(layout.rawSize === SECTOR_SIZE && layout.userOffset === 0)
    .with(true, () => read(extent * SECTOR_SIZE, count))
    .otherwise(() => readRawSectorBytes(read, layout, extent, count));
