export const INSTALL_CFG_SIZE = 157;

export const DESTINATION_DRIVE_OFFSET = 0x00;
export const SOUND_OFFSET = 0x01;
export const SOUND_SIZE = 12;

/**
 * The only part of the file the game itself reads: a NUL-terminated path to the
 * CD data -- the game's own folder on the disc -- whose first letter is checked
 * to be a CD-ROM
 * drive before the game will start.  Everything from offset 0x17 on is
 * uninitialised SETUP memory.
 */
export const CD_PATH_OFFSET = 0x0d;

export const CD_PATH_ROOM = INSTALL_CFG_SIZE - CD_PATH_OFFSET - 1;
