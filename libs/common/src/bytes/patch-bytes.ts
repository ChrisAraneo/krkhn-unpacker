import { cloneBytes } from './clone-bytes';
import { runEffect } from '../effects/run-effect';

export const patchBytes = (data: Uint8Array, offset: number, patch: Uint8Array): Uint8Array =>
  runEffect(cloneBytes(data), (copy) => copy.set(patch, offset));
