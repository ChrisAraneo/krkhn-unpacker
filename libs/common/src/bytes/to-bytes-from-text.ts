export const toBytesFromText = (text: string): Uint8Array =>
  new Uint8Array(Buffer.from(text, 'latin1'));
