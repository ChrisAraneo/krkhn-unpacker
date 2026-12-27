import { toLower, trim } from 'lodash-es';
import { pipe } from 'remeda';
import { match } from 'ts-pattern';

/**
 * Whether an answer means yes or no, in either language, or neither -- which is
 * what a question asks again about.
 *
 * An empty line is neither: the question that asked it offers what it would
 * keep, and keeping it is the caller's business, not this one's.
 */
export const readYesNo = (answer: string | undefined): boolean | undefined =>
  pipe(toLower(trim(answer ?? '')), (text) =>
    match(text)
      .with('yes', 'y', 'tak', 't', (): boolean | undefined => true)
      .with('no', 'n', 'nie', (): boolean | undefined => false)
      .otherwise(() => undefined),
  );
