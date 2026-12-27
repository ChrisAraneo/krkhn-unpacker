export const SAVE_SIZE = 586414;

/**
 * The 16-byte header is the save dialog's edit buffer copied verbatim, not a
 * string: a name of 16 characters has no terminating NUL, and the bytes after a
 * shorter name are whatever the buffer held before.
 */
export const SAVE_NAME_SIZE = 16;

export const WORLD_OFFSET = 16;
export const WORLD_SIZE = 0x8f29e;

export const SAVE_SLOT_COUNT = 10;

/**
 * Slot 10 is loaded by the command-line switch `a` but nothing ever writes it,
 * and it is not in the original install.
 */
export const DEVELOPER_SLOT = 10;
