import { NUL_BYTE, createFilledBytes } from '@krkhn/common';
import { INSTALL_CFG_SIZE } from './consts';
import type { InstallConfig } from './types/install-config';

export const createInstallConfig = (destinationDrive: string, cdPath: string): InstallConfig => ({
  data: createFilledBytes(INSTALL_CFG_SIZE, NUL_BYTE),
  destinationDrive,
  cdPath,
});
