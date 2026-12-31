import { trimStart } from 'lodash-es';
import { IMAGE_DIRECTORY, PATH_SEPARATOR } from './consts';

export const toImageTarget = (path: string): string =>
  `${IMAGE_DIRECTORY}${PATH_SEPARATOR}${trimStart(path, PATH_SEPARATOR)}`;
