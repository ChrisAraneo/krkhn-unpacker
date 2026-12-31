import { join, split } from 'lodash-es';
import { pipe } from 'remeda';
import { MAZOVIA_NEW_LINE_TEXT, MAZOVIA_RETURN } from '../consts';

const RETURN_TEXT = String.fromCharCode(MAZOVIA_RETURN);

const RETURN_AND_NEW_LINE_TEXT = `${RETURN_TEXT}${MAZOVIA_NEW_LINE_TEXT}`;

export const toPlainLines = (text: string): string =>
  pipe(
    text,
    (value) => join(split(value, RETURN_AND_NEW_LINE_TEXT), MAZOVIA_NEW_LINE_TEXT),
    (value) => join(split(value, RETURN_TEXT), MAZOVIA_NEW_LINE_TEXT),
  );
