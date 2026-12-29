# Install cfg constants

Where things are in the configuration file that the game's installer writes.

The file is always 157 bytes long. It has no marker at the start, no version and
no checksum.

| Offset | Bytes | Content                                            |
| ------ | ----- | -------------------------------------------------- |
| `0x00` | 1     | The letter of the drive the game was installed on. |
| `0x01` | 12    | The installer's sound card settings.               |
| `0x0d` | 144   | The path to the CD data, with a NUL at the end.    |

The path is **the only part of the file the game itself reads**. It points to
the game's own folder on the disc. The game checks that its first letter is a
CD-ROM drive and does not start if it is not.

In a file written by the installer, everything from offset `0x17` on is
uninitialised memory. The path ends before that point, and the installer never
cleaned the bytes behind it.

These are the constants for the file:

| Constant                   | Value  | Meaning                                                                                                                                  |
| -------------------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `INSTALL_CFG_SIZE`         | `157`  | The size of the whole file.                                                                                                              |
| `DESTINATION_DRIVE_OFFSET` | `0x00` | Where the drive letter is.                                                                                                               |
| `SOUND_OFFSET`             | `0x01` | Where the sound card settings start.                                                                                                     |
| `SOUND_SIZE`               | `12`   | How many bytes the sound card settings take.                                                                                             |
| `CD_PATH_OFFSET`           | `0x0d` | Where the path starts.                                                                                                                   |
| `CD_PATH_ROOM`             | `143`  | The longest path that fits. It is calculated: the size of the file, minus the offset of the path, minus one byte for the NUL at the end. |

They are used like this:

- **When the file is read.** Its length is compared with `INSTALL_CFG_SIZE`.
  Nothing else can be checked, because the game reads 157 bytes and checks
  nothing itself. Then the drive letter and the path are taken from their
  offsets.
- **When the file is written.** The drive letter and the path are written over
  the original bytes. A path longer than `CD_PATH_ROOM` is cut, so that the NUL
  still fits.
- **The two sound constants** only name a part of the file. The unpacker does
  not read it and does not change it.

The fields are described in [`InstallConfig`](./types/install-config.md).
