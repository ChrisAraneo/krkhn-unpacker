import type { InfoStream } from './types/info-stream';

export const serializeInfoStream = (stream: InfoStream): Uint8Array => stream.data;
