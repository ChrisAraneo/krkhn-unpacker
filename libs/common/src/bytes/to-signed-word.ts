import { WORD_BITS } from './consts';

export const toSignedWord = (word: number): number => (word << WORD_BITS) >> WORD_BITS;
