import type { PriorityList } from './types/priority-list';

export const serializePriorityList = (list: PriorityList): Uint8Array => list.data;
