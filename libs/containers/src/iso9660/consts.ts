import type { SectorLayout } from './types/sector-layout';

export const SECTOR_SIZE = 2048;
export const DESCRIPTOR_SECTOR = 16;

export const DESCRIPTOR_TYPE_OFFSET = 0;
export const DESCRIPTOR_TYPE_PRIMARY = 1;
export const DESCRIPTOR_MAGIC = 'CD001';
export const DESCRIPTOR_MAGIC_OFFSET = 1;
export const DESCRIPTOR_MAGIC_SIZE = 5;

export const VOLUME_NAME_OFFSET = 40;
export const VOLUME_NAME_SIZE = 32;
export const ROOT_RECORD_OFFSET = 156;

export const RECORD_MINIMUM_SIZE = 34;
export const RECORD_LENGTH_OFFSET = 0;
export const RECORD_ATTRIBUTE_LENGTH_OFFSET = 1;
export const RECORD_EXTENT_OFFSET = 2;
export const RECORD_SIZE_OFFSET = 10;
export const RECORD_FLAGS_OFFSET = 25;
export const RECORD_NAME_LENGTH_OFFSET = 32;
export const RECORD_NAME_OFFSET = 33;

export const RECORD_FLAG_DIRECTORY = 0x02;
export const RECORD_FLAG_MULTI_EXTENT = 0x80;

export const VERSION_SEPARATOR = ';';
export const NAME_SUFFIX = '.';
export const PATH_SEPARATOR = '/';

export const SELF_RECORD_NAMES: readonly string[] = [
  String.fromCharCode(0),
  String.fromCharCode(1),
];

export const MAX_DIRECTORY_DEPTH = 8;

export const SECTOR_LAYOUTS: readonly SectorLayout[] = [
  { rawSize: 2048, userOffset: 0 },
  { rawSize: 2352, userOffset: 16 },
  { rawSize: 2352, userOffset: 24 },
];

export const VOLUME_NAME_PADDING = ` ${String.fromCharCode(0)}`;
