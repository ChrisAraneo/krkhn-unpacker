import { readSync } from 'node:fs';
import { size } from 'lodash-es';
import { tryCatch } from 'ramda';
import { toTextFromUtf8 } from '@krkhn/common';
import { pipe } from 'remeda';
import { match } from 'ts-pattern';

const INPUT = 0;

const NEW_LINE = 10;

const RETURN = 13;

const LIMIT = 4096;

const readByte = (): number =>
  pipe(new Uint8Array(1), (buffer) =>
    match(
      tryCatch(
        () => readSync(INPUT, buffer, 0, 1, null),
        () => 0,
      )(),
    )
      .with(0, () => -1)
      .otherwise(() => buffer[0] ?? -1),
  );

const readRest = (soFar: readonly number[]): readonly number[] =>
  pipe(readByte(), (byte) =>
    match(byte === NEW_LINE || byte < 0 || size(soFar) >= LIMIT)
      .with(true, () => soFar)
      .otherwise(() =>
        readRest(
          match(byte === RETURN)
            .with(true, () => soFar)
            .otherwise(() => [...soFar, byte]),
        ),
      ),
  );

export const readReply = (): string =>
  pipe(readRest([]), (bytes) => toTextFromUtf8(new Uint8Array(bytes)));
