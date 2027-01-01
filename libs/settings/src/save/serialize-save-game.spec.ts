import { size } from 'lodash-es';
import { match } from 'ts-pattern';
import { describe, expect, it } from 'vitest';

import { matchBytes } from '@krkhn/common';
import { SAVE_SIZE } from './consts';
import { parseSaveGame } from './parse-save-game';
import { serializeSaveGame } from './serialize-save-game';
import { createReferenceSaveBytes } from './internal/reference-save.testutil';

const BYTES = createReferenceSaveBytes();

const readAndWrite = (data: Uint8Array): Uint8Array =>
  match(parseSaveGame(data))
    .with(undefined, () => new Uint8Array([]))
    .otherwise((save) => serializeSaveGame(save));

describe('serializeSaveGame', () => {
  it('should return the original bytes', () => {
    expect(matchBytes(readAndWrite(BYTES), BYTES)).toBe(true);
  });

  it('should return SAVE_SIZE bytes', () => {
    expect(size(readAndWrite(BYTES))).toBe(SAVE_SIZE);
  });

  it('should return SAVE_SIZE bytes when the save is empty', () => {
    expect(size(serializeSaveGame({ name: new Uint8Array(), world: new Uint8Array() }))).toBe(
      SAVE_SIZE,
    );
  });
});
