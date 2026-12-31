import { reduce } from 'lodash-es';
import { cloneBytes } from './clone-bytes';
import { runEffect } from '../effects/run-effect';
import type { BytePatch } from './types/byte-patch';

export const patchAllBytes = (data: Uint8Array, patches: readonly BytePatch[]): Uint8Array =>
  runEffect(cloneBytes(data), (copy) =>
    reduce(patches, (into, patch) => runEffect(into, () => into.set(patch.bytes, patch.at)), copy),
  );
