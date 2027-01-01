import { find } from 'lodash-es';
import { DESCRIPTOR_SECTOR, SECTOR_LAYOUTS, SECTOR_SIZE } from '../consts';
import { hasVolumeDescriptor } from './has-volume-descriptor';
import type { ReadImageBytes } from '../types/read-image-bytes';
import type { SectorLayout } from '../types/sector-layout';

export const findSectorLayout = (read: ReadImageBytes): SectorLayout | undefined =>
  find(SECTOR_LAYOUTS, (layout) =>
    hasVolumeDescriptor(read(DESCRIPTOR_SECTOR * layout.rawSize + layout.userOffset, SECTOR_SIZE)),
  );
