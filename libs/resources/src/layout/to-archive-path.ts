import { ARCHIVES_DIRECTORY, PATH_SEPARATOR } from './consts';

export const toArchivePath = (archive: string, entry: string, suffix: string): string =>
  `${ARCHIVES_DIRECTORY}${PATH_SEPARATOR}${archive}${PATH_SEPARATOR}${entry}${suffix}`;
