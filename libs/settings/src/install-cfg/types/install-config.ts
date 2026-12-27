/**
 * The installer's configuration, the 157 bytes the installer writes.  `data` is
 * the file as it was
 * found, which the writer overlays the two fields below onto: the rest is
 * SETUP's own state -- a tentative sound-card configuration and, from offset
 * 0x17, uninitialised memory -- and the game never reads any of it, so it is
 * carried through untouched rather than invented.
 */
export interface InstallConfig {
  data: Uint8Array;
  destinationDrive: string;
  cdPath: string;
}
