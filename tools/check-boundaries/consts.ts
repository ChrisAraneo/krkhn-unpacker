import * as path from 'node:path';

export const ROOT = path.resolve(import.meta.dirname, '..', '..');

export const ALIAS_PREFIX = '@krkhn/';

export const COMMON_LIB = 'common';

export const SKIPPED_DIRECTORIES: readonly string[] = Object.freeze(['node_modules', 'dist']);
