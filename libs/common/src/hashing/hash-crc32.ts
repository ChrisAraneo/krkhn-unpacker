import { reduce } from 'lodash-es';
import { CRC32_SEED } from './consts';
import { CRC32_TABLE } from './crc32-table';

const BYTE_MASK = 0xff;

export const hashCrc32 = (data: Uint8Array): number =>
  (reduce(
    data,
    (crc: number, byte: number) => (CRC32_TABLE[(crc ^ byte) & BYTE_MASK] ?? 0) ^ (crc >>> 8),
    CRC32_SEED,
  ) ^
    CRC32_SEED) >>>
  0;
