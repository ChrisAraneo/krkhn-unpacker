import { map, range } from 'lodash-es';
import { createJoinedBytes, sliceBytes } from '@krkhn/common';
import { SECTOR_SIZE } from '../consts';
import { computeSectorCount } from './compute-sector-count';
import type { ReadImageBytes } from '../types/read-image-bytes';
import type { SectorLayout } from '../types/sector-layout';

export const readRawSectorBytes = (
  read: ReadImageBytes,
  layout: SectorLayout,
  extent: number,
  count: number,
): Uint8Array =>
  sliceBytes(
    createJoinedBytes(
      map(range(computeSectorCount(count)), (index) =>
        read((extent + index) * layout.rawSize + layout.userOffset, SECTOR_SIZE),
      ),
    ),
    0,
    count,
  );
