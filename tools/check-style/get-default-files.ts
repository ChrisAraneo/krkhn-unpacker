import * as fs from 'node:fs';
import * as path from 'node:path';
import { ROOT } from './consts';
import { findFilesUnder } from './find-files-under';

export const getDefaultFiles = (): string[] => {
  const out: string[] = [];
  for (const top of ['libs', 'apps']) {
    const d = path.join(ROOT, top);
    if (!fs.existsSync(d)) continue;
    for (const p of fs.readdirSync(d)) {
      const src = path.join(d, p, 'src');
      if (fs.existsSync(src)) findFilesUnder(src, out);
    }
  }
  return out;
};
