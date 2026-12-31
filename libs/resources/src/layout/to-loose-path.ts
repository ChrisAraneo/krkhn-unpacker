import { LOOSE_DIRECTORY, PATH_SEPARATOR } from './consts';

export const toLoosePath = (path: string, suffix: string): string =>
  `${LOOSE_DIRECTORY}${PATH_SEPARATOR}${path}${suffix}`;
