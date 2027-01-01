import { pipe } from 'remeda';
import { match } from 'ts-pattern';
import type { ExecutableImage } from './types/executable-image';

const FIRST_PAGE = 1;

export const computePageOffset = (image: ExecutableImage, page: number): number | undefined =>
  match(page >= FIRST_PAGE && page <= image.pageCount)
    .with(true, (): number | undefined =>
      pipe(image.pages[page - FIRST_PAGE] ?? 0, (physical) =>
        match(physical >= FIRST_PAGE)
          .with(
            true,
            (): number | undefined => image.dataPagesAt + (physical - FIRST_PAGE) * image.pageSize,
          )
          .otherwise(() => undefined),
      ),
    )
    .otherwise(() => undefined);
