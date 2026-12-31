import { EXECUTABLE_DIRECTORY, PATH_SEPARATOR, TEXTS_NAME } from './consts';

export const toTextsPath = (path: string): string =>
  `${EXECUTABLE_DIRECTORY}${PATH_SEPARATOR}${path}.${TEXTS_NAME}`;
