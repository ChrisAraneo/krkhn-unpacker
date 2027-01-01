import { createJoinedBytes, createSizedBytes, toBytesFromText } from '@krkhn/common';
import { INSTALL_CFG_SIZE } from '../consts';

export const REFERENCE_DRIVE = 'C';

export const REFERENCE_CD_PATH = 'E:\\GAMES\\';

export const REFERENCE_SOUND: readonly number[] = Object.freeze([
  0x04, 0x01, 0x20, 0x02, 0x07, 0x00, 0x05, 0x00, 0x16, 0x00, 0x20, 0x16,
]);

export const REFERENCE_GARBAGE: readonly number[] = Object.freeze([
  0x08, 0xd0, 0x15, 0x00, 0x11, 0x22, 0x33, 0x44,
]);

export const createReferenceConfigBytes = (): Uint8Array =>
  createSizedBytes(
    createJoinedBytes([
      toBytesFromText(REFERENCE_DRIVE),
      new Uint8Array(REFERENCE_SOUND),
      toBytesFromText(REFERENCE_CD_PATH),
      new Uint8Array([0]),
      new Uint8Array(REFERENCE_GARBAGE),
    ]),
    INSTALL_CFG_SIZE,
  );
