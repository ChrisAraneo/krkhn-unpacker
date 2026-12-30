import type ts from 'typescript';

export interface FileFacts {
  file: string;
  source: ts.SourceFile;
  isBarrel: boolean;
  isSpec: boolean;
}
