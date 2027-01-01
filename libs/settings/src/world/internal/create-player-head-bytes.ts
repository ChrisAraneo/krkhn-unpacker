import { BYTE_MASK, createJoinedBytes, toBytesFromDoubleWord } from '@krkhn/common';
import { createPlayerNameBytes } from './create-player-name-bytes';
import type { PlayerRecord } from '../types/player-record';

export const createPlayerHeadBytes = (record: PlayerRecord, nameBytes: Uint8Array): Uint8Array =>
  createJoinedBytes([
    toBytesFromDoubleWord(record.active),
    createPlayerNameBytes(nameBytes, record.name),
    toBytesFromDoubleWord(record.viewX),
    toBytesFromDoubleWord(record.viewY),
    toBytesFromDoubleWord(record.minimapOn),
    toBytesFromDoubleWord(record.human),
    toBytesFromDoubleWord(record.intelligence),
    toBytesFromDoubleWord(record.showEvents),
    toBytesFromDoubleWord(record.christian),
    toBytesFromDoubleWord(record.mainCastle),
    new Uint8Array([record.techLevel & BYTE_MASK, record.techLevelSeen & BYTE_MASK]),
    toBytesFromDoubleWord(record.battleActed),
    toBytesFromDoubleWord(record.battleIdle),
  ]);
