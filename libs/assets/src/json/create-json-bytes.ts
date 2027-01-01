import { toUtf8Bytes } from '@krkhn/common';
import { toJsonText } from './to-json-text';

export const createJsonBytes = (value: unknown): Uint8Array => toUtf8Bytes(toJsonText(value));
