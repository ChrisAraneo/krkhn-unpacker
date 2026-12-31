import { map } from 'lodash-es';
import { match } from 'ts-pattern';
import { MASK_DRAWN, NOT_DRAWN } from '../consts';

export const createRowMask = (row: Uint8Array): Uint8Array =>
  new Uint8Array(
    map(row, (pixel) =>
      match(pixel === NOT_DRAWN)
        .with(true, () => NOT_DRAWN)
        .otherwise(() => MASK_DRAWN),
    ),
  );
