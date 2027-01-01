import type { TextPointer } from './text-pointer';

export interface ExecutableText {
  at: number;
  address: number;
  size: number;
  text: string;
  pointers: readonly TextPointer[];
}
