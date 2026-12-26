export const sliceBytes = (data: Uint8Array, offset: number, count: number): Uint8Array =>
  data.subarray(offset, offset + count);
