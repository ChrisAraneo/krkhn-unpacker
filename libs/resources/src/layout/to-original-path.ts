import { ORIGINALS_DIRECTORY, PATH_SEPARATOR } from './consts';

export const toOriginalPath = (path: string): string =>
  `${ORIGINALS_DIRECTORY}${PATH_SEPARATOR}${path}`;
