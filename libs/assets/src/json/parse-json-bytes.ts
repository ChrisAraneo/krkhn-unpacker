import { toTextFromUtf8 } from '@krkhn/common';
import { parseJsonText } from './parse-json-text';

export const parseJsonBytes = (data: Uint8Array): unknown => parseJsonText(toTextFromUtf8(data));
