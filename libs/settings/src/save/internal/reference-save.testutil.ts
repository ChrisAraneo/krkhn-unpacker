import { createJoinedBytes, createSizedBytes, toBytesFromText } from '@krkhn/common';
import { SAVE_NAME_SIZE, WORLD_SIZE } from '../consts';

export const REFERENCE_SAVE_NAME = '10';

export const REFERENCE_NAME_BYTES: readonly number[] = Object.freeze([
  0x31, 0x30, 0x00, 0x00, 0x70, 0x69, 0x2d, 0x74, 0x65, 0x73, 0x74, 0x79, 0x00, 0x00, 0x00, 0x00,
]);

export const createReferenceSaveBytes = (): Uint8Array =>
  createJoinedBytes([
    createSizedBytes(new Uint8Array(REFERENCE_NAME_BYTES), SAVE_NAME_SIZE),
    createSizedBytes(toBytesFromText('world'), WORLD_SIZE),
  ]);
