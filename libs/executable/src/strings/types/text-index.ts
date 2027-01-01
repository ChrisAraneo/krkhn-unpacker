import type { TextPointer } from './text-pointer';

export interface TextIndex {
  sizes: ReadonlyMap<number, number>;
  pointers: ReadonlyMap<number, readonly TextPointer[]>;
  interior: ReadonlySet<number>;
  sources: ReadonlySet<number>;
}
