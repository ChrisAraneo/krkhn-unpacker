import { writeSync } from 'node:fs';
import { join, map, size } from 'lodash-es';
import { tryCatch } from 'ramda';
import { pipe } from 'remeda';
import { runEffect, toUtf8Bytes } from '@krkhn/common';

const OUTPUT = 1;

const writeText = (text: string): number =>
  tryCatch(
    () => writeSync(OUTPUT, toUtf8Bytes(text)),
    () => size(runEffect([text], () => console.log(text))),
  )();

export const logLines = (lines: readonly string[]): number =>
  pipe(
    map(lines, (line) => line),
    (given) => runEffect(size(given), () => writeText(`${join(given, '\n')}\n`)),
  );
