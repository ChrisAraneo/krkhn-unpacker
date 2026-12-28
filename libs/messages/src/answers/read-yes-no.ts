import { toLower, trim } from 'lodash-es';
import { pipe } from 'remeda';
import { match } from 'ts-pattern';

export const readYesNo = (answer: string | undefined): boolean | undefined =>
  pipe(toLower(trim(answer ?? '')), (text) =>
    match(text)
      .with('yes', 'y', 'tak', 't', (): boolean | undefined => true)
      .with('no', 'n', 'nie', (): boolean | undefined => false)
      .otherwise(() => undefined),
  );
