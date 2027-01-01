import { BYTE_MASK, createJoinedBytes, toBytesFromWord } from '@krkhn/common';
import type { Prisoner } from '../types/prisoner';

export const createPrisonerBytes = (prisoner: Prisoner): Uint8Array =>
  createJoinedBytes([
    new Uint8Array([prisoner.type & BYTE_MASK, prisoner.owner & BYTE_MASK]),
    toBytesFromWord(prisoner.x),
    toBytesFromWord(prisoner.y),
  ]);
