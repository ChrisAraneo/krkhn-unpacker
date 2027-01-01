import { size } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { INSTALL_CFG_SIZE } from './consts';
import { parseInstallConfig } from './parse-install-config';
import {
  REFERENCE_CD_PATH,
  REFERENCE_DRIVE,
  createReferenceConfigBytes,
} from './internal/reference-config.testutil';

describe('parseInstallConfig', () => {
  it('should read the CD path', () => {
    expect(parseInstallConfig(createReferenceConfigBytes())?.cdPath).toBe(REFERENCE_CD_PATH);
  });

  it('should read the destination drive', () => {
    expect(parseInstallConfig(createReferenceConfigBytes())?.destinationDrive).toBe(
      REFERENCE_DRIVE,
    );
  });

  it('should return the whole file as data', () => {
    expect(size(parseInstallConfig(createReferenceConfigBytes())?.data ?? [])).toBe(
      INSTALL_CFG_SIZE,
    );
  });

  it('should return undefined when the file size is wrong', () => {
    expect(parseInstallConfig(new Uint8Array(INSTALL_CFG_SIZE - 1))).toBeUndefined();
  });

  it('should read the path to the end of the file when there is no null terminator', () => {
    expect(
      size(parseInstallConfig(new Uint8Array(INSTALL_CFG_SIZE).fill(0x41))?.cdPath ?? ''),
    ).toBe(INSTALL_CFG_SIZE - 0x0d);
  });
});
