import { size } from 'lodash-es';
import { PALETTE_FILE_SIZE } from '../consts';

export const hasPaletteSize = (data: Uint8Array): boolean => size(data) >= PALETTE_FILE_SIZE;
