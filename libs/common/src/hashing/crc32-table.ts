import { createCrc32Table } from './create-crc32-table';

export const CRC32_TABLE: readonly number[] = Object.freeze(createCrc32Table());
