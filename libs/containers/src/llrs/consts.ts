export const ARCHIVE_MAGIC = 'llrs';
export const ARCHIVE_VERSION = 1;

export const HEADER_SIZE = 0x14;
export const MAGIC_OFFSET = 0;
export const MAGIC_SIZE = 4;
export const VERSION_OFFSET = 4;
export const SLOT_COUNT_OFFSET = 8;
export const RESERVED_OFFSET = 12;
export const USED_COUNT_OFFSET = 16;

export const SLOT_SIZE = 26;
export const SLOT_NAME_SIZE = 14;
export const SLOT_KIND_OFFSET = 14;
export const SLOT_OFFSET_OFFSET = 18;
export const SLOT_SIZE_OFFSET = 22;

export const SLOT_KIND_FREE = 0;
export const SLOT_KIND_FILE = 1;
export const SLOT_KIND_DIRECTORY = 2;

export const DIRECTORY_USED_SIZE = 4;
export const MAX_TABLE_DEPTH = 16;

export const PATH_SEPARATOR = '/';

export const SLOT_SIZE_UNCHANGED = -1;
