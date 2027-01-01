import { findIndex } from 'lodash-es';
import { pipe } from 'remeda';
import { match } from 'ts-pattern';
import type { ExecutableImage } from '../image/types/executable-image';

const FIRST_PAGE = 1;

export const findLogicalPage = (image: ExecutableImage, fileOffset: number): number | undefined =>
  match(fileOffset >= image.dataPagesAt)
    .with(true, (): number | undefined =>
      pipe(Math.trunc((fileOffset - image.dataPagesAt) / image.pageSize) + FIRST_PAGE, (physical) =>
        pipe(
          findIndex(image.pages, (page) => page === physical),
          (index) =>
            match(index >= 0)
              .with(true, (): number | undefined => index + FIRST_PAGE)
              .otherwise(() => undefined),
        ),
      ),
    )
    .otherwise(() => undefined);
