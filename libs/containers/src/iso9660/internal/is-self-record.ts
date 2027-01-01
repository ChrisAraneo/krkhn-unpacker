import { includes } from 'lodash-es';
import { SELF_RECORD_NAMES } from '../consts';
import type { CdRecord } from '../types/cd-record';

export const isSelfRecord = (record: CdRecord): boolean => includes(SELF_RECORD_NAMES, record.name);
