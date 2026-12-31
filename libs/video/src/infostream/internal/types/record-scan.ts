import type { InfoStreamRecord } from '../../types/info-stream-record';

export interface RecordScan {
  at: number;
  records: readonly InfoStreamRecord[];
}
