import { round } from 'lodash-es';
import { match } from 'ts-pattern';

const MEGABYTE = 1e6;

const KILOBYTE = 1e3;

export const formatBytes = (count: number): string =>
  match(count >= MEGABYTE)
    .with(true, () => `${round(count / MEGABYTE, 1)} MB`)
    .otherwise(() =>
      match(count >= KILOBYTE)
        .with(true, () => `${round(count / KILOBYTE, 1)} kB`)
        .otherwise(() => `${count} B`),
    );
