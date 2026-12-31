import { map } from 'lodash-es';
import { match } from 'ts-pattern';
import { MASK_DRAWN, NOT_DRAWN } from '../consts';

export const createMaskRow = (mask: Uint8Array): Uint8Array =>
  new Uint8Array(
    map(mask, (drawn) =>
      match(drawn === NOT_DRAWN)
        .with(true, () => NOT_DRAWN)
        .otherwise(() => MASK_DRAWN),
    ),
  );
