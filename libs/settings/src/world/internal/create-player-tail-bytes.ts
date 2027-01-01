import { map, range } from 'lodash-es';
import { BYTE_MASK, createJoinedBytes, toBytesFromWord } from '@krkhn/common';
import { PRISONER_COUNT } from '../consts';
import { createPrisonerBytes } from './create-prisoner-bytes';
import type { PlayerRecord } from '../types/player-record';
import type { Prisoner } from '../types/prisoner';

const EMPTY_PRISONER: Prisoner = { type: -1, owner: 0, x: 0, y: 0 };

export const createPlayerTailBytes = (record: PlayerRecord): Uint8Array =>
  createJoinedBytes([
    ...map(range(PRISONER_COUNT), (index) =>
      createPrisonerBytes(record.prisoners[index] ?? EMPTY_PRISONER),
    ),
    toBytesFromWord(record.battleScore),
    new Uint8Array([record.queenMood & BYTE_MASK, record.queenPortrait & BYTE_MASK]),
    toBytesFromWord(record.queenNextTurn),
  ]);
