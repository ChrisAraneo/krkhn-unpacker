import type { InfoStreamHeader } from './info-stream-header';
import type { InfoStreamRecord } from './info-stream-record';

export interface InfoStream {
  data: Uint8Array;
  header: InfoStreamHeader;
  records: readonly InfoStreamRecord[];
}
