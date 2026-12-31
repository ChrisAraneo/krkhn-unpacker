import { SUFFIX_BIN } from './consts';
import type { AssetFiles } from './types/asset-files';

export const readRuleBaseBytes = (files: AssetFiles): Uint8Array | undefined =>
  files.get(SUFFIX_BIN);
