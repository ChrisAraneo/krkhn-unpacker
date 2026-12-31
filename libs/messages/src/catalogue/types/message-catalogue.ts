import type { PackMessages } from './pack-messages';
import type { QuestionMessages } from './question-messages';
import type { ProblemMessages } from './problem-messages';
import type { UnpackMessages } from './unpack-messages';
import type { UsageMessages } from './usage-messages';

export interface MessageCatalogue {
  name: string;
  language: string;
  usage: UsageMessages;
  question: QuestionMessages;
  unpack: UnpackMessages;
  pack: PackMessages;
  problem: ProblemMessages;
}
