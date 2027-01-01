import { every, size } from 'lodash-es';
import { match } from 'ts-pattern';
import { TERMINATOR_SIZE } from '../consts';
import { isTextByte } from './is-text-byte';

export const isTextRun = (data: Uint8Array, at: number, count: number): boolean =>
  match(at >= 0 && at + count + TERMINATOR_SIZE <= size(data))
    .with(true, () => every(data.subarray(at, at + count), (byte) => isTextByte(byte)))
    .otherwise(() => false);
