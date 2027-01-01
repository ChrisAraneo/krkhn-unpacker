import { pipe } from 'remeda';
import { createSizedBytes, patchBytes, sliceBytes, toBytesFromText } from '@krkhn/common';
import { CD_PATH_OFFSET, INSTALL_CFG_SIZE, DESTINATION_DRIVE_OFFSET } from './consts';
import { createCdPathBytes } from './internal/create-cd-path-bytes';
import type { InstallConfig } from './types/install-config';

const DRIVE_SIZE = 1;

export const serializeInstallConfig = (config: InstallConfig): Uint8Array =>
  pipe(
    createSizedBytes(config.data, INSTALL_CFG_SIZE),
    (data) =>
      patchBytes(
        data,
        DESTINATION_DRIVE_OFFSET,
        createSizedBytes(toBytesFromText(config.destinationDrive), DRIVE_SIZE),
      ),
    (data) => patchBytes(data, CD_PATH_OFFSET, createCdPathBytes(config.cdPath)),
    (data) => sliceBytes(data, 0, INSTALL_CFG_SIZE),
  );
