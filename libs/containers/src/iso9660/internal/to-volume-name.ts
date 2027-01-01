import { trimEnd } from 'lodash-es';
import { sliceBytes, toTextFromBytes } from '@krkhn/common';
import { VOLUME_NAME_OFFSET, VOLUME_NAME_PADDING, VOLUME_NAME_SIZE } from '../consts';

export const toVolumeName = (descriptor: Uint8Array): string =>
  trimEnd(
    toTextFromBytes(sliceBytes(descriptor, VOLUME_NAME_OFFSET, VOLUME_NAME_SIZE)),
    VOLUME_NAME_PADDING,
  );
