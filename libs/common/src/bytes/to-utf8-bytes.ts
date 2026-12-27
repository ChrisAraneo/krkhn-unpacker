export const toUtf8Bytes = (text: string): Uint8Array => new Uint8Array(Buffer.from(text, 'utf8'));
