import { head, split, trimEnd } from 'lodash-es';
import { toTextFromBytes } from '@krkhn/common';
import { NAME_SUFFIX, VERSION_SEPARATOR } from '../consts';

export const toRecordName = (data: Uint8Array): string =>
  trimEnd(head(split(toTextFromBytes(data), VERSION_SEPARATOR)) ?? '', NAME_SUFFIX);
