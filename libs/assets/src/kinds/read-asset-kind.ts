import { includes, last, split, toUpper } from 'lodash-es';
import { pipe } from 'remeda';
import { match } from 'ts-pattern';
import {
  KIND_ARCHIVE,
  KIND_BATTLE_MAP,
  KIND_COLOR_TABLE,
  KIND_EXECUTABLE,
  KIND_GAME_OPTIONS,
  KIND_INSTALL_CONFIG,
  KIND_MAIN_MAP,
  KIND_PALETTE,
  KIND_PICTURE,
  KIND_PRIORITY_LIST,
  KIND_RAW,
  KIND_RULE_BASE,
  KIND_SAVE_GAME,
  KIND_SOUND,
  KIND_SPRITE_SET,
  KIND_TEXT,
  KIND_VIDEO,
} from './consts';
import type { AssetKind } from './types/asset-kind';

const OPTIONS_NAME = 'OPTIONS.CFG';

const toUpperPath = (path: string): string => toUpper(path);

const toExtension = (path: string): string => `.${last(split(toUpperPath(path), '.')) ?? ''}`;

const toName = (path: string): string => last(split(toUpperPath(path), '/')) ?? '';

const isSave = (path: string): boolean => includes(toUpperPath(path), 'SAVE/');

const isStrategy = (path: string): boolean => includes(toUpperPath(path), 'STRATEG');

const toDataKind = (path: string): AssetKind =>
  match(isSave(path))
    .with(true, (): AssetKind => KIND_SAVE_GAME)
    .otherwise(() =>
      match(isStrategy(path))
        .with(true, (): AssetKind => KIND_RULE_BASE)
        .otherwise(() => KIND_RAW),
    );

const toConfigKind = (path: string): AssetKind =>
  match(toName(path))
    .with(OPTIONS_NAME, (): AssetKind => KIND_GAME_OPTIONS)
    .otherwise(() => KIND_INSTALL_CONFIG);

const toNamedKind = (path: string): AssetKind =>
  match(toName(path))
    .with('PRIOR', (): AssetKind => KIND_PRIORITY_LIST)
    .otherwise(() => KIND_RAW);

export const readAssetKind = (path: string): AssetKind =>
  pipe(toExtension(path), (extension) =>
    match(extension)
      .with('.S32', '.SFN', (): AssetKind => KIND_SPRITE_SET)
      .with('.PAL', '.PFN', '.COL', (): AssetKind => KIND_PALETTE)
      .with('.PCX', '.GFX', (): AssetKind => KIND_PICTURE)
      .with('.MTB', (): AssetKind => KIND_COLOR_TABLE)
      .with('.WAV', (): AssetKind => KIND_SOUND)
      .with('.MAP', (): AssetKind => KIND_MAIN_MAP)
      .with('.MAB', (): AssetKind => KIND_BATTLE_MAP)
      .with('.IS', (): AssetKind => KIND_VIDEO)
      .with('.EXE', (): AssetKind => KIND_EXECUTABLE)
      .with('.RES', (): AssetKind => KIND_ARCHIVE)
      .with('.TXT', (): AssetKind => KIND_TEXT)
      .with('.CFG', () => toConfigKind(path))
      .with('.DAT', () => toDataKind(path))
      .otherwise(() => toNamedKind(path)),
  );
