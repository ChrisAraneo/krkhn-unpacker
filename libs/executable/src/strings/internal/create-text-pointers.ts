import { filter, map } from 'lodash-es';
import { pipe } from 'remeda';
import { computeFileOffset } from '../../image/compute-file-offset';
import { computeTextSize } from './compute-text-size';
import { isTextRun } from './is-text-run';
import { SOURCE_TYPE_OFFSET_32 } from '../../fixups/consts';
import { DATA_OBJECT } from '../consts';
import type { ExecutableImage } from '../../image/types/executable-image';
import type { ImageSlot } from '../types/image-slot';
import type { TextPointer } from '../types/text-pointer';

const FIRST_OBJECT = 1;

const toObjectBase = (image: ExecutableImage, object: number): number =>
  computeFileOffset(image, image.objects[object - FIRST_OBJECT]?.base ?? 0) ?? 0;

const toPointer = (image: ExecutableImage, slot: ImageSlot, base: number): TextPointer =>
  pipe(base + (slot.record.target ?? 0), (textAt) => ({
    at: slot.at,
    record: slot.record,
    textAt,
    size: computeTextSize(image.data, textAt),
  }));

export const createTextPointers = (
  image: ExecutableImage,
  slots: readonly ImageSlot[],
): readonly TextPointer[] =>
  pipe(toObjectBase(image, DATA_OBJECT), (base) =>
    filter(
      map(
        filter(
          slots,
          (slot) =>
            slot.record.object === DATA_OBJECT && slot.record.type === SOURCE_TYPE_OFFSET_32,
        ),
        (slot) => toPointer(image, slot, base),
      ),
      (pointer) => isTextRun(image.data, pointer.textAt, pointer.size),
    ),
  );
