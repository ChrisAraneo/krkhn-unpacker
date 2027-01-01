import { ceil } from 'lodash-es';
import { SECTOR_SIZE } from '../consts';

export const computeSectorCount = (count: number): number => ceil(count / SECTOR_SIZE);
