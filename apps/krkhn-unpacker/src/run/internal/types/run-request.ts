import type { MessageCatalogue } from '@krkhn/messages';
import type { RunChoices } from '../../../choices/types/run-choices';

export interface RunRequest {
  given: RunChoices;
  catalogue: MessageCatalogue;
}
