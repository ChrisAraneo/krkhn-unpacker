import { reduce, replace, toPairs } from 'lodash-es';

export const formatMessage = (
  message: string,
  values: Readonly<Record<string, string | number>>,
): string =>
  reduce(
    toPairs(values),
    (text, [name, value]) => replace(text, `{${name}}`, String(value)),
    message,
  );
