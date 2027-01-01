import { pipe } from 'remeda';
import { P, match } from 'ts-pattern';
import { toBytesFromBase64 } from '@krkhn/common';
import { parseJsonBytes } from '../json/parse-json-bytes';
import { SUFFIX_JSON } from './consts';
import type { AssetFiles } from './types/asset-files';

export const readPriorityBytes = (files: AssetFiles): Uint8Array | undefined =>
  pipe(parseJsonBytes(files.get(SUFFIX_JSON) ?? new Uint8Array()), (document) =>
    match(document)
      .with({ text: P.string }, (found): Uint8Array | undefined => toBytesFromBase64(found.text))
      .otherwise(() => undefined),
  );
