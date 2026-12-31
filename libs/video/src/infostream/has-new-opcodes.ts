import { FLAG_NEW_OPS } from './consts';
import type { InfoStreamHeader } from './types/info-stream-header';

export const hasNewOpcodes = (header: InfoStreamHeader): boolean =>
  (header.flags & FLAG_NEW_OPS) === FLAG_NEW_OPS;
