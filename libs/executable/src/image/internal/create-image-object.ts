import { getDoubleWord } from '@krkhn/common';
import {
  OBJECT_BASE_OFFSET,
  OBJECT_FIRST_PAGE_OFFSET,
  OBJECT_FLAGS_OFFSET,
  OBJECT_PAGE_COUNT_OFFSET,
  OBJECT_SIZE,
  OBJECT_VIRTUAL_SIZE_OFFSET,
} from '../consts';
import type { ImageObject } from '../types/image-object';

export const createImageObject = (
  data: Uint8Array,
  tableAt: number,
  index: number,
): ImageObject => ({
  virtualSize: getDoubleWord(data, tableAt + index * OBJECT_SIZE + OBJECT_VIRTUAL_SIZE_OFFSET),
  base: getDoubleWord(data, tableAt + index * OBJECT_SIZE + OBJECT_BASE_OFFSET),
  flags: getDoubleWord(data, tableAt + index * OBJECT_SIZE + OBJECT_FLAGS_OFFSET),
  firstPage: getDoubleWord(data, tableAt + index * OBJECT_SIZE + OBJECT_FIRST_PAGE_OFFSET),
  pageCount: getDoubleWord(data, tableAt + index * OBJECT_SIZE + OBJECT_PAGE_COUNT_OFFSET),
});
