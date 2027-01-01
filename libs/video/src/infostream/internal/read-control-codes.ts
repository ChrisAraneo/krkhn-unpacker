import { match } from 'ts-pattern';
import {
  CONTROL_DELAY_NEW,
  CONTROL_DELAY_OLD,
  CONTROL_END_NEW,
  CONTROL_END_OLD,
  CONTROL_HOLD_NEW,
  CONTROL_HOLD_OLD,
  CONTROL_PALETTE_NEW,
  CONTROL_PALETTE_OLD,
} from '../consts';
import { hasNewOpcodes } from '../has-new-opcodes';
import type { ControlCodes } from './types/control-codes';
import type { InfoStreamHeader } from '../types/info-stream-header';

export const readControlCodes = (header: InfoStreamHeader): ControlCodes =>
  match(hasNewOpcodes(header))
    .with(true, (): ControlCodes => ({
      delay: CONTROL_DELAY_NEW,
      hold: CONTROL_HOLD_NEW,
      palette: CONTROL_PALETTE_NEW,
      end: CONTROL_END_NEW,
    }))
    .otherwise((): ControlCodes => ({
      delay: CONTROL_DELAY_OLD,
      hold: CONTROL_HOLD_OLD,
      palette: CONTROL_PALETTE_OLD,
      end: CONTROL_END_OLD,
    }));
