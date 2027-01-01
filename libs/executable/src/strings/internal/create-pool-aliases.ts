import { filter, find, flatMap, map } from 'lodash-es';
import { pipe } from 'remeda';
import { match } from 'ts-pattern';
import type { ExecutableText } from '../types/executable-text';
import type { TextAlias } from '../types/text-alias';
import type { TextIndex } from '../types/text-index';

const findOwner = (texts: readonly ExecutableText[], target: number): ExecutableText | undefined =>
  find(texts, (text) => target > text.at && target < text.at + text.size);

const toAliases = (index: TextIndex, owner: ExecutableText, target: number): readonly TextAlias[] =>
  map(index.pointers.get(target) ?? [], (pointer) => ({
    at: pointer.at,
    record: pointer.record,
    textAt: owner.at,
    within: target - owner.at,
  }));

export const createPoolAliases = (
  index: TextIndex,
  texts: readonly ExecutableText[],
  at: number,
  end: number,
): readonly TextAlias[] =>
  flatMap(
    filter([...index.interior], (target) => target >= at && target < end),
    (target) =>
      pipe(findOwner(texts, target), (owner) =>
        match(owner)
          .with(undefined, (): readonly TextAlias[] => [])
          .otherwise((found) => toAliases(index, found, target)),
      ),
  );
