import { createJoinedBytes, patchBytes, toBytesFromDoubleWord } from '@krkhn/common';
import { PORT_OFFSET } from './consts';
import type { PortState } from './types/port-state';

export const patchPortState = (world: Uint8Array, port: PortState): Uint8Array =>
  patchBytes(
    world,
    PORT_OFFSET,
    createJoinedBytes([
      toBytesFromDoubleWord(port.x),
      toBytesFromDoubleWord(port.y),
      toBytesFromDoubleWord(port.arrivalTurn),
      toBytesFromDoubleWord(port.exists),
      toBytesFromDoubleWord(port.supply),
      toBytesFromDoubleWord(port.shipPresent),
    ]),
  );
