import type { ExecutableText } from './executable-text';
import type { TextAlias } from './text-alias';

export interface TextPool {
  at: number;
  address: number;
  size: number;
  editable: boolean;
  texts: readonly ExecutableText[];
  aliases: readonly TextAlias[];
}
