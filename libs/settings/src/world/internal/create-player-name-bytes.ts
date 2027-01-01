import { min, size } from 'lodash-es';
import { pipe } from 'remeda';
import { match } from 'ts-pattern';
import {
  NUL_BYTE,
  createJoinedBytes,
  createSizedBytes,
  sliceBytes,
  toBytesFromText,
} from '@krkhn/common';
import { PLAYER_NAME_SIZE } from '../consts';

const toTailParts = (original: Uint8Array, used: number): Uint8Array[] =>
  match(used < PLAYER_NAME_SIZE)
    .with(true, () => [
      new Uint8Array([NUL_BYTE]),
      sliceBytes(original, used + 1, PLAYER_NAME_SIZE - used - 1),
    ])
    .otherwise((): Uint8Array[] => []);

export const createPlayerNameBytes = (original: Uint8Array, name: string): Uint8Array =>
  pipe(toBytesFromText(name), (text) =>
    pipe(min([size(text), PLAYER_NAME_SIZE]) ?? 0, (used) =>
      createSizedBytes(
        createJoinedBytes([sliceBytes(text, 0, used), ...toTailParts(original, used)]),
        PLAYER_NAME_SIZE,
      ),
    ),
  );
