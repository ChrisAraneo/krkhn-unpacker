import { homedir } from 'node:os';
import { join } from 'node:path';
import { isEmpty } from 'lodash-es';
import { pipe } from 'remeda';
import { match } from 'ts-pattern';
import {
  ANSWERS_DIRECTORY,
  ANSWERS_ENV,
  ANSWERS_NAME,
  APPDATA,
  CONFIG_DIRECTORY,
  WINDOWS,
  XDG_CONFIG_HOME,
} from './consts';

const toNamed = (name: string, fallback: string): string =>
  pipe(process.env[name] ?? '', (given) =>
    match(isEmpty(given))
      .with(true, () => fallback)
      .otherwise(() => given),
  );

const toRoot = (): string =>
  match(process.platform === WINDOWS)
    .with(true, () => toNamed(APPDATA, join(homedir(), 'AppData', 'Roaming')))
    .otherwise(() => toNamed(XDG_CONFIG_HOME, join(homedir(), CONFIG_DIRECTORY)));

export const findAnswersPath = (): string =>
  pipe(process.env[ANSWERS_ENV] ?? '', (given) =>
    match(isEmpty(given))
      .with(true, () => join(toRoot(), ANSWERS_DIRECTORY, ANSWERS_NAME))
      .otherwise(() => given),
  );
