import { pipe } from 'remeda';
import { match } from 'ts-pattern';
import { computePageOffset } from './compute-page-offset';
import { findImageObject } from './find-image-object';
import type { ExecutableImage } from './types/executable-image';
import type { ImageObject } from './types/image-object';

const toFileOffset = (
  image: ExecutableImage,
  object: ImageObject,
  within: number,
): number | undefined =>
  pipe(Math.trunc(within / image.pageSize), (page) =>
    match(page < object.pageCount)
      .with(true, (): number | undefined =>
        pipe(computePageOffset(image, object.firstPage + page), (at) =>
          match(at)
            .with(undefined, () => undefined)
            .otherwise((start) => start + (within % image.pageSize)),
        ),
      )
      .otherwise(() => undefined),
  );

export const computeFileOffset = (image: ExecutableImage, linear: number): number | undefined =>
  pipe(findImageObject(image, linear), (object) =>
    match(object)
      .with(undefined, () => undefined)
      .otherwise((found) => toFileOffset(image, found, linear - found.base)),
  );
