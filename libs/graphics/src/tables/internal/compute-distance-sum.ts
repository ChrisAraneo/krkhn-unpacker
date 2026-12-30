import { max } from 'lodash-es';

export const computeDistanceSum = (red: number, green: number, blue: number): number =>
  red + green + blue + (max([red, green, blue]) ?? 0);
