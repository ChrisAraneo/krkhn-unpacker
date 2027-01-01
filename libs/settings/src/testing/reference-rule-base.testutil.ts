import { join, size } from 'lodash-es';
import {
  NUL_BYTE,
  createJoinedBytes,
  runEffect,
  toBytesFromDoubleWord,
  toBytesFromText,
} from '@krkhn/common';

const NUL_TEXT = String.fromCharCode(NUL_BYTE);

export const REFERENCE_VERSION = 'V6.00';

export const REFERENCE_FUNCTIONS: readonly string[] = Object.freeze(['send', 'get-WN']);

export const REFERENCE_SYMBOLS: readonly string[] = Object.freeze(['FALSE', '', 'oddz']);

export const REFERENCE_FLOATS: readonly number[] = Object.freeze([0.5, 3]);

export const REFERENCE_INTEGERS: readonly number[] = Object.freeze([-1, 48]);

export const REFERENCE_BITMAPS: readonly (readonly number[])[] = Object.freeze([
  [0xaa, 0xbb],
  [0x01, 0x02, 0x03],
]);

export const REFERENCE_EXPRESSION_COUNT = 5207;

export const FUNCTION_TABLE_AT = 0x10;

export const SYMBOL_TABLE_AT = 36;

export const FLOAT_TABLE_AT = 56;

export const INTEGER_TABLE_AT = 76;

export const BITMAP_TABLE_AT = 88;

export const EXPRESSION_COUNT_AT = 103;

const toDoubleBytes = (value: number): Uint8Array =>
  runEffect(new Uint8Array(8), (data) => new DataView(data.buffer).setFloat64(0, value, true));

const toNameTableBytes = (names: readonly string[]): Uint8Array =>
  createJoinedBytes([
    toBytesFromDoubleWord(size(names)),
    toBytesFromDoubleWord(size(join(names, NUL_TEXT)) + 1),
    toBytesFromText(`${join(names, NUL_TEXT)}${NUL_TEXT}`),
  ]);

export const createReferenceRuleBaseBytes = (): Uint8Array =>
  createJoinedBytes([
    new Uint8Array([0x01, 0x02, 0x03, 0x04]),
    toBytesFromText('CLIPS'),
    new Uint8Array([NUL_BYTE]),
    toBytesFromText(REFERENCE_VERSION),
    new Uint8Array([NUL_BYTE]),
    toNameTableBytes(REFERENCE_FUNCTIONS),
    toNameTableBytes(REFERENCE_SYMBOLS),
    toBytesFromDoubleWord(2),
    toDoubleBytes(0.5),
    toDoubleBytes(3),
    toBytesFromDoubleWord(2),
    toBytesFromDoubleWord(-1),
    toBytesFromDoubleWord(48),
    toBytesFromDoubleWord(2),
    toBytesFromDoubleWord(7),
    new Uint8Array([0x02, 0xaa, 0xbb, 0x03, 0x01, 0x02, 0x03]),
    toBytesFromDoubleWord(REFERENCE_EXPRESSION_COUNT),
  ]);
