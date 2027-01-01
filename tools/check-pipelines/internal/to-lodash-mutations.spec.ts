import { map } from 'lodash-es';
import ts from 'typescript';
import { describe, expect, it } from 'vitest';

import { toLodashMutations } from './to-lodash-mutations';

const openSource = (text: string): ts.SourceFile =>
  ts.createSourceFile('spec.ts', text, ts.ScriptTarget.ES2022, true);

const findCalls = (text: string): string[] =>
  map(toLodashMutations(openSource(text)), (call) => call.getText());

describe('toLodashMutations', () => {
  it('should return a set call on a parameter', () => {
    expect(
      findCalls(
        "import { set } from 'lodash-es';\nexport const f = (x: object) => set(x, 'a', 1);\n",
      ),
    ).toEqual(["set(x, 'a', 1)"]);
  });

  it('should return an assign call on a parameter', () => {
    expect(
      findCalls(
        "import { assign } from 'lodash-es';\nexport const f = (x: object) => assign(x, { a: 1 });\n",
      ),
    ).toEqual(['assign(x, { a: 1 })']);
  });

  it('should return an empty array when assign writes to a new object', () => {
    expect(
      findCalls(
        "import { assign } from 'lodash-es';\nexport const f = (x: object) => assign({}, x);\n",
      ),
    ).toEqual([]);
  });

  it('should return an empty array when merge writes to a new object', () => {
    expect(
      findCalls(
        "import { merge } from 'lodash-es';\nexport const f = (x: object) => merge({}, x);\n",
      ),
    ).toEqual([]);
  });

  it('should return an empty array when reverse gets a copy of the array', () => {
    expect(
      findCalls(
        "import { reverse } from 'lodash-es';\nexport const f = (x: number[]) => reverse([...x]);\n",
      ),
    ).toEqual([]);
  });

  it('should return a reverse call on a parameter', () => {
    expect(
      findCalls(
        "import { reverse } from 'lodash-es';\nexport const f = (x: number[]) => reverse(x);\n",
      ),
    ).toEqual(['reverse(x)']);
  });

  it('should return a call of a renamed import', () => {
    expect(
      findCalls(
        "import { set as write } from 'lodash-es';\nexport const f = (x: object) => write(x, 'a', 1);\n",
      ),
    ).toEqual(["write(x, 'a', 1)"]);
  });

  it('should ignore a method with the same name', () => {
    expect(
      findCalls(
        "import { set } from 'lodash-es';\nexport const f = (m: Map<string, number>) => m.set('a', 1);\n",
      ),
    ).toEqual([]);
  });

  it('should ignore a function that is not imported from lodash', () => {
    expect(
      findCalls("import { set } from './mine';\nexport const f = (x: object) => set(x, 'a', 1);\n"),
    ).toEqual([]);
  });

  it('should return an empty array when the file has no lodash import', () => {
    expect(findCalls('export const one = 1;\n')).toEqual([]);
  });
});
