export const PICTURE_HEADER_SIZE = 128;

export const PICTURE_MAGIC_OFFSET = 0;
export const PICTURE_MAGIC = 0x0a;
export const PICTURE_VERSION_OFFSET = 1;
export const PICTURE_VERSION = 5;
export const PICTURE_ENCODING_OFFSET = 2;
export const PICTURE_ENCODING_RLE = 1;
export const PICTURE_DEPTH_OFFSET = 3;
export const PICTURE_DEPTH = 8;

export const PICTURE_MIN_X_OFFSET = 4;
export const PICTURE_MIN_Y_OFFSET = 6;
export const PICTURE_MAX_X_OFFSET = 8;
export const PICTURE_MAX_Y_OFFSET = 10;
export const PICTURE_DPI_OFFSET = 12;
export const PICTURE_PLANES_OFFSET = 65;
export const PICTURE_PLANES = 1;
export const PICTURE_STRIDE_OFFSET = 66;
export const PICTURE_PALETTE_INFO_OFFSET = 68;
export const PICTURE_PALETTE_INFO = 1;

export const PICTURE_RUN_MASK = 0xc0;
export const PICTURE_RUN_LENGTH_MASK = 0x3f;
export const PICTURE_RUN_MAXIMUM = 63;

export const PICTURE_PALETTE_MARKER = 0x0c;
export const PICTURE_PALETTE_SIZE = 768;
export const PICTURE_COLOR_COUNT = 256;

export const PICTURE_DEFAULT_DPI = 300;
