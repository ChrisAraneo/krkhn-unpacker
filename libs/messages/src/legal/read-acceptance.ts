import { toLower, trim } from 'lodash-es';
import { pipe } from 'remeda';
import { match } from 'ts-pattern';

export const readAcceptance = (answer: string | undefined): boolean =>
  pipe(toLower(trim(answer ?? '')), (text) =>
    match(text)
      .with('yes', 'y', 'tak', 't', () => true)
      .otherwise(() => false),
  );
