import { reduce } from 'lodash-es';
import {
  createFilledBytes,
  createJoinedBytes,
  patchBytes,
  toBytesFromDoubleWord,
  toBytesFromWord,
} from '@krkhn/common';
import type { GameOptions } from '../../options-cfg/types/game-options';
import type { PlayerRecord } from '../types/player-record';
import type { PortState } from '../types/port-state';
import type { TurnState } from '../types/turn-state';
import type { WorldCell } from '../types/world-cell';
import type { WorldHeader } from '../types/world-header';

const WORLD_BYTES = 0x8f29e;

export const REFERENCE_CELL: WorldCell = Object.freeze({ layers: [0x100, 0x2cc, 0x333] });

export const REFERENCE_CELL_X = 2;

export const REFERENCE_CELL_Y = 3;

export const REFERENCE_CELL_TIMERS: readonly number[] = Object.freeze([0xdeadbeef, 0xcafebabe]);

export const REFERENCE_HEADER: WorldHeader = Object.freeze({
  width: 100,
  height: 90,
  viewX: 5,
  viewY: 7,
  season: 2,
  mission: -1,
  missionFlag: 1,
  turn: 42,
});

export const REFERENCE_TURN: TurnState = Object.freeze({ currentPlayer: 1, viewPlayer: 0 });

export const REFERENCE_OPTIONS: GameOptions = Object.freeze({
  animations: 1,
  grid: 0,
  debugText: 0,
  fastMove: 0,
  music: 1,
  sfx: 1,
  scrollSpeed: 8,
  mouseSpeed: 8,
  brightness: -4,
});

export const REFERENCE_PORT: PortState = Object.freeze({
  x: 12,
  y: 34,
  arrivalTurn: 9,
  exists: 1,
  supply: 4,
  shipPresent: 1,
});

export const REFERENCE_NAME_BYTES: readonly number[] = Object.freeze([
  0x4b, 0x72, 0x69, 0x73, 0x00, 0x20, 0x65, 0x00, 0x00, 0x00, 0x00,
]);

export const REFERENCE_PLAYER: PlayerRecord = Object.freeze({
  active: 1,
  name: 'Kris',
  viewX: 3,
  viewY: 4,
  minimapOn: 1,
  human: 1,
  intelligence: 2,
  showEvents: 1,
  christian: 0,
  mainCastle: 7,
  techLevel: 3,
  techLevelSeen: 2,
  battleActed: 1,
  battleIdle: 0,
  prisoners: [
    { type: 0x21, owner: 2, x: 10, y: 20 },
    { type: -1, owner: 0, x: 0, y: 0 },
    { type: -1, owner: 0, x: 0, y: 0 },
    { type: -1, owner: 0, x: 0, y: 0 },
    { type: -1, owner: 0, x: 0, y: 0 },
    { type: -1, owner: 0, x: 0, y: 0 },
    { type: -1, owner: 0, x: 0, y: 0 },
    { type: -1, owner: 0, x: 0, y: 0 },
    { type: -1, owner: 0, x: 0, y: 0 },
    { type: -1, owner: 0, x: 0, y: 0 },
  ],
  battleScore: -3,
  queenMood: -1,
  queenPortrait: 4,
  queenNextTurn: 50,
});

export const REFERENCE_PLAYER_INDEX = 0;

export const REFERENCE_EXPLORED_X = 2;

export const REFERENCE_EXPLORED_Y = 3;

export const REFERENCE_TRAP_PLAYER = 1;

export const REFERENCE_OCCUPANT = -32763;

const PRISONER_TAIL: readonly number[] = Object.freeze([0xff, 0x00, 0x00, 0x00, 0x00, 0x00]);

const toPrisonerTailBytes = (): Uint8Array =>
  createJoinedBytes(
    reduce(
      [1, 2, 3, 4, 5, 6, 7, 8, 9],
      (parts: Uint8Array[]) => [...parts, new Uint8Array(PRISONER_TAIL)],
      [],
    ),
  );

const PATCHES: readonly (readonly [number, Uint8Array])[] = Object.freeze([
  [0x222e0, toBytesFromDoubleWord(100)],
  [0x222e4, toBytesFromDoubleWord(90)],
  [0x222e8, toBytesFromDoubleWord(5)],
  [0x222ec, toBytesFromDoubleWord(7)],
  [0x222f0, new Uint8Array([2])],
  [0x222f1, toBytesFromDoubleWord(-1)],
  [0x222f5, new Uint8Array([1])],
  [0x222f6, toBytesFromWord(42)],
  [0x23ec3, toBytesFromDoubleWord(1)],
  [0x23ec7, toBytesFromDoubleWord(0)],
  [
    0x23ecb,
    createJoinedBytes([
      toBytesFromDoubleWord(1),
      toBytesFromDoubleWord(0),
      toBytesFromDoubleWord(0),
      toBytesFromDoubleWord(0),
      toBytesFromDoubleWord(1),
      toBytesFromDoubleWord(1),
      new Uint8Array([8, 8, 0xfc]),
    ]),
  ],
  [0x222f8, toBytesFromDoubleWord(1)],
  [0x222fc, new Uint8Array(REFERENCE_NAME_BYTES)],
  [0x22307, toBytesFromDoubleWord(3)],
  [0x2230b, toBytesFromDoubleWord(4)],
  [0x2230f, toBytesFromDoubleWord(1)],
  [0x22313, toBytesFromDoubleWord(1)],
  [0x22317, toBytesFromDoubleWord(2)],
  [0x2231b, toBytesFromDoubleWord(1)],
  [0x2231f, toBytesFromDoubleWord(0)],
  [0x22323, toBytesFromDoubleWord(7)],
  [0x22327, new Uint8Array([3, 2])],
  [0x22329, toBytesFromDoubleWord(1)],
  [0x2232d, toBytesFromDoubleWord(0)],
  [0x22331 + 2 * 13, new Uint8Array([0x08])],
  [
    0x22845,
    createJoinedBytes([new Uint8Array([0x21, 0x02]), toBytesFromWord(10), toBytesFromWord(20)]),
  ],
  [0x22845 + 6, toPrisonerTailBytes()],
  [0x22881, toBytesFromWord(-3)],
  [0x22883, new Uint8Array([0xff, 0x04])],
  [0x22885, toBytesFromWord(50)],
  [
    0x00b1a,
    createJoinedBytes([
      toBytesFromWord(0x100),
      toBytesFromWord(0x2cc),
      toBytesFromWord(0x333),
      toBytesFromDoubleWord(0xdeadbeef),
      toBytesFromDoubleWord(0xcafebabe),
    ]),
  ],
  [0x87d56 + 2 * 200 + 3 * 2, toBytesFromWord(0x8005)],
  [0x8cb76 + 2 * 100 + 3, new Uint8Array([0x02])],
  [
    0x8f286,
    createJoinedBytes([
      toBytesFromDoubleWord(12),
      toBytesFromDoubleWord(34),
      toBytesFromDoubleWord(9),
      toBytesFromDoubleWord(1),
      toBytesFromDoubleWord(4),
      toBytesFromDoubleWord(1),
    ]),
  ],
]);

export const createReferenceWorld = (): Uint8Array =>
  reduce(
    PATCHES,
    (world: Uint8Array, [offset, bytes]) => patchBytes(world, offset, bytes),
    createFilledBytes(WORLD_BYTES, 0),
  );
