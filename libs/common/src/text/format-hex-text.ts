import { padStart } from 'lodash-es';

const HEX_RADIX = 16;
const PAD_CHARACTER = '0';

export const formatHexText = (value: number, width: number): string =>
  padStart(value.toString(HEX_RADIX), width, PAD_CHARACTER);
