import { tryCatch } from 'ramda';

const toParsed = (text: string): unknown => JSON.parse(text);

export const parseJsonText = (text: string): unknown =>
  tryCatch(toParsed, (): unknown => undefined)(text);
