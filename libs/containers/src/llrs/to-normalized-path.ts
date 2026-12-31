import { replace, toUpper, trimStart } from 'lodash-es';
import { PATH_SEPARATOR } from './consts';

const BACKSLASHES = /\\/g;

export const toNormalizedPath = (path: string): string =>
  toUpper(trimStart(replace(path, BACKSLASHES, PATH_SEPARATOR), PATH_SEPARATOR));
