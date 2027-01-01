import { find, findIndex } from 'lodash-es';
import { pipe } from 'remeda';
import { match } from 'ts-pattern';
import type { ExecutableImage } from './types/executable-image';

const FIRST_PAGE = 1;

const toLogicalPage = (image: ExecutableImage, physical: number): number =>
  findIndex(image.pages, (page) => page === physical) + FIRST_PAGE;

const toAddress = (
  image: ExecutableImage,
  logical: number,
  fromPages: number,
): number | undefined =>
  pipe(
    find(
      image.objects,
      (object) => logical >= object.firstPage && logical < object.firstPage + object.pageCount,
    ),
    (object) =>
      match(object)
        .with(undefined, () => undefined)
        .otherwise(
          (found) =>
            found.base +
            (logical - found.firstPage) * image.pageSize +
            (fromPages % image.pageSize),
        ),
  );

export const computeLinearAddress = (
  image: ExecutableImage,
  fileOffset: number,
): number | undefined =>
  match(fileOffset >= image.dataPagesAt)
    .with(true, (): number | undefined =>
      pipe(fileOffset - image.dataPagesAt, (fromPages) =>
        pipe(toLogicalPage(image, Math.trunc(fromPages / image.pageSize) + FIRST_PAGE), (logical) =>
          match(logical >= FIRST_PAGE)
            .with(true, (): number | undefined => toAddress(image, logical, fromPages))
            .otherwise(() => undefined),
        ),
      ),
    )
    .otherwise(() => undefined);
