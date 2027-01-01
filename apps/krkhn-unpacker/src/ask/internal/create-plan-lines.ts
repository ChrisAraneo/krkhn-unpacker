import { match } from 'ts-pattern';
import { formatMessage } from '@krkhn/messages';
import { MODE_UNPACK } from '../../choices/consts';
import type { MessageCatalogue } from '@krkhn/messages';
import type { RunChoices } from '../../choices/types/run-choices';

const toPackLine = (choices: RunChoices, catalogue: MessageCatalogue): string =>
  match(choices.inPlace)
    .with(true, () =>
      formatMessage(catalogue.question.planInPlace, {
        input: choices.input,
        out: choices.game,
      }),
    )
    .otherwise(() =>
      formatMessage(catalogue.question.planPack, { input: choices.input, out: choices.out }),
    );

export const createPlanLines = (
  choices: RunChoices,
  catalogue: MessageCatalogue,
): readonly string[] => [
  '',
  catalogue.question.plan,
  match(choices.mode)
    .with(MODE_UNPACK, () =>
      formatMessage(catalogue.question.planUnpack, { game: choices.game, out: choices.out }),
    )
    .otherwise(() => toPackLine(choices, catalogue)),
];
