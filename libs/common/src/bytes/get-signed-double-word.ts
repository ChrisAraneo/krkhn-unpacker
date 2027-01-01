import { getDoubleWord } from './get-double-word';
import { toSignedDoubleWord } from './to-signed-double-word';

export const getSignedDoubleWord = (data: Uint8Array, offset: number): number =>
  toSignedDoubleWord(getDoubleWord(data, offset));
