import {
  filter,
  flatMap,
  groupBy,
  initial,
  join,
  last,
  map,
  reduce,
  size,
  split,
  sortBy,
  sum,
  toPairs,
} from 'lodash-es';
import { match } from 'ts-pattern';
import {
  createJoinedBytes,
  createSizedBytes,
  toBytesFromDoubleWord,
  toBytesFromText,
} from '@krkhn/common';

export interface ReferenceArchiveFile {
  path: string;
  bytes: Uint8Array;
}

interface Block {
  table: string | undefined;
  file: ReferenceArchiveFile | undefined;
  size: number;
  at: number;
}

const HEADER_SIZE = 0x14;
const SLOT_SIZE = 26;
const SLOT_NAME_SIZE = 14;
const DIRECTORY_USED_SIZE = 4;
const KIND_FREE = 0;
const KIND_FILE = 1;
const KIND_DIRECTORY = 2;
const VERSION = 1;

const STALE_NAME = 'OLD_NAME.S32';
const STALE_OFFSET = 0x7fff0000;
const STALE_SIZE = 0x1234;

const toDirectory = (path: string): string => join(initial(split(path, '/')), '/');

const toName = (path: string): string => last(split(path, '/')) ?? '';

const toGroups = (
  files: readonly ReferenceArchiveFile[],
): readonly [string, ReferenceArchiveFile[]][] =>
  sortBy(toPairs(groupBy(files, (file) => toDirectory(file.path))), ([directory]) => directory);

const toRootFiles = (files: readonly ReferenceArchiveFile[]): readonly ReferenceArchiveFile[] =>
  filter(files, (file) => toDirectory(file.path) === '');

const toDirectories = (
  files: readonly ReferenceArchiveFile[],
): readonly [string, ReferenceArchiveFile[]][] =>
  filter(toGroups(files), ([directory]) => directory !== '');

const toBlocks = (files: readonly ReferenceArchiveFile[]): readonly Block[] => [
  ...map(toRootFiles(files), (file) => ({
    table: undefined,
    file,
    size: size(file.bytes),
    at: 0,
  })),
  ...flatMap(toDirectories(files), ([directory, inside]) => [
    {
      table: directory,
      file: undefined,
      size: DIRECTORY_USED_SIZE + size(inside) * SLOT_SIZE,
      at: 0,
    },
    ...map(inside, (file) => ({
      table: undefined,
      file,
      size: size(file.bytes),
      at: 0,
    })),
  ]),
];

const toPlacedBlocks = (blocks: readonly Block[], start: number): readonly Block[] =>
  reduce(
    blocks,
    (placed: readonly Block[], block) => [
      ...placed,
      { ...block, at: (last(placed)?.at ?? start) + (last(placed)?.size ?? 0) },
    ],
    [],
  );

const findBlock = (blocks: readonly Block[], path: string): Block | undefined =>
  last(filter(blocks, (block) => block.file?.path === path));

const findTable = (blocks: readonly Block[], directory: string): Block | undefined =>
  last(filter(blocks, (block) => block.table === directory));

const toSlotBytes = (name: string, kind: number, offset: number, length: number): Uint8Array =>
  createJoinedBytes([
    createSizedBytes(toBytesFromText(name), SLOT_NAME_SIZE),
    toBytesFromDoubleWord(kind),
    toBytesFromDoubleWord(offset),
    toBytesFromDoubleWord(length),
  ]);

const toFileSlot = (blocks: readonly Block[], file: ReferenceArchiveFile): Uint8Array =>
  toSlotBytes(
    toName(file.path),
    KIND_FILE,
    findBlock(blocks, file.path)?.at ?? 0,
    size(file.bytes),
  );

const toDirectorySlot = (
  blocks: readonly Block[],
  directory: string,
  inside: readonly ReferenceArchiveFile[],
): Uint8Array =>
  toSlotBytes(
    directory,
    KIND_DIRECTORY,
    findTable(blocks, directory)?.at ?? 0,
    size(inside) * SLOT_SIZE,
  );

const toTableBytes = (
  blocks: readonly Block[],
  inside: readonly ReferenceArchiveFile[],
): Uint8Array =>
  createJoinedBytes([
    toBytesFromDoubleWord(size(inside)),
    ...map(inside, (file) => toFileSlot(blocks, file)),
  ]);

const toDataBytes = (
  blocks: readonly Block[],
  files: readonly ReferenceArchiveFile[],
): Uint8Array =>
  createJoinedBytes(
    map(blocks, (block) =>
      match(block.table)
        .with(undefined, () => block.file?.bytes ?? new Uint8Array())
        .otherwise((directory) =>
          toTableBytes(
            blocks,
            filter(files, (file) => toDirectory(file.path) === directory),
          ),
        ),
    ),
  );

const toRootSlotCount = (files: readonly ReferenceArchiveFile[]): number =>
  size(toRootFiles(files)) + size(toDirectories(files)) + 1;

export const createReferenceArchiveBytes = (files: readonly ReferenceArchiveFile[]): Uint8Array => {
  const slotCount = toRootSlotCount(files);
  const dataAt = HEADER_SIZE + slotCount * SLOT_SIZE;
  const blocks = toPlacedBlocks(toBlocks(files), dataAt);
  return createJoinedBytes([
    toBytesFromText('llrs'),
    toBytesFromDoubleWord(VERSION),
    toBytesFromDoubleWord(slotCount),
    toBytesFromDoubleWord(0),
    toBytesFromDoubleWord(size(toRootFiles(files)) + size(toDirectories(files))),
    ...map(toRootFiles(files), (file) => toFileSlot(blocks, file)),
    ...map(toDirectories(files), ([directory, inside]) =>
      toDirectorySlot(blocks, directory, inside),
    ),
    toSlotBytes(STALE_NAME, KIND_FREE, STALE_OFFSET, STALE_SIZE),
    toDataBytes(blocks, files),
  ]);
};

export const REFERENCE_ARCHIVE_STALE_NAME = STALE_NAME;

export const countReferenceArchiveBytes = (files: readonly ReferenceArchiveFile[]): number =>
  HEADER_SIZE +
  toRootSlotCount(files) * SLOT_SIZE +
  sum(map(toBlocks(files), (block) => block.size));
