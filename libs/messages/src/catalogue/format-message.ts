import { reduce, replace, toPairs } from 'lodash-es';

/**
 * Fills the `{name}` places of a message in.  A name the values do not carry
 * is left as it stands, which is what shows in the output that a message was
 * given the wrong values rather than quietly saying nothing.
 */
export const formatMessage = (
  message: string,
  values: Readonly<Record<string, string | number>>,
): string =>
  reduce(
    toPairs(values),
    (text, [name, value]) => replace(text, `{${name}}`, String(value)),
    message,
  );
