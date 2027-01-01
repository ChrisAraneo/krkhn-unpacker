import { pipe } from 'remeda';
import { match } from 'ts-pattern';
import { getByte, getWord, sliceBytes } from '@krkhn/common';
import { PALETTE_SIZE } from '../consts';
import { readControlCodes } from './read-control-codes';
import { toControlCode } from './to-control-code';
import type { ControlCodes } from './types/control-codes';
import type { FrameControls } from './types/frame-controls';
import type { InfoStreamHeader } from '../types/info-stream-header';

const CODE_SIZE = 1;

const BYTE_OPERAND = 1;

const WORD_OPERAND = 2;

const HOLD_BIAS = 1;

const toDelayed = (data: Uint8Array, at: number, controls: FrameControls): FrameControls =>
  pipe(getByte(data, at + CODE_SIZE), (delay) => ({
    ...controls,
    delay,
    ticks: delay - HOLD_BIAS,
    at: at + CODE_SIZE + BYTE_OPERAND,
  }));

const toHeld = (data: Uint8Array, at: number, controls: FrameControls): FrameControls => ({
  ...controls,
  ticks: getWord(data, at + CODE_SIZE) - HOLD_BIAS,
  at: at + CODE_SIZE + WORD_OPERAND,
});

const toPaletted = (data: Uint8Array, at: number, controls: FrameControls): FrameControls => ({
  ...controls,
  palette: sliceBytes(data, at + CODE_SIZE, PALETTE_SIZE),
  at: at + CODE_SIZE + PALETTE_SIZE,
});

export const parseFrameControls = (
  data: Uint8Array,
  header: InfoStreamHeader,
  at: number,
  controls: FrameControls,
): FrameControls =>
  pipe(readControlCodes(header), (codes: ControlCodes) =>
    pipe(toControlCode(getByte(data, at), header), (code) =>
      match(code)
        .when(
          (value) => value === codes.delay,
          () =>
            pipe(toDelayed(data, at, controls), (next) =>
              parseFrameControls(data, header, next.at, next),
            ),
        )
        .when(
          (value) => value === codes.hold,
          () =>
            pipe(toHeld(data, at, controls), (next) =>
              parseFrameControls(data, header, next.at, next),
            ),
        )
        .when(
          (value) => value === codes.palette,
          () =>
            pipe(toPaletted(data, at, controls), (next) =>
              parseFrameControls(data, header, next.at, next),
            ),
        )
        .when(
          (value) => value === codes.end,
          (): FrameControls => ({ ...controls, at: at + CODE_SIZE, picture: false }),
        )
        .otherwise((): FrameControls => ({ ...controls, at, picture: true })),
    ),
  );
