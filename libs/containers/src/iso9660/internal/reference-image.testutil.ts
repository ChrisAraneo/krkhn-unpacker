import { map, range, size } from 'lodash-es';
import { pipe } from 'remeda';
import { match } from 'ts-pattern';
import {
  createFilledBytes,
  createJoinedBytes,
  patchBytes,
  sliceBytes,
  toBytesFromDoubleWord,
  toBytesFromText,
} from '@krkhn/common';
import {
  DESCRIPTOR_MAGIC,
  DESCRIPTOR_MAGIC_OFFSET,
  DESCRIPTOR_SECTOR,
  DESCRIPTOR_TYPE_OFFSET,
  DESCRIPTOR_TYPE_PRIMARY,
  RECORD_FLAG_DIRECTORY,
  RECORD_NAME_OFFSET,
  ROOT_RECORD_OFFSET,
  SECTOR_SIZE,
  VOLUME_NAME_OFFSET,
  VOLUME_NAME_SIZE,
} from '../consts';
import type { ReadImageBytes } from '../types/read-image-bytes';

export const VOLUME_NAME = 'KRKHN';
export const ROOT_SECTOR = 17;
export const FILE_SECTOR = 18;
export const DIRECTORY_SECTOR = 19;
export const CHILD_SECTOR = 20;
export const SELF_NAME = String.fromCharCode(0);
export const PARENT_NAME = String.fromCharCode(1);
export const RAW_SIZE = 2352;
export const RAW_USER_OFFSET = 16;

const toBigEndianDoubleWord = (value: number): Uint8Array =>
  new Uint8Array([
    (value >>> 24) & 0xff,
    (value >>> 16) & 0xff,
    (value >>> 8) & 0xff,
    value & 0xff,
  ]);

const toBigEndianWord = (value: number): Uint8Array =>
  new Uint8Array([(value >>> 8) & 0xff, value & 0xff]);

const computeRecordSize = (nameSize: number): number =>
  RECORD_NAME_OFFSET + nameSize + ((nameSize + 1) % 2);

const createPaddedName = (name: string, count: number): Uint8Array =>
  createJoinedBytes([toBytesFromText(name), createFilledBytes(count - size(name), 0x20)]);

export const createRecord = (
  name: string,
  isDirectory: boolean,
  extent: number,
  byteCount: number,
): Uint8Array =>
  pipe(computeRecordSize(size(name)), (recordSize) =>
    createJoinedBytes([
      new Uint8Array([recordSize, 0]),
      toBytesFromDoubleWord(extent),
      toBigEndianDoubleWord(extent),
      toBytesFromDoubleWord(byteCount),
      toBigEndianDoubleWord(byteCount),
      createFilledBytes(7, 0),
      new Uint8Array([
        match(isDirectory)
          .with(true, () => RECORD_FLAG_DIRECTORY)
          .otherwise(() => 0),
        0,
        0,
      ]),
      toBytesFromDoubleWord(1).subarray(0, 2),
      toBigEndianWord(1),
      new Uint8Array([size(name)]),
      toBytesFromText(name),
      createFilledBytes(recordSize - RECORD_NAME_OFFSET - size(name), 0),
    ]),
  );

const createPaddedSector = (bytes: Uint8Array): Uint8Array =>
  createJoinedBytes([bytes, createFilledBytes(SECTOR_SIZE - size(bytes), 0)]);

const createDescriptor = (root: Uint8Array): Uint8Array =>
  pipe(
    createFilledBytes(SECTOR_SIZE, 0),
    (sector) =>
      patchBytes(sector, DESCRIPTOR_TYPE_OFFSET, new Uint8Array([DESCRIPTOR_TYPE_PRIMARY])),
    (sector) => patchBytes(sector, DESCRIPTOR_MAGIC_OFFSET, toBytesFromText(DESCRIPTOR_MAGIC)),
    (sector) =>
      patchBytes(sector, VOLUME_NAME_OFFSET, createPaddedName(VOLUME_NAME, VOLUME_NAME_SIZE)),
    (sector) => patchBytes(sector, ROOT_RECORD_OFFSET, root),
  );

export const createReferenceImage = (): Uint8Array =>
  createJoinedBytes([
    createFilledBytes(DESCRIPTOR_SECTOR * SECTOR_SIZE, 0),
    createDescriptor(createRecord(SELF_NAME, true, ROOT_SECTOR, SECTOR_SIZE)),
    createPaddedSector(
      createJoinedBytes([
        createRecord(SELF_NAME, true, ROOT_SECTOR, SECTOR_SIZE),
        createRecord(PARENT_NAME, true, ROOT_SECTOR, SECTOR_SIZE),
        createRecord('A.TXT;1', false, FILE_SECTOR, 3),
        createRecord('D', true, DIRECTORY_SECTOR, SECTOR_SIZE),
      ]),
    ),
    createPaddedSector(toBytesFromText('abc')),
    createPaddedSector(
      createJoinedBytes([
        createRecord(SELF_NAME, true, DIRECTORY_SECTOR, SECTOR_SIZE),
        createRecord(PARENT_NAME, true, ROOT_SECTOR, SECTOR_SIZE),
        createRecord('B.TXT;1', false, CHILD_SECTOR, 2),
      ]),
    ),
    createPaddedSector(toBytesFromText('xy')),
  ]);

export const createRawReferenceImage = (): Uint8Array =>
  pipe(createReferenceImage(), (image) =>
    createJoinedBytes(
      map(range(0, size(image), SECTOR_SIZE), (at) =>
        createJoinedBytes([
          createFilledBytes(RAW_USER_OFFSET, 0xff),
          sliceBytes(image, at, SECTOR_SIZE),
          createFilledBytes(RAW_SIZE - RAW_USER_OFFSET - SECTOR_SIZE, 0xff),
        ]),
      ),
    ),
  );

export const createReferenceRead =
  (image: Uint8Array): ReadImageBytes =>
  (offset, count) =>
    pipe(sliceBytes(image, offset, count), (got) =>
      createJoinedBytes([got, createFilledBytes(count - size(got), 0)]),
    );
