import { getWord } from './get-word';
import { toSignedWord } from './to-signed-word';

export const getSignedWord = (data: Uint8Array, offset: number): number =>
  toSignedWord(getWord(data, offset));
