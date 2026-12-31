import type { Priority } from './priority';

export interface PriorityList {
  data: Uint8Array;
  entries: readonly Priority[];
}
