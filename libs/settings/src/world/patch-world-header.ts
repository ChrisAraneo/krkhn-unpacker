import {
  BYTE_MASK,
  createJoinedBytes,
  patchBytes,
  toBytesFromDoubleWord,
  toBytesFromWord,
} from '@krkhn/common';
import { WIDTH_OFFSET } from './consts';
import type { WorldHeader } from './types/world-header';

export const patchWorldHeader = (world: Uint8Array, header: WorldHeader): Uint8Array =>
  patchBytes(
    world,
    WIDTH_OFFSET,
    createJoinedBytes([
      toBytesFromDoubleWord(header.width),
      toBytesFromDoubleWord(header.height),
      toBytesFromDoubleWord(header.viewX),
      toBytesFromDoubleWord(header.viewY),
      new Uint8Array([header.season & BYTE_MASK]),
      toBytesFromDoubleWord(header.mission),
      new Uint8Array([header.missionFlag & BYTE_MASK]),
      toBytesFromWord(header.turn),
    ]),
  );
