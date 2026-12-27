import { P, match } from 'ts-pattern';

const { instanceOf, string } = P;

const UNKNOWN_ERROR = 'Unknown error';

export const formatErrorMessage = (error: unknown): string =>
  match(error)
    .with(instanceOf(Error), (caught) => caught.message)
    .with(string, (text) => text)
    .otherwise(() => UNKNOWN_ERROR);
