import { size } from 'lodash-es';
import { match } from 'ts-pattern';
import { cloneBytes, sliceBytes, sliceNulTerminated, toTextFromBytes } from '@krkhn/common';
import { CD_PATH_OFFSET, INSTALL_CFG_SIZE, DESTINATION_DRIVE_OFFSET } from './consts';
import type { InstallConfig } from './types/install-config';

const DRIVE_SIZE = 1;

export const parseInstallConfig = (data: Uint8Array): InstallConfig | undefined =>
  match(size(data) === INSTALL_CFG_SIZE)
    .with(true, (): InstallConfig | undefined => ({
      data: cloneBytes(data),
      destinationDrive: toTextFromBytes(sliceBytes(data, DESTINATION_DRIVE_OFFSET, DRIVE_SIZE)),
      cdPath: toTextFromBytes(
        sliceNulTerminated(sliceBytes(data, CD_PATH_OFFSET, INSTALL_CFG_SIZE - CD_PATH_OFFSET)),
      ),
    }))
    .otherwise(() => undefined);
