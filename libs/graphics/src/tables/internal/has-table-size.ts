import { size } from 'lodash-es';
import { COLOR_TABLE_SIZE } from '../consts';

export const hasTableSize = (data: Uint8Array): boolean => size(data) >= COLOR_TABLE_SIZE;
