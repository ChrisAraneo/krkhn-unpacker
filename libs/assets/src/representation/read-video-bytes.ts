import { SUFFIX_NONE } from './consts';
import type { AssetFiles } from './types/asset-files';

export const readVideoBytes = (files: AssetFiles): Uint8Array | undefined => files.get(SUFFIX_NONE);
