import { SUFFIX_NONE } from './consts';
import type { AssetFile } from './types/asset-file';

export const createRawFiles = (data: Uint8Array): readonly AssetFile[] => [
  { suffix: SUFFIX_NONE, bytes: data, editable: true },
];
