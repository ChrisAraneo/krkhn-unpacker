import { map } from 'lodash-es';
import { pipe } from 'remeda';
import { match } from 'ts-pattern';
import { sliceBytes, toBase64FromBytes } from '@krkhn/common';
import { toMazoviaFromText } from '../../mazovia/to-mazovia-from-text';
import type { ExecutableText } from '../types/executable-text';
import type { LayoutEntry } from '../types/layout-entry';
import type { TextPool } from '../types/text-pool';

const toBytes = (
  data: Uint8Array,
  text: ExecutableText,
  edits: ReadonlyMap<number, string>,
): Uint8Array =>
  match(edits.has(text.at))
    .with(true, () => toMazoviaFromText(edits.get(text.at) ?? ''))
    .otherwise(() => sliceBytes(data, text.at, text.size));

export const createLayoutEntries = (
  data: Uint8Array,
  pool: TextPool,
  edits: ReadonlyMap<number, string>,
): readonly LayoutEntry[] =>
  map(pool.texts, (text) =>
    pipe(toBytes(data, text, edits), (bytes) => ({
      textAt: text.at,
      bytes,
      key: toBase64FromBytes(bytes),
    })),
  );
