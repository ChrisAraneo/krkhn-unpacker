import { groupBy, map, toPairs } from 'lodash-es';
import { pipe } from 'remeda';
import { findInteriorTargets } from './find-interior-targets';
import type { ImageSlot } from '../types/image-slot';
import type { PointerEntry } from '../types/pointer-entry';
import type { SizeEntry } from '../types/size-entry';
import type { TextIndex } from '../types/text-index';
import type { TextPointer } from '../types/text-pointer';

const toSizes = (pointers: readonly TextPointer[]): ReadonlyMap<number, number> =>
  new Map(map(pointers, (pointer): SizeEntry => [pointer.textAt, pointer.size]));

const toPointers = (
  pointers: readonly TextPointer[],
): ReadonlyMap<number, readonly TextPointer[]> =>
  new Map(
    map(toPairs(groupBy(pointers, (pointer) => pointer.textAt)), ([at, group]): PointerEntry => [
      Number(at),
      group,
    ]),
  );

export const createTextIndex = (
  slots: readonly ImageSlot[],
  pointers: readonly TextPointer[],
): TextIndex =>
  pipe(toSizes(pointers), (sizes) => ({
    sizes,
    pointers: toPointers(pointers),
    interior: findInteriorTargets(sizes),
    sources: new Set(map(slots, (slot) => slot.at)),
  }));
