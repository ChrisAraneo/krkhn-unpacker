import { dropRight, split } from 'lodash-es';
import { NUL_BYTE, toTextFromBytes } from '@krkhn/common';

const NUL_TEXT = String.fromCharCode(NUL_BYTE);

export const createNameList = (data: Uint8Array): string[] =>
  dropRight(split(toTextFromBytes(data), NUL_TEXT), 1);
