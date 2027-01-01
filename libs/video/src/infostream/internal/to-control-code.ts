import { match } from 'ts-pattern';
import { CONTROL_OLD_MASK } from '../consts';
import { hasNewOpcodes } from '../has-new-opcodes';
import type { InfoStreamHeader } from '../types/info-stream-header';

export const toControlCode = (byte: number, header: InfoStreamHeader): number =>
  match(hasNewOpcodes(header))
    .with(true, () => byte)
    .otherwise(() => byte & CONTROL_OLD_MASK);
