import { filter, flatMap, includes } from 'lodash-es';
import { size } from 'lodash-es';
import ts from 'typescript';
import { describe, expect, it } from 'vitest';

import { toAllNodes } from './to-all-nodes';
import { toNodeRules } from './to-node-rules';

const openSource = (text: string): ts.SourceFile =>
  ts.createSourceFile('spec.ts', text, ts.ScriptTarget.ES2022, true);

const rulesOf = (text: string): string[] =>
  flatMap(toAllNodes(openSource(text)), (node) => toNodeRules(node, false, false));

const countNative = (text: string): number =>
  size(filter(rulesOf(text), (rule) => rule === 'FP-NATIVE'));

describe('toNodeRules', () => {
  it('should report concat on an array', () => {
    expect(rulesOf('export const all = (a: number[], b: number[]) => a.concat(b);\n')).toContain(
      'FP-ARRAY-METHOD',
    );
  });

  it('should not report Buffer.concat', () => {
    expect(rulesOf('export const all = (a: Buffer[]) => Buffer.concat(a);\n')).not.toContain(
      'FP-ARRAY-METHOD',
    );
  });

  it('should report Object.keys', () => {
    expect(countNative('export const names = (o: object) => Object.keys(o);\n')).toBe(1);
  });

  it('should report Array.isArray', () => {
    expect(countNative('export const arr = (v: unknown) => Array.isArray(v);\n')).toBe(1);
  });

  it('should report Math.floor', () => {
    expect(countNative('export const down = (x: number) => Math.floor(x);\n')).toBe(1);
  });

  it('should not report Math.min with two numbers', () => {
    expect(countNative('export const low = (a: number, b: number) => Math.min(a, b);\n')).toBe(0);
  });

  it('should not report Math.max with two numbers', () => {
    expect(countNative('export const high = (a: number, b: number) => Math.max(a, b);\n')).toBe(0);
  });

  it('should report Math.max with a spread array', () => {
    expect(countNative('export const high = (ns: number[]) => Math.max(...ns);\n')).toBe(1);
  });

  it('should report Math.min with three numbers', () => {
    expect(
      countNative('export const low = (a: number, b: number, c: number) => Math.min(a, b, c);\n'),
    ).toBe(1);
  });

  it('should not report Math.abs', () => {
    expect(countNative('export const size = (x: number) => Math.abs(x);\n')).toBe(0);
  });

  it('should report a typeof check', () => {
    expect(
      includes(rulesOf("export const str = (v: unknown) => typeof v === 'string';\n"), 'FP-TYPEOF'),
    ).toBe(true);
  });
});
