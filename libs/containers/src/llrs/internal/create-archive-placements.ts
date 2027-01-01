import { match } from 'ts-pattern';
import { createKeptArchivePlacements } from './create-kept-archive-placements';
import { createPackedArchivePlacements } from './create-packed-archive-placements';
import type { ArchivePlacements } from './types/archive-placements';
import type { ArchivePlan } from './types/archive-plan';

export const createArchivePlacements = (plan: ArchivePlan): ArchivePlacements =>
  match(plan.packed)
    .with(false, () => createKeptArchivePlacements(plan))
    .otherwise(() => createPackedArchivePlacements(plan));
