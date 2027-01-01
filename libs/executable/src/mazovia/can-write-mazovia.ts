import { isEmpty } from 'lodash-es';
import { findUnwritableCharacters } from './find-unwritable-characters';

export const canWriteMazovia = (text: string): boolean => isEmpty(findUnwritableCharacters(text));
