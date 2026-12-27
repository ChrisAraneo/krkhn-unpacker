import { toLower, trim } from 'lodash-es';
import { pipe } from 'remeda';
import { match } from 'ts-pattern';

/**
 * Whether an answer accepts the note.  Only a word that means yes in one of
 * the two languages does: an empty line, which is what a user pressing return
 * to get past a prompt gives, does not.
 */
export const readAcceptance = (answer: string | undefined): boolean =>
  pipe(toLower(trim(answer ?? '')), (text) =>
    match(text)
      .with('yes', 'y', 'tak', 't', () => true)
      .otherwise(() => false),
  );
