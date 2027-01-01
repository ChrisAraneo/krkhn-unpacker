import { map, range } from 'lodash-es';
import { pipe } from 'remeda';
import { cloneBytes, getDoubleWord } from '@krkhn/common';
import {
  LE_DATA_PAGES_OFFSET,
  LE_ENTRY_ADDRESS_OFFSET,
  LE_ENTRY_OBJECT_OFFSET,
  LE_FIXUP_PAGE_TABLE_OFFSET,
  LE_FIXUP_RECORDS_OFFSET,
  LE_OBJECT_COUNT_OFFSET,
  LE_OBJECT_TABLE_OFFSET,
  LE_PAGE_COUNT_OFFSET,
  LE_PAGE_MAP_OFFSET,
  LE_PAGE_SIZE_OFFSET,
} from '../consts';
import { createImageObject } from './create-image-object';
import { createPageMap } from './create-page-map';
import type { ExecutableImage } from '../types/executable-image';

const toField = (data: Uint8Array, headerAt: number, offset: number): number =>
  getDoubleWord(data, headerAt + offset);

export const createReadImage = (data: Uint8Array, headerAt: number): ExecutableImage =>
  pipe(toField(data, headerAt, LE_PAGE_COUNT_OFFSET), (pageCount) => ({
    data: cloneBytes(data),
    headerAt,
    pageCount,
    pageSize: toField(data, headerAt, LE_PAGE_SIZE_OFFSET),
    dataPagesAt: toField(data, headerAt, LE_DATA_PAGES_OFFSET),
    objects: map(range(toField(data, headerAt, LE_OBJECT_COUNT_OFFSET)), (index) =>
      createImageObject(data, headerAt + toField(data, headerAt, LE_OBJECT_TABLE_OFFSET), index),
    ),
    pages: createPageMap(data, headerAt + toField(data, headerAt, LE_PAGE_MAP_OFFSET), pageCount),
    fixupPageTableAt: headerAt + toField(data, headerAt, LE_FIXUP_PAGE_TABLE_OFFSET),
    fixupRecordsAt: headerAt + toField(data, headerAt, LE_FIXUP_RECORDS_OFFSET),
    entryObject: toField(data, headerAt, LE_ENTRY_OBJECT_OFFSET),
    entryAddress: toField(data, headerAt, LE_ENTRY_ADDRESS_OFFSET),
  }));
