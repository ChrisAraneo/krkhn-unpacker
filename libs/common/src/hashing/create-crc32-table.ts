import { map, range, reduce } from 'lodash-es';
import { match } from 'ts-pattern';
import { CRC32_POLYNOMIAL, CRC32_ROUNDS, CRC32_TABLE_SIZE } from './consts';

const LOW_BIT = 1;

export const createCrc32Table = (): readonly number[] =>
  map(range(CRC32_TABLE_SIZE), (index) =>
    reduce(
      range(CRC32_ROUNDS),
      (crc) =>
        match(crc & LOW_BIT)
          .with(LOW_BIT, () => ((crc >>> 1) ^ CRC32_POLYNOMIAL) >>> 0)
          .otherwise(() => crc >>> 1),
      index,
    ),
  );
