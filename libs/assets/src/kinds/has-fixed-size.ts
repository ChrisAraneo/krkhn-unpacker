import { match } from 'ts-pattern';
import {
  KIND_BATTLE_MAP,
  KIND_GAME_OPTIONS,
  KIND_INSTALL_CONFIG,
  KIND_MAIN_MAP,
  KIND_PALETTE,
  KIND_SAVE_GAME,
} from './consts';
import type { AssetKind } from './types/asset-kind';

export const hasFixedSize = (kind: AssetKind): boolean =>
  match(kind)
    .with(
      KIND_MAIN_MAP,
      KIND_BATTLE_MAP,
      KIND_PALETTE,
      KIND_INSTALL_CONFIG,
      KIND_GAME_OPTIONS,
      KIND_SAVE_GAME,
      () => true,
    )
    .otherwise(() => false);
