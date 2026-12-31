import type { ImageObject } from './image-object';

export interface ExecutableImage {
  data: Uint8Array;
  headerAt: number;
  pageCount: number;
  pageSize: number;
  dataPagesAt: number;
  objects: readonly ImageObject[];
  pages: readonly number[];
  fixupPageTableAt: number;
  fixupRecordsAt: number;
  entryObject: number;
  entryAddress: number;
}
