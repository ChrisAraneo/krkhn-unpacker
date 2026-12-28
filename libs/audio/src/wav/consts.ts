export const RIFF_MAGIC = 'RIFF';
export const RIFF_MAGIC_OFFSET = 0;
export const RIFF_SIZE_OFFSET = 4;
export const WAVE_MAGIC = 'WAVE';
export const WAVE_MAGIC_OFFSET = 8;
export const MAGIC_SIZE = 4;

export const FORMAT_MAGIC = 'fmt ';
export const FORMAT_MAGIC_OFFSET = 12;
export const FORMAT_SIZE_OFFSET = 16;
export const FORMAT_SIZE = 16;
export const FORMAT_TAG_OFFSET = 20;
export const FORMAT_CHANNELS_OFFSET = 22;
export const FORMAT_RATE_OFFSET = 24;
export const FORMAT_BYTE_RATE_OFFSET = 28;
export const FORMAT_BLOCK_ALIGN_OFFSET = 32;
export const FORMAT_DEPTH_OFFSET = 34;

export const DATA_MAGIC = 'data';
export const DATA_MAGIC_OFFSET = 36;
export const DATA_SIZE_OFFSET = 40;
export const HEADER_SIZE = 44;

export const RIFF_SIZE_OVERHEAD = 36;

export const FORMAT_TAG_PCM = 1;
export const FORMAT_TAG_DELTA = 0x8013;

export const DEPTH_EIGHT = 8;
export const DEPTH_SIXTEEN = 16;
