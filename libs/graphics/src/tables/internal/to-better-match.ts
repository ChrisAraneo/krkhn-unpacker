import { match } from 'ts-pattern';
import type { ColorMatch } from './types/color-match';

export const toBetterMatch = (best: ColorMatch, distance: number, index: number): ColorMatch =>
  match(distance <= best.distance)
    .with(true, (): ColorMatch => ({ index, distance }))
    .otherwise(() => best);
