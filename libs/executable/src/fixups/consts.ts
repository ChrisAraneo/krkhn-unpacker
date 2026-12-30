export const SOURCE_LIST_FLAG = 0x20;

export const TARGET_32_FLAG = 0x10;

export const OBJECT_16_FLAG = 0x40;

export const SOURCE_TYPE_MASK = 0x0f;

export const SOURCE_TYPE_SELECTOR = 0x02;

export const SOURCE_TYPE_OFFSET_32 = 0x07;

export const TYPE_OFFSET = 0;

export const FLAGS_OFFSET = 1;

export const SOURCE_OFFSET = 2;

export const PAGE_TABLE_ENTRY_SIZE = 4;

export const SOURCE_SIZES = new Map<number, number>([
  [0x02, 2],
  [0x05, 2],
  [0x06, 6],
  [0x07, 4],
  [0x08, 4],
]);

export const DEFAULT_SOURCE_SIZE = 4;

export const TARGET_16_LIMIT = 0x10000;
