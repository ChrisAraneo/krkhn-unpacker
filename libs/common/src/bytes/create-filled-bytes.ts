export const createFilledBytes = (count: number, value: number): Uint8Array =>
  new Uint8Array(count).fill(value);
