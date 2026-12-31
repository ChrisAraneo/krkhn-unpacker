import { ARCHIVES_DIRECTORY, ARCHIVE_NAME, PATH_SEPARATOR } from './consts';

export const toArchiveManifestPath = (archive: string): string =>
  `${ARCHIVES_DIRECTORY}${PATH_SEPARATOR}${archive}${PATH_SEPARATOR}${ARCHIVE_NAME}`;
