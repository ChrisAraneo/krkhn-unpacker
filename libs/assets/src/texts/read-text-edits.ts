import { map } from 'lodash-es';
import { pipe } from 'remeda';
import { P, match } from 'ts-pattern';
import { parseJsonBytes } from '../json/parse-json-bytes';
import type { TextEntry } from './types/text-entry';

const toEntries = (document: unknown): readonly TextEntry[] =>
  match(document)
    .with({ entries: P.array({ address: P.number, text: P.string }) }, (found) =>
      map(found.entries, (entry) => ({ address: entry.address, text: entry.text })),
    )
    .otherwise((): readonly TextEntry[] => []);

export const readTextEdits = (data: Uint8Array): ReadonlyMap<number, string> =>
  pipe(
    toEntries(parseJsonBytes(data)),
    (entries) => new Map(map(entries, (entry) => [entry.address, entry.text])),
  );
