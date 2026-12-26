export const toBytesFromBase64 = (text: string): Uint8Array =>
  new Uint8Array(Buffer.from(text, 'base64'));
