import { describe, expect, it } from 'vitest';

import { createWavFormat } from './create-wav-format';
import { REFERENCE_FORMAT, createReferenceWavBytes } from './reference-wav.testutil';
import type { WavFormat } from '../types/wav-format';

describe('createWavFormat', () => {
  it('should read all format fields from the header', () => {
    expect(createWavFormat(createReferenceWavBytes())).toEqual(REFERENCE_FORMAT);
  });

  it('should read the format tag as an unsigned number', () => {
    expect(
      createWavFormat(
        new Uint8Array([
          ...new Uint8Array(20),
          0x13,
          0x80,
          ...new Uint8Array(new Array<number>(24).fill(0)),
        ]),
      ).tag,
    ).toBe(0x8013);
  });

  it('should return two channels for a stereo sound', () => {
    const format: WavFormat = createWavFormat(
      new Uint8Array([
        ...new Uint8Array(22),
        0x02,
        0x00,
        ...new Uint8Array(new Array<number>(22).fill(0)),
      ]),
    );

    expect(format.channels).toBe(2);
  });
});
