/**
 * The game's own "iNFOSTREAM" (`.IS`): a 0x5f-byte header and one record a
 * frame,
 * each record carrying a slice of the soundtrack and then the picture, which is
 * coded as rows of 4-pixel-tall blocks against the frame before it.  The last
 * record ends exactly at the end of the file.
 */
export const STREAM_MAGIC = 'iNFOSTREAM';

export const MAGIC_OFFSET = 0x00;

export const MAGIC_SIZE = 10;

export const TEXT_OFFSET = 0x0c;

export const TEXT_SIZE = 0x45;

export const FLAGS_OFFSET = 0x56;

export const FRAMES_OFFSET = 0x57;

export const WIDTH_OFFSET = 0x59;

export const HEIGHT_OFFSET = 0x5b;

export const DELAY_OFFSET = 0x5d;

export const HEADER_SIZE = 0x5f;

/**
 * The flags byte at 0x56.  Bit 2 chooses the opcode set, which also decides
 * which byte marks an audio block, so a file read with the wrong set reads the
 * soundtrack as picture.
 */
export const FLAG_DOUBLED_ROWS = 0x01;

export const FLAG_AUDIO = 0x02;

export const FLAG_NEW_OPS = 0x04;

export const FLAG_DELTA = 0x20;

export const FLAG_SIXTEEN_BIT = 0x40;

export const FLAG_STEREO = 0x80;

export const RECORD_HEADER_SIZE = 7;

export const RECORD_SIZE_OFFSET = 1;

export const RECORD_STATISTIC_OFFSET = 5;

export const AUDIO_TAG_NEW = 0x5f;

export const AUDIO_TAG_OLD = 0xb0;

export const AUDIO_HEADER_SIZE = 5;

export const AUDIO_SIZE_OFFSET = 1;

/**
 * The mixer is opened at a rate the player writes straight into it, and the
 * video timer runs at 70 ticks a second for every open stream.
 */
export const SAMPLE_RATE = 22050;

export const TICK_RATE = 70;

export const PALETTE_SIZE = 768;

export const MONO = 1;

export const STEREO = 2;

export const EIGHT_BIT = 8;

export const SIXTEEN_BIT = 16;

export const SAMPLE_TYPE_PCM_8_MONO = 1;

export const SAMPLE_TYPE_PCM_8_STEREO = 3;

export const SAMPLE_TYPE_DELTA_MONO = 5;

export const SAMPLE_TYPE_DELTA_STEREO = 6;

export const CONTROL_DELAY_NEW = 0x3f;

export const CONTROL_HOLD_NEW = 0x4f;

export const CONTROL_PALETTE_NEW = 0x1f;

export const CONTROL_END_NEW = 0x2f;

export const CONTROL_DELAY_OLD = 0x98;

export const CONTROL_HOLD_OLD = 0xa8;

export const CONTROL_PALETTE_OLD = 0xa0;

export const CONTROL_END_OLD = 0xb8;

/**
 * The old opcode set compares the control byte after masking it, which is why a
 * file of that set has only four control codes and they are not the four of the
 * new set.
 */
export const CONTROL_OLD_MASK = 0xb8;

export const BLOCK_HEIGHT = 4;

export const ROW_SKIP_NEW = 0x0f;

export const COUNT_MASK_NEW = 0x0f;

export const WIDE_COUNT_NEW = 0x80;

export const OP_MASK_NEW = 0x70;

export const OP_FILL = 0x00;

export const OP_TWO_COLORS = 0x10;

export const OP_FOUR_COLORS = 0x20;

export const OP_SIXTEEN_COLORS = 0x30;

export const OP_RAW = 0x40;

export const OP_SKIP = 0x50;

export const COUNT_MASK_OLD = 0x07;

export const WIDE_COUNT_OLD = 0x40;

export const OP_MASK_OLD = 0xb8;

export const OP_FILL_OLD = 0x00;

export const OP_TWO_COLORS_OLD = 0x08;

export const OP_FOUR_COLORS_OLD = 0x10;

export const OP_SIXTEEN_COLORS_OLD = 0x18;

export const OP_RAW_OLD = 0x20;

export const OP_ROW_SKIP_OLD = 0x88;

export const OP_SKIP_OLD = 0x90;
