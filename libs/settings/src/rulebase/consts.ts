/**
 * The rule base in `STRATEG`, a CLIPS 6.00 `bsave` image the AI engine is loaded
 * from.  Only the atom tables at the front of it are read here, which is what
 * the listing is made of: the rules, joins and classes behind them are not
 * decompiled, and the image is written back exactly as it was read.
 */
export const RULE_BASE_PREFIX = '\u0001\u0002\u0003\u0004CLIPS';

export const PREFIX_OFFSET = 0x00;
export const PREFIX_SIZE = 9;
export const VERSION_OFFSET = 0x0a;
export const VERSION_SIZE = 6;
export const FUNCTION_TABLE_OFFSET = 0x10;

export const COUNT_SIZE = 4;
export const TABLE_HEAD_SIZE = 8;

export const PRIORITY_COMMENT = ';;;';
