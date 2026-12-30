export const MZ_MAGIC = 'MZ';

export const MZ_MAGIC_OFFSET = 0x00;

export const LE_OFFSET_AT = 0x3c;

export const LE_MAGIC = 'LE';

export const LE_MAGIC_SIZE = 2;

export const LE_PAGE_COUNT_OFFSET = 0x14;
export const LE_ENTRY_OBJECT_OFFSET = 0x18;
export const LE_ENTRY_ADDRESS_OFFSET = 0x1c;
export const LE_PAGE_SIZE_OFFSET = 0x28;
export const LE_OBJECT_TABLE_OFFSET = 0x40;
export const LE_OBJECT_COUNT_OFFSET = 0x44;
export const LE_PAGE_MAP_OFFSET = 0x48;
export const LE_FIXUP_PAGE_TABLE_OFFSET = 0x68;
export const LE_FIXUP_RECORDS_OFFSET = 0x6c;
export const LE_DATA_PAGES_OFFSET = 0x80;

export const OBJECT_SIZE = 24;
export const OBJECT_VIRTUAL_SIZE_OFFSET = 0x00;
export const OBJECT_BASE_OFFSET = 0x04;
export const OBJECT_FLAGS_OFFSET = 0x08;
export const OBJECT_FIRST_PAGE_OFFSET = 0x0c;
export const OBJECT_PAGE_COUNT_OFFSET = 0x10;

export const PAGE_MAP_ENTRY_SIZE = 4;

export const PAGE_SIZE = 0x1000;

export const OBJECT_FLAG_WRITABLE = 0x0002;
export const OBJECT_FLAG_EXECUTABLE = 0x0004;
