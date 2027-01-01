import { getSignedDoubleWord } from '@krkhn/common';
import {
  PORT_ARRIVAL_OFFSET,
  PORT_EXISTS_OFFSET,
  PORT_OFFSET,
  PORT_SHIP_OFFSET,
  PORT_SUPPLY_OFFSET,
  PORT_X_OFFSET,
  PORT_Y_OFFSET,
} from './consts';
import type { PortState } from './types/port-state';

export const readPortState = (world: Uint8Array): PortState => ({
  x: getSignedDoubleWord(world, PORT_OFFSET + PORT_X_OFFSET),
  y: getSignedDoubleWord(world, PORT_OFFSET + PORT_Y_OFFSET),
  arrivalTurn: getSignedDoubleWord(world, PORT_OFFSET + PORT_ARRIVAL_OFFSET),
  exists: getSignedDoubleWord(world, PORT_OFFSET + PORT_EXISTS_OFFSET),
  supply: getSignedDoubleWord(world, PORT_OFFSET + PORT_SUPPLY_OFFSET),
  shipPresent: getSignedDoubleWord(world, PORT_OFFSET + PORT_SHIP_OFFSET),
});
